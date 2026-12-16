// Reversible byte-plane transform for the web export. Frame times and
// quantized key values are preserved. Only the uploader calls encode=true.
export function webTransform(bytes,encode=false,kind=''){
 const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.length)
 const sig=v.getUint32(0,true)
 const magic=0x414f5a,ani=0x3141524f,model=0x314d524f
 if(encode){
   if(sig!==(kind==='mod'?0xc6e9:magic))return bytes
 }else {
   if(sig!==ani&&sig!==model)return bytes
   kind=sig===ani?'ani':'mod'
 }
 const u=i=>v.getUint32(i,true)
 const out=bytes.slice(),w=new DataView(out.buffer)
 const trans=(offset,count,width,multipliers,delta)=>{
   for(let c=0;c<width;c++){
    const step=count*4,base=offset+step*c
    let prev=0
    const scale=multipliers[c]
    for(let i=0;i<count;i++){
      const p=offset+4*(i*width+c),q=base+i
      if(encode){
        const f=scale?v.getFloat32(p,true):v.getInt32(p,true)
        const value=scale?(f*scale)|0:f
        if(scale && value/scale!==f)throw Error('non-grid')
        const diff=(value-prev)|0
        if(delta)prev=value
        const a=(diff<<1)^(diff>>31)
        out[q]=a;out[q+count]=a>>>8;out[q+count*2]=a>>>16;out[q+count*3]=a>>>24
      }else{
        const a=bytes[q]|(bytes[q+count]<<8)|(bytes[q+count*2]<<16)|(bytes[q+count*3]<<24)
        const value=(prev+((a>>>1)^-(a&1)))|0
        if(delta)prev=value
        if(scale)w.setFloat32(p,value/scale,true)
        else w.setInt32(p,value,true)
      }
    }
   }
 }
 if(kind==='ani'&&bytes[4]===3){
   const n=u(9)
   let p=13+n*256
   const scales=[[128,128,128],[8192,8192,8192,8192],[4096,4096,4096]]
   for(let i=0;i<n;i++){
     const h=p+168
     p+=180
     for(let j=0;j<3;j++){
       const count=u(h+4*j),k=scales[j].length
       if(count>24001)throw Error('bad frame count')
       if(count>1)trans(p,count,k+1,[0,...scales[j]],true)
       p+=count*(k+1)*4
     }
   }
   if(p!==bytes.length)throw Error('extra')
   w.setUint32(0,encode?ani:magic,true)
 }else if(kind==='mod'){
   const nm=u(9),nn=u(13),extra=u(17)
   let p=25+(nn+extra)*256+nm*580
   for(let i=0;i<nn;i++){
     const mode=v.getUint16(p,true)
     p+=274
     if(mode===3||mode===5)continue
     const nv=u(p),nf=u(p+4),ng=u(p+8)
     p+=16
     if(mode===257){p+=nv*24+nf*6;continue}
     if(mode!==513)throw Error('mode')
     trans(p,nv,8,[128,128,128,512,512,512,4096,4096],false)
     p+=nv*32+nf*6+ng*12
   }
   w.setUint32(0,encode?model:0xc6e9,true)
 }
 return out
}
