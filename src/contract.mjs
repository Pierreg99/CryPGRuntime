export function validateArtifact(text) {
  const fail=(message)=>{throw new Error(message)};
  const exact=(obj,keys)=>obj!==null&&typeof obj==="object"&&!Array.isArray(obj)&&Object.keys(obj).length===keys.length&&keys.every(k=>Object.prototype.hasOwnProperty.call(obj,k));
  if(typeof text!=="string"||text.length>65536) fail("input limit");
  const a=JSON.parse(text);
  if(!exact(a,["format","version","instructions"])||a.format!=="crypg.portable-ir"||a.version!=="0.1.0") fail("unsupported envelope");
  if(!Array.isArray(a.instructions)||a.instructions.length<1||a.instructions.length>1024) fail("instruction limit");
  let stack=0,halted=false;
  for(const [i,op] of a.instructions.entries()){
    if(halted||!op||typeof op!=="object") fail("invalid instruction");
    switch(op.op){
      case "const_i64":
        if(!exact(op,["op","value"])||typeof op.value!=="string"||op.value.length>20||!/^(0|-?[1-9][0-9]*)$/.test(op.value)) fail("invalid i64");
        if(BigInt(op.value)<-9223372036854775808n||BigInt(op.value)>9223372036854775807n) fail("i64 range");
        if(++stack>64) fail("stack limit"); break;
      case "add_i64":
        if(!exact(op,["op"])||stack<2) fail("add stack/shape");
        stack--; break;
      case "emit_i64":
        if(!exact(op,["op"])||stack<1) fail("emit stack/shape");
        stack--; break;
      case "halt":
        if(!exact(op,["op"])||stack!==0||i!==a.instructions.length-1) fail("invalid halt");
        halted=true; break;
      default: fail("unknown opcode");
    }
  }
  if(!halted) fail("missing halt");
  return {format:a.format,version:a.version,instructionCount:a.instructions.length,structuralOnly:true};
}
