import {validateArtifact} from './contract.mjs';
export function executeArtifact(text, options = {}) {
  if(options===null||typeof options!=="object"||Array.isArray(options)) throw Error("invalid policy");
  const {fuel=1024,allowEmit=false,maxOutputBytes=4096}=options;
  if(!Number.isSafeInteger(fuel)||fuel<1||fuel>1024||typeof allowEmit!=="boolean"||
    !Number.isSafeInteger(maxOutputBytes)||maxOutputBytes<0||maxOutputBytes>4096) throw Error("invalid policy");
  validateArtifact(text);
  const a=JSON.parse(text);
  const normalized=JSON.stringify({format:a.format,version:a.version,instructions:a.instructions.map(op=>op.op==="const_i64"?{op:op.op,value:op.value}:{op:op.op})});
  if(text!==normalized) throw Error("noncanonical execution input");
  if(a.instructions.length>fuel) throw Error("fuel exhausted");
  const stack=[], output=[];
  let bytes=0;
  for(const op of a.instructions){
    switch(op.op){
      case "const_i64": stack.push(BigInt(op.value)); break;
      case "add_i64": {
        const right=stack.pop(), left=stack.pop(), sum=left+right;
        if(sum< -9223372036854775808n||sum>9223372036854775807n) throw Error("i64 overflow");
        stack.push(sum); break;
      }
      case "emit_i64": {
        if(!allowEmit) throw Error("output denied");
        const line=stack.pop().toString();
        bytes+=line.length+1;
        if(bytes>maxOutputBytes) throw Error("output limit");
        output.push(line); break;
      }
      case "halt": return {output,outputBytes:bytes,steps:a.instructions.length};
      default: throw Error("unsupported operation");
    }
  }
  throw Error("missing halt");
}
