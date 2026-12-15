(()=>{var xh=Object.create;var Po=Object.defineProperty;var vh=Object.getOwnPropertyDescriptor;var yh=Object.getOwnPropertyNames;var Mh=Object.getPrototypeOf,Sh=Object.prototype.hasOwnProperty;var Oe=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var bh=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of yh(t))!Sh.call(i,s)&&s!==e&&Po(i,s,{get:()=>t[s],enumerable:!(n=vh(t,s))||n.enumerable});return i};var wh=(i,t,e)=>(e=i!=null?xh(Mh(i)):{},bh(t||!i||!i.__esModule?Po(e,"default",{value:i,enumerable:!0}):e,i));var os=Oe(we=>{"use strict";var Bp=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";function zp(i,t){return Object.prototype.hasOwnProperty.call(i,t)}we.assign=function(i){for(var t=Array.prototype.slice.call(arguments,1);t.length;){var e=t.shift();if(e){if(typeof e!="object")throw new TypeError(e+"must be non-object");for(var n in e)zp(e,n)&&(i[n]=e[n])}}return i};we.shrinkBuf=function(i,t){return i.length===t?i:i.subarray?i.subarray(0,t):(i.length=t,i)};var kp={arraySet:function(i,t,e,n,s){if(t.subarray&&i.subarray){i.set(t.subarray(e,e+n),s);return}for(var r=0;r<n;r++)i[s+r]=t[e+r]},flattenChunks:function(i){var t,e,n,s,r,o;for(n=0,t=0,e=i.length;t<e;t++)n+=i[t].length;for(o=new Uint8Array(n),s=0,t=0,e=i.length;t<e;t++)r=i[t],o.set(r,s),s+=r.length;return o}},Vp={arraySet:function(i,t,e,n,s){for(var r=0;r<n;r++)i[s+r]=t[e+r]},flattenChunks:function(i){return[].concat.apply([],i)}};we.setTyped=function(i){i?(we.Buf8=Uint8Array,we.Buf16=Uint16Array,we.Buf32=Int32Array,we.assign(we,kp)):(we.Buf8=Array,we.Buf16=Array,we.Buf32=Array,we.assign(we,Vp))};we.setTyped(Bp)});var oc=Oe((A2,ac)=>{"use strict";function Hp(i,t,e,n){for(var s=i&65535|0,r=i>>>16&65535|0,o=0;e!==0;){o=e>2e3?2e3:e,e-=o;do s=s+t[n++]|0,r=r+s|0;while(--o);s%=65521,r%=65521}return s|r<<16|0}ac.exports=Hp});var cc=Oe((T2,lc)=>{"use strict";function Gp(){for(var i,t=[],e=0;e<256;e++){i=e;for(var n=0;n<8;n++)i=i&1?3988292384^i>>>1:i>>>1;t[e]=i}return t}var Wp=Gp();function Xp(i,t,e,n){var s=Wp,r=n+e;i^=-1;for(var o=n;o<r;o++)i=i>>>8^s[(i^t[o])&255];return i^-1}lc.exports=Xp});var uc=Oe((C2,hc)=>{"use strict";var ar=30,Yp=12;hc.exports=function(t,e){var n,s,r,o,a,h,l,c,p,f,d,g,x,m,u,E,w,S,I,R,C,P,M,v,A;n=t.state,s=t.next_in,v=t.input,r=s+(t.avail_in-5),o=t.next_out,A=t.output,a=o-(e-t.avail_out),h=o+(t.avail_out-257),l=n.dmax,c=n.wsize,p=n.whave,f=n.wnext,d=n.window,g=n.hold,x=n.bits,m=n.lencode,u=n.distcode,E=(1<<n.lenbits)-1,w=(1<<n.distbits)-1;t:do{x<15&&(g+=v[s++]<<x,x+=8,g+=v[s++]<<x,x+=8),S=m[g&E];e:for(;;){if(I=S>>>24,g>>>=I,x-=I,I=S>>>16&255,I===0)A[o++]=S&65535;else if(I&16){R=S&65535,I&=15,I&&(x<I&&(g+=v[s++]<<x,x+=8),R+=g&(1<<I)-1,g>>>=I,x-=I),x<15&&(g+=v[s++]<<x,x+=8,g+=v[s++]<<x,x+=8),S=u[g&w];n:for(;;){if(I=S>>>24,g>>>=I,x-=I,I=S>>>16&255,I&16){if(C=S&65535,I&=15,x<I&&(g+=v[s++]<<x,x+=8,x<I&&(g+=v[s++]<<x,x+=8)),C+=g&(1<<I)-1,C>l){t.msg="invalid distance too far back",n.mode=ar;break t}if(g>>>=I,x-=I,I=o-a,C>I){if(I=C-I,I>p&&n.sane){t.msg="invalid distance too far back",n.mode=ar;break t}if(P=0,M=d,f===0){if(P+=c-I,I<R){R-=I;do A[o++]=d[P++];while(--I);P=o-C,M=A}}else if(f<I){if(P+=c+f-I,I-=f,I<R){R-=I;do A[o++]=d[P++];while(--I);if(P=0,f<R){I=f,R-=I;do A[o++]=d[P++];while(--I);P=o-C,M=A}}}else if(P+=f-I,I<R){R-=I;do A[o++]=d[P++];while(--I);P=o-C,M=A}for(;R>2;)A[o++]=M[P++],A[o++]=M[P++],A[o++]=M[P++],R-=3;R&&(A[o++]=M[P++],R>1&&(A[o++]=M[P++]))}else{P=o-C;do A[o++]=A[P++],A[o++]=A[P++],A[o++]=A[P++],R-=3;while(R>2);R&&(A[o++]=A[P++],R>1&&(A[o++]=A[P++]))}}else if((I&64)===0){S=u[(S&65535)+(g&(1<<I)-1)];continue n}else{t.msg="invalid distance code",n.mode=ar;break t}break}}else if((I&64)===0){S=m[(S&65535)+(g&(1<<I)-1)];continue e}else if(I&32){n.mode=Yp;break t}else{t.msg="invalid literal/length code",n.mode=ar;break t}break}}while(s<r&&o<h);R=x>>3,s-=R,x-=R<<3,g&=(1<<x)-1,t.next_in=s,t.next_out=o,t.avail_in=s<r?5+(r-s):5-(s-r),t.avail_out=o<h?257+(h-o):257-(o-h),n.hold=g,n.bits=x}});var xc=Oe((R2,_c)=>{"use strict";var fc=os(),Ui=15,dc=852,pc=592,mc=0,po=1,gc=2,Zp=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],qp=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],Jp=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],Kp=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];_c.exports=function(t,e,n,s,r,o,a,h){var l=h.bits,c=0,p=0,f=0,d=0,g=0,x=0,m=0,u=0,E=0,w=0,S,I,R,C,P,M=null,v=0,A,z=new fc.Buf16(Ui+1),G=new fc.Buf16(Ui+1),Z=null,et=0,k,K,W;for(c=0;c<=Ui;c++)z[c]=0;for(p=0;p<s;p++)z[e[n+p]]++;for(g=l,d=Ui;d>=1&&z[d]===0;d--);if(g>d&&(g=d),d===0)return r[o++]=1<<24|64<<16|0,r[o++]=1<<24|64<<16|0,h.bits=1,0;for(f=1;f<d&&z[f]===0;f++);for(g<f&&(g=f),u=1,c=1;c<=Ui;c++)if(u<<=1,u-=z[c],u<0)return-1;if(u>0&&(t===mc||d!==1))return-1;for(G[1]=0,c=1;c<Ui;c++)G[c+1]=G[c]+z[c];for(p=0;p<s;p++)e[n+p]!==0&&(a[G[e[n+p]]++]=p);if(t===mc?(M=Z=a,A=19):t===po?(M=Zp,v-=257,Z=qp,et-=257,A=256):(M=Jp,Z=Kp,A=-1),w=0,p=0,c=f,P=o,x=g,m=0,R=-1,E=1<<g,C=E-1,t===po&&E>dc||t===gc&&E>pc)return 1;for(;;){k=c-m,a[p]<A?(K=0,W=a[p]):a[p]>A?(K=Z[et+a[p]],W=M[v+a[p]]):(K=96,W=0),S=1<<c-m,I=1<<x,f=I;do I-=S,r[P+(w>>m)+I]=k<<24|K<<16|W|0;while(I!==0);for(S=1<<c-1;w&S;)S>>=1;if(S!==0?(w&=S-1,w+=S):w=0,p++,--z[c]===0){if(c===d)break;c=e[n+a[p]]}if(c>g&&(w&C)!==R){for(m===0&&(m=g),P+=f,x=c-m,u=1<<x;x+m<d&&(u-=z[x+m],!(u<=0));)x++,u<<=1;if(E+=1<<x,t===po&&E>dc||t===gc&&E>pc)return 1;R=w&C,r[R]=g<<24|x<<16|P-o|0}}return w!==0&&(r[P+w]=c-m<<24|64<<16|0),h.bits=g,0}});var $c=Oe(Ke=>{"use strict";var Ne=os(),yo=oc(),tn=cc(),Qp=uc(),ls=xc(),jp=0,Wc=1,Xc=2,vc=4,$p=5,or=6,Kn=0,t2=1,e2=2,He=-2,Yc=-3,Mo=-4,n2=-5,yc=8,Zc=1,Mc=2,Sc=3,bc=4,wc=5,Ec=6,Ac=7,Tc=8,Cc=9,Rc=10,hr=11,gn=12,mo=13,Ic=14,go=15,Pc=16,Dc=17,Lc=18,Uc=19,lr=20,cr=21,Nc=22,Fc=23,Oc=24,Bc=25,zc=26,_o=27,kc=28,Vc=29,re=30,So=31,i2=32,s2=852,r2=592,a2=15,o2=a2;function Hc(i){return(i>>>24&255)+(i>>>8&65280)+((i&65280)<<8)+((i&255)<<24)}function l2(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new Ne.Buf16(320),this.work=new Ne.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function qc(i){var t;return!i||!i.state?He:(t=i.state,i.total_in=i.total_out=t.total=0,i.msg="",t.wrap&&(i.adler=t.wrap&1),t.mode=Zc,t.last=0,t.havedict=0,t.dmax=32768,t.head=null,t.hold=0,t.bits=0,t.lencode=t.lendyn=new Ne.Buf32(s2),t.distcode=t.distdyn=new Ne.Buf32(r2),t.sane=1,t.back=-1,Kn)}function Jc(i){var t;return!i||!i.state?He:(t=i.state,t.wsize=0,t.whave=0,t.wnext=0,qc(i))}function Kc(i,t){var e,n;return!i||!i.state||(n=i.state,t<0?(e=0,t=-t):(e=(t>>4)+1,t<48&&(t&=15)),t&&(t<8||t>15))?He:(n.window!==null&&n.wbits!==t&&(n.window=null),n.wrap=e,n.wbits=t,Jc(i))}function Qc(i,t){var e,n;return i?(n=new l2,i.state=n,n.window=null,e=Kc(i,t),e!==Kn&&(i.state=null),e):He}function c2(i){return Qc(i,o2)}var Gc=!0,xo,vo;function h2(i){if(Gc){var t;for(xo=new Ne.Buf32(512),vo=new Ne.Buf32(32),t=0;t<144;)i.lens[t++]=8;for(;t<256;)i.lens[t++]=9;for(;t<280;)i.lens[t++]=7;for(;t<288;)i.lens[t++]=8;for(ls(Wc,i.lens,0,288,xo,0,i.work,{bits:9}),t=0;t<32;)i.lens[t++]=5;ls(Xc,i.lens,0,32,vo,0,i.work,{bits:5}),Gc=!1}i.lencode=xo,i.lenbits=9,i.distcode=vo,i.distbits=5}function jc(i,t,e,n){var s,r=i.state;return r.window===null&&(r.wsize=1<<r.wbits,r.wnext=0,r.whave=0,r.window=new Ne.Buf8(r.wsize)),n>=r.wsize?(Ne.arraySet(r.window,t,e-r.wsize,r.wsize,0),r.wnext=0,r.whave=r.wsize):(s=r.wsize-r.wnext,s>n&&(s=n),Ne.arraySet(r.window,t,e-n,s,r.wnext),n-=s,n?(Ne.arraySet(r.window,t,e-n,n,0),r.wnext=n,r.whave=r.wsize):(r.wnext+=s,r.wnext===r.wsize&&(r.wnext=0),r.whave<r.wsize&&(r.whave+=s))),0}function u2(i,t){var e,n,s,r,o,a,h,l,c,p,f,d,g,x,m=0,u,E,w,S,I,R,C,P,M=new Ne.Buf8(4),v,A,z=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!i||!i.state||!i.output||!i.input&&i.avail_in!==0)return He;e=i.state,e.mode===gn&&(e.mode=mo),o=i.next_out,s=i.output,h=i.avail_out,r=i.next_in,n=i.input,a=i.avail_in,l=e.hold,c=e.bits,p=a,f=h,P=Kn;t:for(;;)switch(e.mode){case Zc:if(e.wrap===0){e.mode=mo;break}for(;c<16;){if(a===0)break t;a--,l+=n[r++]<<c,c+=8}if(e.wrap&2&&l===35615){e.check=0,M[0]=l&255,M[1]=l>>>8&255,e.check=tn(e.check,M,2,0),l=0,c=0,e.mode=Mc;break}if(e.flags=0,e.head&&(e.head.done=!1),!(e.wrap&1)||(((l&255)<<8)+(l>>8))%31){i.msg="incorrect header check",e.mode=re;break}if((l&15)!==yc){i.msg="unknown compression method",e.mode=re;break}if(l>>>=4,c-=4,C=(l&15)+8,e.wbits===0)e.wbits=C;else if(C>e.wbits){i.msg="invalid window size",e.mode=re;break}e.dmax=1<<C,i.adler=e.check=1,e.mode=l&512?Rc:gn,l=0,c=0;break;case Mc:for(;c<16;){if(a===0)break t;a--,l+=n[r++]<<c,c+=8}if(e.flags=l,(e.flags&255)!==yc){i.msg="unknown compression method",e.mode=re;break}if(e.flags&57344){i.msg="unknown header flags set",e.mode=re;break}e.head&&(e.head.text=l>>8&1),e.flags&512&&(M[0]=l&255,M[1]=l>>>8&255,e.check=tn(e.check,M,2,0)),l=0,c=0,e.mode=Sc;case Sc:for(;c<32;){if(a===0)break t;a--,l+=n[r++]<<c,c+=8}e.head&&(e.head.time=l),e.flags&512&&(M[0]=l&255,M[1]=l>>>8&255,M[2]=l>>>16&255,M[3]=l>>>24&255,e.check=tn(e.check,M,4,0)),l=0,c=0,e.mode=bc;case bc:for(;c<16;){if(a===0)break t;a--,l+=n[r++]<<c,c+=8}e.head&&(e.head.xflags=l&255,e.head.os=l>>8),e.flags&512&&(M[0]=l&255,M[1]=l>>>8&255,e.check=tn(e.check,M,2,0)),l=0,c=0,e.mode=wc;case wc:if(e.flags&1024){for(;c<16;){if(a===0)break t;a--,l+=n[r++]<<c,c+=8}e.length=l,e.head&&(e.head.extra_len=l),e.flags&512&&(M[0]=l&255,M[1]=l>>>8&255,e.check=tn(e.check,M,2,0)),l=0,c=0}else e.head&&(e.head.extra=null);e.mode=Ec;case Ec:if(e.flags&1024&&(d=e.length,d>a&&(d=a),d&&(e.head&&(C=e.head.extra_len-e.length,e.head.extra||(e.head.extra=new Array(e.head.extra_len)),Ne.arraySet(e.head.extra,n,r,d,C)),e.flags&512&&(e.check=tn(e.check,n,d,r)),a-=d,r+=d,e.length-=d),e.length))break t;e.length=0,e.mode=Ac;case Ac:if(e.flags&2048){if(a===0)break t;d=0;do C=n[r+d++],e.head&&C&&e.length<65536&&(e.head.name+=String.fromCharCode(C));while(C&&d<a);if(e.flags&512&&(e.check=tn(e.check,n,d,r)),a-=d,r+=d,C)break t}else e.head&&(e.head.name=null);e.length=0,e.mode=Tc;case Tc:if(e.flags&4096){if(a===0)break t;d=0;do C=n[r+d++],e.head&&C&&e.length<65536&&(e.head.comment+=String.fromCharCode(C));while(C&&d<a);if(e.flags&512&&(e.check=tn(e.check,n,d,r)),a-=d,r+=d,C)break t}else e.head&&(e.head.comment=null);e.mode=Cc;case Cc:if(e.flags&512){for(;c<16;){if(a===0)break t;a--,l+=n[r++]<<c,c+=8}if(l!==(e.check&65535)){i.msg="header crc mismatch",e.mode=re;break}l=0,c=0}e.head&&(e.head.hcrc=e.flags>>9&1,e.head.done=!0),i.adler=e.check=0,e.mode=gn;break;case Rc:for(;c<32;){if(a===0)break t;a--,l+=n[r++]<<c,c+=8}i.adler=e.check=Hc(l),l=0,c=0,e.mode=hr;case hr:if(e.havedict===0)return i.next_out=o,i.avail_out=h,i.next_in=r,i.avail_in=a,e.hold=l,e.bits=c,e2;i.adler=e.check=1,e.mode=gn;case gn:if(t===$p||t===or)break t;case mo:if(e.last){l>>>=c&7,c-=c&7,e.mode=_o;break}for(;c<3;){if(a===0)break t;a--,l+=n[r++]<<c,c+=8}switch(e.last=l&1,l>>>=1,c-=1,l&3){case 0:e.mode=Ic;break;case 1:if(h2(e),e.mode=lr,t===or){l>>>=2,c-=2;break t}break;case 2:e.mode=Dc;break;case 3:i.msg="invalid block type",e.mode=re}l>>>=2,c-=2;break;case Ic:for(l>>>=c&7,c-=c&7;c<32;){if(a===0)break t;a--,l+=n[r++]<<c,c+=8}if((l&65535)!==(l>>>16^65535)){i.msg="invalid stored block lengths",e.mode=re;break}if(e.length=l&65535,l=0,c=0,e.mode=go,t===or)break t;case go:e.mode=Pc;case Pc:if(d=e.length,d){if(d>a&&(d=a),d>h&&(d=h),d===0)break t;Ne.arraySet(s,n,r,d,o),a-=d,r+=d,h-=d,o+=d,e.length-=d;break}e.mode=gn;break;case Dc:for(;c<14;){if(a===0)break t;a--,l+=n[r++]<<c,c+=8}if(e.nlen=(l&31)+257,l>>>=5,c-=5,e.ndist=(l&31)+1,l>>>=5,c-=5,e.ncode=(l&15)+4,l>>>=4,c-=4,e.nlen>286||e.ndist>30){i.msg="too many length or distance symbols",e.mode=re;break}e.have=0,e.mode=Lc;case Lc:for(;e.have<e.ncode;){for(;c<3;){if(a===0)break t;a--,l+=n[r++]<<c,c+=8}e.lens[z[e.have++]]=l&7,l>>>=3,c-=3}for(;e.have<19;)e.lens[z[e.have++]]=0;if(e.lencode=e.lendyn,e.lenbits=7,v={bits:e.lenbits},P=ls(jp,e.lens,0,19,e.lencode,0,e.work,v),e.lenbits=v.bits,P){i.msg="invalid code lengths set",e.mode=re;break}e.have=0,e.mode=Uc;case Uc:for(;e.have<e.nlen+e.ndist;){for(;m=e.lencode[l&(1<<e.lenbits)-1],u=m>>>24,E=m>>>16&255,w=m&65535,!(u<=c);){if(a===0)break t;a--,l+=n[r++]<<c,c+=8}if(w<16)l>>>=u,c-=u,e.lens[e.have++]=w;else{if(w===16){for(A=u+2;c<A;){if(a===0)break t;a--,l+=n[r++]<<c,c+=8}if(l>>>=u,c-=u,e.have===0){i.msg="invalid bit length repeat",e.mode=re;break}C=e.lens[e.have-1],d=3+(l&3),l>>>=2,c-=2}else if(w===17){for(A=u+3;c<A;){if(a===0)break t;a--,l+=n[r++]<<c,c+=8}l>>>=u,c-=u,C=0,d=3+(l&7),l>>>=3,c-=3}else{for(A=u+7;c<A;){if(a===0)break t;a--,l+=n[r++]<<c,c+=8}l>>>=u,c-=u,C=0,d=11+(l&127),l>>>=7,c-=7}if(e.have+d>e.nlen+e.ndist){i.msg="invalid bit length repeat",e.mode=re;break}for(;d--;)e.lens[e.have++]=C}}if(e.mode===re)break;if(e.lens[256]===0){i.msg="invalid code -- missing end-of-block",e.mode=re;break}if(e.lenbits=9,v={bits:e.lenbits},P=ls(Wc,e.lens,0,e.nlen,e.lencode,0,e.work,v),e.lenbits=v.bits,P){i.msg="invalid literal/lengths set",e.mode=re;break}if(e.distbits=6,e.distcode=e.distdyn,v={bits:e.distbits},P=ls(Xc,e.lens,e.nlen,e.ndist,e.distcode,0,e.work,v),e.distbits=v.bits,P){i.msg="invalid distances set",e.mode=re;break}if(e.mode=lr,t===or)break t;case lr:e.mode=cr;case cr:if(a>=6&&h>=258){i.next_out=o,i.avail_out=h,i.next_in=r,i.avail_in=a,e.hold=l,e.bits=c,Qp(i,f),o=i.next_out,s=i.output,h=i.avail_out,r=i.next_in,n=i.input,a=i.avail_in,l=e.hold,c=e.bits,e.mode===gn&&(e.back=-1);break}for(e.back=0;m=e.lencode[l&(1<<e.lenbits)-1],u=m>>>24,E=m>>>16&255,w=m&65535,!(u<=c);){if(a===0)break t;a--,l+=n[r++]<<c,c+=8}if(E&&(E&240)===0){for(S=u,I=E,R=w;m=e.lencode[R+((l&(1<<S+I)-1)>>S)],u=m>>>24,E=m>>>16&255,w=m&65535,!(S+u<=c);){if(a===0)break t;a--,l+=n[r++]<<c,c+=8}l>>>=S,c-=S,e.back+=S}if(l>>>=u,c-=u,e.back+=u,e.length=w,E===0){e.mode=zc;break}if(E&32){e.back=-1,e.mode=gn;break}if(E&64){i.msg="invalid literal/length code",e.mode=re;break}e.extra=E&15,e.mode=Nc;case Nc:if(e.extra){for(A=e.extra;c<A;){if(a===0)break t;a--,l+=n[r++]<<c,c+=8}e.length+=l&(1<<e.extra)-1,l>>>=e.extra,c-=e.extra,e.back+=e.extra}e.was=e.length,e.mode=Fc;case Fc:for(;m=e.distcode[l&(1<<e.distbits)-1],u=m>>>24,E=m>>>16&255,w=m&65535,!(u<=c);){if(a===0)break t;a--,l+=n[r++]<<c,c+=8}if((E&240)===0){for(S=u,I=E,R=w;m=e.distcode[R+((l&(1<<S+I)-1)>>S)],u=m>>>24,E=m>>>16&255,w=m&65535,!(S+u<=c);){if(a===0)break t;a--,l+=n[r++]<<c,c+=8}l>>>=S,c-=S,e.back+=S}if(l>>>=u,c-=u,e.back+=u,E&64){i.msg="invalid distance code",e.mode=re;break}e.offset=w,e.extra=E&15,e.mode=Oc;case Oc:if(e.extra){for(A=e.extra;c<A;){if(a===0)break t;a--,l+=n[r++]<<c,c+=8}e.offset+=l&(1<<e.extra)-1,l>>>=e.extra,c-=e.extra,e.back+=e.extra}if(e.offset>e.dmax){i.msg="invalid distance too far back",e.mode=re;break}e.mode=Bc;case Bc:if(h===0)break t;if(d=f-h,e.offset>d){if(d=e.offset-d,d>e.whave&&e.sane){i.msg="invalid distance too far back",e.mode=re;break}d>e.wnext?(d-=e.wnext,g=e.wsize-d):g=e.wnext-d,d>e.length&&(d=e.length),x=e.window}else x=s,g=o-e.offset,d=e.length;d>h&&(d=h),h-=d,e.length-=d;do s[o++]=x[g++];while(--d);e.length===0&&(e.mode=cr);break;case zc:if(h===0)break t;s[o++]=e.length,h--,e.mode=cr;break;case _o:if(e.wrap){for(;c<32;){if(a===0)break t;a--,l|=n[r++]<<c,c+=8}if(f-=h,i.total_out+=f,e.total+=f,f&&(i.adler=e.check=e.flags?tn(e.check,s,f,o-f):yo(e.check,s,f,o-f)),f=h,(e.flags?l:Hc(l))!==e.check){i.msg="incorrect data check",e.mode=re;break}l=0,c=0}e.mode=kc;case kc:if(e.wrap&&e.flags){for(;c<32;){if(a===0)break t;a--,l+=n[r++]<<c,c+=8}if(l!==(e.total&4294967295)){i.msg="incorrect length check",e.mode=re;break}l=0,c=0}e.mode=Vc;case Vc:P=t2;break t;case re:P=Yc;break t;case So:return Mo;case i2:default:return He}return i.next_out=o,i.avail_out=h,i.next_in=r,i.avail_in=a,e.hold=l,e.bits=c,(e.wsize||f!==i.avail_out&&e.mode<re&&(e.mode<_o||t!==vc))&&jc(i,i.output,i.next_out,f-i.avail_out)?(e.mode=So,Mo):(p-=i.avail_in,f-=i.avail_out,i.total_in+=p,i.total_out+=f,e.total+=f,e.wrap&&f&&(i.adler=e.check=e.flags?tn(e.check,s,f,i.next_out-f):yo(e.check,s,f,i.next_out-f)),i.data_type=e.bits+(e.last?64:0)+(e.mode===gn?128:0)+(e.mode===lr||e.mode===go?256:0),(p===0&&f===0||t===vc)&&P===Kn&&(P=n2),P)}function f2(i){if(!i||!i.state)return He;var t=i.state;return t.window&&(t.window=null),i.state=null,Kn}function d2(i,t){var e;return!i||!i.state||(e=i.state,(e.wrap&2)===0)?He:(e.head=t,t.done=!1,Kn)}function p2(i,t){var e=t.length,n,s,r;return!i||!i.state||(n=i.state,n.wrap!==0&&n.mode!==hr)?He:n.mode===hr&&(s=1,s=yo(s,t,e,0),s!==n.check)?Yc:(r=jc(i,t,e,e),r?(n.mode=So,Mo):(n.havedict=1,Kn))}Ke.inflateReset=Jc;Ke.inflateReset2=Kc;Ke.inflateResetKeep=qc;Ke.inflateInit=c2;Ke.inflateInit2=Qc;Ke.inflate=u2;Ke.inflateEnd=f2;Ke.inflateGetHeader=d2;Ke.inflateSetDictionary=p2;Ke.inflateInfo="pako inflate (from Nodeca project)"});var ih=Oe(Ni=>{"use strict";var ur=os(),th=!0,eh=!0;try{String.fromCharCode.apply(null,[0])}catch{th=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{eh=!1}var cs=new ur.Buf8(256);for(_n=0;_n<256;_n++)cs[_n]=_n>=252?6:_n>=248?5:_n>=240?4:_n>=224?3:_n>=192?2:1;var _n;cs[254]=cs[254]=1;Ni.string2buf=function(i){var t,e,n,s,r,o=i.length,a=0;for(s=0;s<o;s++)e=i.charCodeAt(s),(e&64512)===55296&&s+1<o&&(n=i.charCodeAt(s+1),(n&64512)===56320&&(e=65536+(e-55296<<10)+(n-56320),s++)),a+=e<128?1:e<2048?2:e<65536?3:4;for(t=new ur.Buf8(a),r=0,s=0;r<a;s++)e=i.charCodeAt(s),(e&64512)===55296&&s+1<o&&(n=i.charCodeAt(s+1),(n&64512)===56320&&(e=65536+(e-55296<<10)+(n-56320),s++)),e<128?t[r++]=e:e<2048?(t[r++]=192|e>>>6,t[r++]=128|e&63):e<65536?(t[r++]=224|e>>>12,t[r++]=128|e>>>6&63,t[r++]=128|e&63):(t[r++]=240|e>>>18,t[r++]=128|e>>>12&63,t[r++]=128|e>>>6&63,t[r++]=128|e&63);return t};function nh(i,t){if(t<65534&&(i.subarray&&eh||!i.subarray&&th))return String.fromCharCode.apply(null,ur.shrinkBuf(i,t));for(var e="",n=0;n<t;n++)e+=String.fromCharCode(i[n]);return e}Ni.buf2binstring=function(i){return nh(i,i.length)};Ni.binstring2buf=function(i){for(var t=new ur.Buf8(i.length),e=0,n=t.length;e<n;e++)t[e]=i.charCodeAt(e);return t};Ni.buf2string=function(i,t){var e,n,s,r,o=t||i.length,a=new Array(o*2);for(n=0,e=0;e<o;){if(s=i[e++],s<128){a[n++]=s;continue}if(r=cs[s],r>4){a[n++]=65533,e+=r-1;continue}for(s&=r===2?31:r===3?15:7;r>1&&e<o;)s=s<<6|i[e++]&63,r--;if(r>1){a[n++]=65533;continue}s<65536?a[n++]=s:(s-=65536,a[n++]=55296|s>>10&1023,a[n++]=56320|s&1023)}return nh(a,n)};Ni.utf8border=function(i,t){var e;for(t=t||i.length,t>i.length&&(t=i.length),e=t-1;e>=0&&(i[e]&192)===128;)e--;return e<0||e===0?t:e+cs[i[e]]>t?e:t}});var rh=Oe((D2,sh)=>{"use strict";sh.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}});var oh=Oe((L2,ah)=>{"use strict";ah.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}});var ch=Oe((U2,lh)=>{"use strict";function m2(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}lh.exports=m2});var uh=Oe((N2,hh)=>{"use strict";function g2(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}hh.exports=g2});var dh=Oe(us=>{"use strict";var Fi=$c(),hs=os(),fr=ih(),le=rh(),bo=oh(),_2=ch(),x2=uh(),fh=Object.prototype.toString;function Qn(i){if(!(this instanceof Qn))return new Qn(i);this.options=hs.assign({chunkSize:16384,windowBits:0,to:""},i||{});var t=this.options;t.raw&&t.windowBits>=0&&t.windowBits<16&&(t.windowBits=-t.windowBits,t.windowBits===0&&(t.windowBits=-15)),t.windowBits>=0&&t.windowBits<16&&!(i&&i.windowBits)&&(t.windowBits+=32),t.windowBits>15&&t.windowBits<48&&(t.windowBits&15)===0&&(t.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new _2,this.strm.avail_out=0;var e=Fi.inflateInit2(this.strm,t.windowBits);if(e!==le.Z_OK)throw new Error(bo[e]);if(this.header=new x2,Fi.inflateGetHeader(this.strm,this.header),t.dictionary&&(typeof t.dictionary=="string"?t.dictionary=fr.string2buf(t.dictionary):fh.call(t.dictionary)==="[object ArrayBuffer]"&&(t.dictionary=new Uint8Array(t.dictionary)),t.raw&&(e=Fi.inflateSetDictionary(this.strm,t.dictionary),e!==le.Z_OK)))throw new Error(bo[e])}Qn.prototype.push=function(i,t){var e=this.strm,n=this.options.chunkSize,s=this.options.dictionary,r,o,a,h,l,c=!1;if(this.ended)return!1;o=t===~~t?t:t===!0?le.Z_FINISH:le.Z_NO_FLUSH,typeof i=="string"?e.input=fr.binstring2buf(i):fh.call(i)==="[object ArrayBuffer]"?e.input=new Uint8Array(i):e.input=i,e.next_in=0,e.avail_in=e.input.length;do{if(e.avail_out===0&&(e.output=new hs.Buf8(n),e.next_out=0,e.avail_out=n),r=Fi.inflate(e,le.Z_NO_FLUSH),r===le.Z_NEED_DICT&&s&&(r=Fi.inflateSetDictionary(this.strm,s)),r===le.Z_BUF_ERROR&&c===!0&&(r=le.Z_OK,c=!1),r!==le.Z_STREAM_END&&r!==le.Z_OK)return this.onEnd(r),this.ended=!0,!1;e.next_out&&(e.avail_out===0||r===le.Z_STREAM_END||e.avail_in===0&&(o===le.Z_FINISH||o===le.Z_SYNC_FLUSH))&&(this.options.to==="string"?(a=fr.utf8border(e.output,e.next_out),h=e.next_out-a,l=fr.buf2string(e.output,a),e.next_out=h,e.avail_out=n-h,h&&hs.arraySet(e.output,e.output,a,h,0),this.onData(l)):this.onData(hs.shrinkBuf(e.output,e.next_out))),e.avail_in===0&&e.avail_out===0&&(c=!0)}while((e.avail_in>0||e.avail_out===0)&&r!==le.Z_STREAM_END);return r===le.Z_STREAM_END&&(o=le.Z_FINISH),o===le.Z_FINISH?(r=Fi.inflateEnd(this.strm),this.onEnd(r),this.ended=!0,r===le.Z_OK):(o===le.Z_SYNC_FLUSH&&(this.onEnd(le.Z_OK),e.avail_out=0),!0)};Qn.prototype.onData=function(i){this.chunks.push(i)};Qn.prototype.onEnd=function(i){i===le.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=hs.flattenChunks(this.chunks)),this.chunks=[],this.err=i,this.msg=this.strm.msg};function wo(i,t){var e=new Qn(t);if(e.push(i,!0),e.err)throw e.msg||bo[e.err];return e.result}function v2(i,t){return t=t||{},t.raw=!0,wo(i,t)}us.Inflate=Qn;us.inflate=wo;us.inflateRaw=v2;us.ungzip=wo});var Eh=0,Do=1,Ah=2;var Bl=1,Th=2,ln=3,Rn=0,Ce=1,ke=2,Tn=0,_i=1,Lo=2,Uo=3,No=4,Ch=5,zn=100,Rh=101,Ih=102,Ph=103,Dh=104,Lh=200,Uh=201,Nh=202,Fh=203,Hr=204,Gr=205,Oh=206,Bh=207,zh=208,kh=209,Vh=210,Hh=211,Gh=212,Wh=213,Xh=214,Wr=0,Xr=1,Yr=2,Mi=3,Zr=4,qr=5,Jr=6,Kr=7,zl=0,Yh=1,Zh=2,Cn=0,qh=1,Jh=2,Kh=3,Qh=4,jh=5,$h=6,tu=7;var kl=300,Si=301,bi=302,Qr=303,jr=304,ir=306,wi=1e3,Hn=1001,$r=1002,qe=1003,eu=1004;var ms=1005;var $e=1006,pr=1007;var Gn=1008;var dn=1009,Vl=1010,Hl=1011,qi=1012,io=1013,Wn=1014,cn=1015,as=1016,so=1017,ro=1018,Ei=1020,Gl=35902,Wl=1021,Xl=1022,Ze=1023,Yl=1024,Zl=1025,xi=1026,Ai=1027,ql=1028,ao=1029,Jl=1030,oo=1031;var lo=1033,zs=33776,ks=33777,Vs=33778,Hs=33779,ta=35840,ea=35841,na=35842,ia=35843,sa=36196,ra=37492,aa=37496,oa=37808,la=37809,ca=37810,ha=37811,ua=37812,fa=37813,da=37814,pa=37815,ma=37816,ga=37817,_a=37818,xa=37819,va=37820,ya=37821,Gs=36492,Ma=36494,Sa=36495,Kl=36283,ba=36284,wa=36285,Ea=36286;var Ws=2300,Aa=2301,mr=2302,Fo=2400,Oo=2401,Bo=2402;var nu=3200,iu=3201;var su=0,ru=1,An="",Se="srgb",Ii="srgb-linear",sr="linear",Qt="srgb";var ti=7680;var zo=519,au=512,ou=513,lu=514,Ql=515,cu=516,hu=517,uu=518,fu=519,ko=35044;var Vo="300 es",hn=2e3,Xs=2001,In=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},_e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ho=1234567,Xi=Math.PI/180,Ji=180/Math.PI;function Pi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_e[i&255]+_e[i>>8&255]+_e[i>>16&255]+_e[i>>24&255]+"-"+_e[t&255]+_e[t>>8&255]+"-"+_e[t>>16&15|64]+_e[t>>24&255]+"-"+_e[e&63|128]+_e[e>>8&255]+"-"+_e[e>>16&255]+_e[e>>24&255]+_e[n&255]+_e[n>>8&255]+_e[n>>16&255]+_e[n>>24&255]).toLowerCase()}function be(i,t,e){return Math.max(t,Math.min(e,i))}function co(i,t){return(i%t+t)%t}function du(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function pu(i,t,e){return i!==t?(e-i)/(t-i):0}function Yi(i,t,e){return(1-e)*i+e*t}function mu(i,t,e,n){return Yi(i,t,1-Math.exp(-e*n))}function gu(i,t=1){return t-Math.abs(co(i,t*2)-t)}function _u(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function xu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function vu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function yu(i,t){return i+Math.random()*(t-i)}function Mu(i){return i*(.5-Math.random())}function Su(i){i!==void 0&&(Ho=i);let t=Ho+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bu(i){return i*Xi}function wu(i){return i*Ji}function Eu(i){return(i&i-1)===0&&i!==0}function Au(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Tu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Cu(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),h=o(e/2),l=r((t+n)/2),c=o((t+n)/2),p=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*c,h*p,h*f,a*l);break;case"YZY":i.set(h*f,a*c,h*p,a*l);break;case"ZXZ":i.set(h*p,h*f,a*c,a*l);break;case"XZX":i.set(a*c,h*g,h*d,a*l);break;case"YXY":i.set(h*d,a*c,h*g,a*l);break;case"ZYZ":i.set(h*g,h*d,a*c,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Di={DEG2RAD:Xi,RAD2DEG:Ji,generateUUID:Pi,clamp:be,euclideanModulo:co,mapLinear:du,inverseLerp:pu,lerp:Yi,damp:mu,pingpong:gu,smoothstep:_u,smootherstep:xu,randInt:vu,randFloat:yu,randFloatSpread:Mu,seededRandom:Su,degToRad:bu,radToDeg:wu,isPowerOfTwo:Eu,ceilPowerOfTwo:Au,floorPowerOfTwo:Tu,setQuaternionFromProperEuler:Cu,normalize:ye,denormalize:pi},Kt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nt=class i{constructor(t,e,n,s,r,o,a,h,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,h,l)}set(t,e,n,s,r,o,a,h,l){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=h,c[6]=n,c[7]=o,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],h=n[6],l=n[1],c=n[4],p=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],u=s[6],E=s[1],w=s[4],S=s[7],I=s[2],R=s[5],C=s[8];return r[0]=o*x+a*E+h*I,r[3]=o*m+a*w+h*R,r[6]=o*u+a*S+h*C,r[1]=l*x+c*E+p*I,r[4]=l*m+c*w+p*R,r[7]=l*u+c*S+p*C,r[2]=f*x+d*E+g*I,r[5]=f*m+d*w+g*R,r[8]=f*u+d*S+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],l=t[7],c=t[8];return e*o*c-e*a*l-n*r*c+n*a*h+s*r*l-s*o*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],l=t[7],c=t[8],p=c*o-a*l,f=a*h-c*r,d=l*r-o*h,g=e*p+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=p*x,t[1]=(s*l-c*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(c*e-s*h)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*h-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let h=Math.cos(r),l=Math.sin(r);return this.set(n*h,n*l,-n*(h*o+l*a)+o+t,-s*l,s*h,-s*(-l*o+h*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(gr.makeScale(t,e)),this}rotate(t){return this.premultiply(gr.makeRotation(-t)),this}translate(t,e){return this.premultiply(gr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gr=new Nt;function jl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ki(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ru(){let i=Ki("canvas");return i.style.display="block",i}var Go={};function Gi(i){i in Go||(Go[i]=!0,console.warn(i))}function Iu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Pu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Du(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ht={enabled:!0,workingColorSpace:Ii,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Qt&&(i.r=un(i.r),i.g=un(i.g),i.b=un(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Qt&&(i.r=vi(i.r),i.g=vi(i.g),i.b=vi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===An?sr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Wo=[.64,.33,.3,.6,.15,.06],Xo=[.2126,.7152,.0722],Yo=[.3127,.329],Zo=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qo=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ht.define({[Ii]:{primaries:Wo,whitePoint:Yo,transfer:sr,toXYZ:Zo,fromXYZ:qo,luminanceCoefficients:Xo,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:Wo,whitePoint:Yo,transfer:Qt,toXYZ:Zo,fromXYZ:qo,luminanceCoefficients:Xo,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}});var ei,Ta=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ei===void 0&&(ei=Ki("canvas")),ei.width=t.width,ei.height=t.height;let n=ei.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ei}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ki("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=un(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(un(e[n]/255)*255):e[n]=un(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lu=0,Ys=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Pi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_r(s[o].image)):r.push(_r(s[o]))}else r=_r(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function _r(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Uu=0,De=class i extends In{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=$e,o=Gn,a=Ze,h=dn,l=i.DEFAULT_ANISOTROPY,c=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=Pi(),this.name="",this.source=new Ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wi:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case $r:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wi:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case $r:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=kl;De.DEFAULT_ANISOTROPY=1;var ae=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,l=h[0],c=h[4],p=h[8],f=h[1],d=h[5],g=h[9],x=h[2],m=h[6],u=h[10];if(Math.abs(c-f)<.01&&Math.abs(p-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+f)<.1&&Math.abs(p+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,S=(d+1)/2,I=(u+1)/2,R=(c+f)/4,C=(p+x)/4,P=(g+m)/4;return w>S&&w>I?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=R/n,r=C/n):S>I?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=R/s,r=P/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=C/r,s=P/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(p-x)*(p-x)+(f-c)*(f-c));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(p-x)/E,this.z=(f-c)/E,this.w=Math.acos((l+d+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ca=class extends In{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new De(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ys(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Ca{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zs=class extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ra=class extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let h=n[s+0],l=n[s+1],c=n[s+2],p=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=h,t[e+1]=l,t[e+2]=c,t[e+3]=p;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(p!==x||h!==f||l!==d||c!==g){let m=1-a,u=h*f+l*d+c*g+p*x,E=u>=0?1:-1,w=1-u*u;if(w>Number.EPSILON){let I=Math.sqrt(w),R=Math.atan2(I,u*E);m=Math.sin(m*R)/I,a=Math.sin(a*R)/I}let S=a*E;if(h=h*m+f*S,l=l*m+d*S,c=c*m+g*S,p=p*m+x*S,m===1-a){let I=1/Math.sqrt(h*h+l*l+c*c+p*p);h*=I,l*=I,c*=I,p*=I}}t[e]=h,t[e+1]=l,t[e+2]=c,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],h=n[s+1],l=n[s+2],c=n[s+3],p=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+c*p+h*d-l*f,t[e+1]=h*g+c*f+l*p-a*d,t[e+2]=l*g+c*d+a*f-h*p,t[e+3]=c*g-a*p-h*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,h=Math.sin,l=a(n/2),c=a(s/2),p=a(r/2),f=h(n/2),d=h(s/2),g=h(r/2);switch(o){case"XYZ":this._x=f*c*p+l*d*g,this._y=l*d*p-f*c*g,this._z=l*c*g+f*d*p,this._w=l*c*p-f*d*g;break;case"YXZ":this._x=f*c*p+l*d*g,this._y=l*d*p-f*c*g,this._z=l*c*g-f*d*p,this._w=l*c*p+f*d*g;break;case"ZXY":this._x=f*c*p-l*d*g,this._y=l*d*p+f*c*g,this._z=l*c*g+f*d*p,this._w=l*c*p-f*d*g;break;case"ZYX":this._x=f*c*p-l*d*g,this._y=l*d*p+f*c*g,this._z=l*c*g-f*d*p,this._w=l*c*p+f*d*g;break;case"YZX":this._x=f*c*p+l*d*g,this._y=l*d*p+f*c*g,this._z=l*c*g-f*d*p,this._w=l*c*p-f*d*g;break;case"XZY":this._x=f*c*p-l*d*g,this._y=l*d*p-f*c*g,this._z=l*c*g+f*d*p,this._w=l*c*p+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],h=e[9],l=e[2],c=e[6],p=e[10],f=n+a+p;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-h)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>p){let d=2*Math.sqrt(1+n-a-p);this._w=(c-h)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>p){let d=2*Math.sqrt(1+a-n-p);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(h+c)/d}else{let d=2*Math.sqrt(1+p-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(h+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,h=e._y,l=e._z,c=e._w;return this._x=n*c+o*a+s*l-r*h,this._y=s*c+o*h+r*a-n*l,this._z=r*c+o*l+n*h-s*a,this._w=o*c-n*a-s*h-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let h=1-a*a;if(h<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(h),c=Math.atan2(l,a),p=Math.sin((1-e)*c)/l,f=Math.sin(e*c)/l;return this._w=o*p+this._w*f,this._x=n*p+this._x*f,this._y=s*p+this._y*f,this._z=r*p+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jo.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,h=t.w,l=2*(o*s-a*n),c=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+h*l+o*p-a*c,this.y=n+h*c+a*l-r*p,this.z=s+h*p+r*c-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,h=e.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xr.copy(this).projectOnVector(t),this.sub(xr)}reflect(t){return this.sub(xr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xr=new B,Jo=new Pn,Xn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(We.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(We.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=We.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,We):We.fromBufferAttribute(r,o),We.applyMatrix4(t.matrixWorld),this.expandByPoint(We);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gs.copy(n.boundingBox)),gs.applyMatrix4(t.matrixWorld),this.union(gs)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,We),We.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zi),_s.subVectors(this.max,zi),ni.subVectors(t.a,zi),ii.subVectors(t.b,zi),si.subVectors(t.c,zi),yn.subVectors(ii,ni),Mn.subVectors(si,ii),Dn.subVectors(ni,si);let e=[0,-yn.z,yn.y,0,-Mn.z,Mn.y,0,-Dn.z,Dn.y,yn.z,0,-yn.x,Mn.z,0,-Mn.x,Dn.z,0,-Dn.x,-yn.y,yn.x,0,-Mn.y,Mn.x,0,-Dn.y,Dn.x,0];return!vr(e,ni,ii,si,_s)||(e=[1,0,0,0,1,0,0,0,1],!vr(e,ni,ii,si,_s))?!1:(xs.crossVectors(yn,Mn),e=[xs.x,xs.y,xs.z],vr(e,ni,ii,si,_s))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,We).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(We).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},nn=[new B,new B,new B,new B,new B,new B,new B,new B],We=new B,gs=new Xn,ni=new B,ii=new B,si=new B,yn=new B,Mn=new B,Dn=new B,zi=new B,_s=new B,xs=new B,Ln=new B;function vr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ln.fromArray(i,r);let a=s.x*Math.abs(Ln.x)+s.y*Math.abs(Ln.y)+s.z*Math.abs(Ln.z),h=t.dot(Ln),l=e.dot(Ln),c=n.dot(Ln);if(Math.max(-Math.max(h,l,c),Math.min(h,l,c))>a)return!1}return!0}var Nu=new Xn,ki=new B,yr=new B,Ti=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Nu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ki.subVectors(t,this.center);let e=ki.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ki,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ki.copy(t.center).add(yr)),this.expandByPoint(ki.copy(t.center).sub(yr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},sn=new B,Mr=new B,vs=new B,Sn=new B,Sr=new B,ys=new B,br=new B,Qi=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(sn.copy(this.origin).addScaledVector(this.direction,e),sn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mr.copy(t).add(e).multiplyScalar(.5),vs.copy(e).sub(t).normalize(),Sn.copy(this.origin).sub(Mr);let r=t.distanceTo(e)*.5,o=-this.direction.dot(vs),a=Sn.dot(this.direction),h=-Sn.dot(vs),l=Sn.lengthSq(),c=Math.abs(1-o*o),p,f,d,g;if(c>0)if(p=o*h-a,f=o*a-h,g=r*c,p>=0)if(f>=-g)if(f<=g){let x=1/c;p*=x,f*=x,d=p*(p+o*f+2*a)+f*(o*p+f+2*h)+l}else f=r,p=Math.max(0,-(o*f+a)),d=-p*p+f*(f+2*h)+l;else f=-r,p=Math.max(0,-(o*f+a)),d=-p*p+f*(f+2*h)+l;else f<=-g?(p=Math.max(0,-(-o*r+a)),f=p>0?-r:Math.min(Math.max(-r,-h),r),d=-p*p+f*(f+2*h)+l):f<=g?(p=0,f=Math.min(Math.max(-r,-h),r),d=f*(f+2*h)+l):(p=Math.max(0,-(o*r+a)),f=p>0?r:Math.min(Math.max(-r,-h),r),d=-p*p+f*(f+2*h)+l);else f=o>0?-r:r,p=Math.max(0,-(o*f+a)),d=-p*p+f*(f+2*h)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Mr).addScaledVector(vs,f),d}intersectSphere(t,e){sn.subVectors(t.center,this.origin);let n=sn.dot(this.direction),s=sn.dot(sn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,h,l=1/this.direction.x,c=1/this.direction.y,p=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),c>=0?(r=(t.min.y-f.y)*c,o=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,o=(t.min.y-f.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-f.z)*p,h=(t.max.z-f.z)*p):(a=(t.max.z-f.z)*p,h=(t.min.z-f.z)*p),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,sn)!==null}intersectTriangle(t,e,n,s,r){Sr.subVectors(e,t),ys.subVectors(n,t),br.crossVectors(Sr,ys);let o=this.direction.dot(br),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Sn.subVectors(this.origin,t);let h=a*this.direction.dot(ys.crossVectors(Sn,ys));if(h<0)return null;let l=a*this.direction.dot(Sr.cross(Sn));if(l<0||h+l>o)return null;let c=-a*Sn.dot(br);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class i{constructor(t,e,n,s,r,o,a,h,l,c,p,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,h,l,c,p,f,d,g,x,m)}set(t,e,n,s,r,o,a,h,l,c,p,f,d,g,x,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=h,u[2]=l,u[6]=c,u[10]=p,u[14]=f,u[3]=d,u[7]=g,u[11]=x,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ri.setFromMatrixColumn(t,0).length(),r=1/ri.setFromMatrixColumn(t,1).length(),o=1/ri.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),l=Math.sin(s),c=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=o*c,d=o*p,g=a*c,x=a*p;e[0]=h*c,e[4]=-h*p,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*h,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*h}else if(t.order==="YXZ"){let f=h*c,d=h*p,g=l*c,x=l*p;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*p,e[5]=o*c,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*h}else if(t.order==="ZXY"){let f=h*c,d=h*p,g=l*c,x=l*p;e[0]=f-x*a,e[4]=-o*p,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*c,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*h}else if(t.order==="ZYX"){let f=o*c,d=o*p,g=a*c,x=a*p;e[0]=h*c,e[4]=g*l-d,e[8]=f*l+x,e[1]=h*p,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*h,e[10]=o*h}else if(t.order==="YZX"){let f=o*h,d=o*l,g=a*h,x=a*l;e[0]=h*c,e[4]=x-f*p,e[8]=g*p+d,e[1]=p,e[5]=o*c,e[9]=-a*c,e[2]=-l*c,e[6]=d*p+g,e[10]=f-x*p}else if(t.order==="XZY"){let f=o*h,d=o*l,g=a*h,x=a*l;e[0]=h*c,e[4]=-p,e[8]=l*c,e[1]=f*p+x,e[5]=o*c,e[9]=d*p-g,e[2]=g*p-d,e[6]=a*c,e[10]=x*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fu,t,Ou)}lookAt(t,e,n){let s=this.elements;return Ie.subVectors(t,e),Ie.lengthSq()===0&&(Ie.z=1),Ie.normalize(),bn.crossVectors(n,Ie),bn.lengthSq()===0&&(Math.abs(n.z)===1?Ie.x+=1e-4:Ie.z+=1e-4,Ie.normalize(),bn.crossVectors(n,Ie)),bn.normalize(),Ms.crossVectors(Ie,bn),s[0]=bn.x,s[4]=Ms.x,s[8]=Ie.x,s[1]=bn.y,s[5]=Ms.y,s[9]=Ie.y,s[2]=bn.z,s[6]=Ms.z,s[10]=Ie.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],h=n[8],l=n[12],c=n[1],p=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],u=n[14],E=n[3],w=n[7],S=n[11],I=n[15],R=s[0],C=s[4],P=s[8],M=s[12],v=s[1],A=s[5],z=s[9],G=s[13],Z=s[2],et=s[6],k=s[10],K=s[14],W=s[3],ot=s[7],dt=s[11],vt=s[15];return r[0]=o*R+a*v+h*Z+l*W,r[4]=o*C+a*A+h*et+l*ot,r[8]=o*P+a*z+h*k+l*dt,r[12]=o*M+a*G+h*K+l*vt,r[1]=c*R+p*v+f*Z+d*W,r[5]=c*C+p*A+f*et+d*ot,r[9]=c*P+p*z+f*k+d*dt,r[13]=c*M+p*G+f*K+d*vt,r[2]=g*R+x*v+m*Z+u*W,r[6]=g*C+x*A+m*et+u*ot,r[10]=g*P+x*z+m*k+u*dt,r[14]=g*M+x*G+m*K+u*vt,r[3]=E*R+w*v+S*Z+I*W,r[7]=E*C+w*A+S*et+I*ot,r[11]=E*P+w*z+S*k+I*dt,r[15]=E*M+w*G+S*K+I*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],h=t[9],l=t[13],c=t[2],p=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],u=t[15];return g*(+r*h*p-s*l*p-r*a*f+n*l*f+s*a*d-n*h*d)+x*(+e*h*d-e*l*f+r*o*f-s*o*d+s*l*c-r*h*c)+m*(+e*l*p-e*a*d-r*o*p+n*o*d+r*a*c-n*l*c)+u*(-s*a*c-e*h*p+e*a*f+s*o*p-n*o*f+n*h*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],l=t[7],c=t[8],p=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],u=t[15],E=p*m*l-x*f*l+x*h*d-a*m*d-p*h*u+a*f*u,w=g*f*l-c*m*l-g*h*d+o*m*d+c*h*u-o*f*u,S=c*x*l-g*p*l+g*a*d-o*x*d-c*a*u+o*p*u,I=g*p*h-c*x*h-g*a*f+o*x*f+c*a*m-o*p*m,R=e*E+n*w+s*S+r*I;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return t[0]=E*C,t[1]=(x*f*r-p*m*r-x*s*d+n*m*d+p*s*u-n*f*u)*C,t[2]=(a*m*r-x*h*r+x*s*l-n*m*l-a*s*u+n*h*u)*C,t[3]=(p*h*r-a*f*r-p*s*l+n*f*l+a*s*d-n*h*d)*C,t[4]=w*C,t[5]=(c*m*r-g*f*r+g*s*d-e*m*d-c*s*u+e*f*u)*C,t[6]=(g*h*r-o*m*r-g*s*l+e*m*l+o*s*u-e*h*u)*C,t[7]=(o*f*r-c*h*r+c*s*l-e*f*l-o*s*d+e*h*d)*C,t[8]=S*C,t[9]=(g*p*r-c*x*r-g*n*d+e*x*d+c*n*u-e*p*u)*C,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*u+e*a*u)*C,t[11]=(c*a*r-o*p*r-c*n*l+e*p*l+o*n*d-e*a*d)*C,t[12]=I*C,t[13]=(c*x*s-g*p*s+g*n*f-e*x*f-c*n*m+e*p*m)*C,t[14]=(g*a*s-o*x*s-g*n*h+e*x*h+o*n*m-e*a*m)*C,t[15]=(o*p*s-c*a*s+c*n*h-e*p*h-o*n*f+e*a*f)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,h=t.z,l=r*o,c=r*a;return this.set(l*o+n,l*a-s*h,l*h+s*a,0,l*a+s*h,c*a+n,c*h-s*o,0,l*h-s*a,c*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,h=e._w,l=r+r,c=o+o,p=a+a,f=r*l,d=r*c,g=r*p,x=o*c,m=o*p,u=a*p,E=h*l,w=h*c,S=h*p,I=n.x,R=n.y,C=n.z;return s[0]=(1-(x+u))*I,s[1]=(d+S)*I,s[2]=(g-w)*I,s[3]=0,s[4]=(d-S)*R,s[5]=(1-(f+u))*R,s[6]=(m+E)*R,s[7]=0,s[8]=(g+w)*C,s[9]=(m-E)*C,s[10]=(1-(f+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ri.set(s[0],s[1],s[2]).length(),o=ri.set(s[4],s[5],s[6]).length(),a=ri.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xe.copy(this);let l=1/r,c=1/o,p=1/a;return Xe.elements[0]*=l,Xe.elements[1]*=l,Xe.elements[2]*=l,Xe.elements[4]*=c,Xe.elements[5]*=c,Xe.elements[6]*=c,Xe.elements[8]*=p,Xe.elements[9]*=p,Xe.elements[10]*=p,e.setFromRotationMatrix(Xe),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=hn){let h=this.elements,l=2*r/(e-t),c=2*r/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(a===hn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Xs)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=l,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=c,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=d,h[14]=g,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=hn){let h=this.elements,l=1/(e-t),c=1/(n-s),p=1/(o-r),f=(e+t)*l,d=(n+s)*c,g,x;if(a===hn)g=(o+r)*p,x=-2*p;else if(a===Xs)g=r*p,x=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=2*l,h[4]=0,h[8]=0,h[12]=-f,h[1]=0,h[5]=2*c,h[9]=0,h[13]=-d,h[2]=0,h[6]=0,h[10]=x,h[14]=-g,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ri=new B,Xe=new oe,Fu=new B(0,0,0),Ou=new B(1,1,1),bn=new B,Ms=new B,Ie=new B,Ko=new oe,Qo=new Pn,mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],h=s[1],l=s[5],c=s[9],p=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-be(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-be(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ko.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ko,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qo.setFromEuler(this),this.setFromQuaternion(Qo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var ji=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bu=0,jo=new B,ai=new Pn,rn=new oe,Ss=new B,Vi=new B,zu=new B,ku=new Pn,$o=new B(1,0,0),tl=new B(0,1,0),el=new B(0,0,1),nl={type:"added"},Vu={type:"removed"},oi={type:"childadded",child:null},wr={type:"childremoved",child:null},Ve=class i extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new mn,n=new Pn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Nt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ji,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ai.setFromAxisAngle(t,e),this.quaternion.multiply(ai),this}rotateOnWorldAxis(t,e){return ai.setFromAxisAngle(t,e),this.quaternion.premultiply(ai),this}rotateX(t){return this.rotateOnAxis($o,t)}rotateY(t){return this.rotateOnAxis(tl,t)}rotateZ(t){return this.rotateOnAxis(el,t)}translateOnAxis(t,e){return jo.copy(t).applyQuaternion(this.quaternion),this.position.add(jo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($o,t)}translateY(t){return this.translateOnAxis(tl,t)}translateZ(t){return this.translateOnAxis(el,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ss.copy(t):Ss.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rn.lookAt(Vi,Ss,this.up):rn.lookAt(Ss,Vi,this.up),this.quaternion.setFromRotationMatrix(rn),s&&(rn.extractRotation(s.matrixWorld),ai.setFromRotationMatrix(rn),this.quaternion.premultiply(ai.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nl),oi.child=t,this.dispatchEvent(oi),oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vu),wr.child=t,this.dispatchEvent(wr),wr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nl),oi.child=t,this.dispatchEvent(oi),oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vi,t,zu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vi,ku,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let l=0,c=h.length;l<c;l++){let p=h[l];r(t.shapes,p)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,l=this.material.length;h<l;h++)a.push(r(t.materials,this.material[h]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(t.animations,h))}}if(e){let a=o(t.geometries),h=o(t.materials),l=o(t.textures),c=o(t.images),p=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let h=[];for(let l in a){let c=a[l];delete c.metadata,h.push(c)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ve.DEFAULT_UP=new B(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ye=new B,an=new B,Er=new B,on=new B,li=new B,ci=new B,il=new B,Ar=new B,Tr=new B,Cr=new B,Rr=new ae,Ir=new ae,Pr=new ae,kn=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ye.subVectors(t,e),s.cross(Ye);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ye.subVectors(s,e),an.subVectors(n,e),Er.subVectors(t,e);let o=Ye.dot(Ye),a=Ye.dot(an),h=Ye.dot(Er),l=an.dot(an),c=an.dot(Er),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;let f=1/p,d=(l*h-a*c)*f,g=(o*c-a*h)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,on)===null?!1:on.x>=0&&on.y>=0&&on.x+on.y<=1}static getInterpolation(t,e,n,s,r,o,a,h){return this.getBarycoord(t,e,n,s,on)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,on.x),h.addScaledVector(o,on.y),h.addScaledVector(a,on.z),h)}static getInterpolatedAttribute(t,e,n,s,r,o){return Rr.setScalar(0),Ir.setScalar(0),Pr.setScalar(0),Rr.fromBufferAttribute(t,e),Ir.fromBufferAttribute(t,n),Pr.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Rr,r.x),o.addScaledVector(Ir,r.y),o.addScaledVector(Pr,r.z),o}static isFrontFacing(t,e,n,s){return Ye.subVectors(n,e),an.subVectors(t,e),Ye.cross(an).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ye.subVectors(this.c,this.b),an.subVectors(this.a,this.b),Ye.cross(an).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;li.subVectors(s,n),ci.subVectors(r,n),Ar.subVectors(t,n);let h=li.dot(Ar),l=ci.dot(Ar);if(h<=0&&l<=0)return e.copy(n);Tr.subVectors(t,s);let c=li.dot(Tr),p=ci.dot(Tr);if(c>=0&&p<=c)return e.copy(s);let f=h*p-c*l;if(f<=0&&h>=0&&c<=0)return o=h/(h-c),e.copy(n).addScaledVector(li,o);Cr.subVectors(t,r);let d=li.dot(Cr),g=ci.dot(Cr);if(g>=0&&d<=g)return e.copy(r);let x=d*l-h*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ci,a);let m=c*g-d*p;if(m<=0&&p-c>=0&&d-g>=0)return il.subVectors(r,s),a=(p-c)/(p-c+(d-g)),e.copy(s).addScaledVector(il,a);let u=1/(m+x+f);return o=x*u,a=f*u,e.copy(n).addScaledVector(li,o).addScaledVector(ci,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$l={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},bs={h:0,s:0,l:0};function Dr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ht.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ht.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ht.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ht.workingColorSpace){if(t=co(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Dr(o,r,t+1/3),this.g=Dr(o,r,t),this.b=Dr(o,r,t-1/3)}return Ht.toWorkingColorSpace(this,s),this}setStyle(t,e=Se){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){let n=$l[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=un(t.r),this.g=un(t.g),this.b=un(t.b),this}copyLinearToSRGB(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return Ht.fromWorkingColorSpace(xe.copy(this),t),Math.round(be(xe.r*255,0,255))*65536+Math.round(be(xe.g*255,0,255))*256+Math.round(be(xe.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ht.workingColorSpace){Ht.fromWorkingColorSpace(xe.copy(this),e);let n=xe.r,s=xe.g,r=xe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),h,l,c=(a+o)/2;if(a===o)h=0,l=0;else{let p=o-a;switch(l=c<=.5?p/(o+a):p/(2-o-a),o){case n:h=(s-r)/p+(s<r?6:0);break;case s:h=(r-n)/p+2;break;case r:h=(n-s)/p+4;break}h/=6}return t.h=h,t.s=l,t.l=c,t}getRGB(t,e=Ht.workingColorSpace){return Ht.fromWorkingColorSpace(xe.copy(this),e),t.r=xe.r,t.g=xe.g,t.b=xe.b,t}getStyle(t=Se){Ht.fromWorkingColorSpace(xe.copy(this),t);let e=xe.r,n=xe.g,s=xe.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wn),this.setHSL(wn.h+t,wn.s+e,wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wn),t.getHSL(bs);let n=Yi(wn.h,bs.h,e),s=Yi(wn.s,bs.s,e),r=Yi(wn.l,bs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xe=new Zt;Zt.NAMES=$l;var Hu=0,Yn=class extends In{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Pi(),this.name="",this.blending=_i,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hr,this.blendDst=Gr,this.blendEquation=zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ti,this.stencilZFail=ti,this.stencilZPass=ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_i&&(n.blending=this.blending),this.side!==Rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Hr&&(n.blendSrc=this.blendSrc),this.blendDst!==Gr&&(n.blendDst=this.blendDst),this.blendEquation!==zn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Mi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Zn=class extends Yn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ce=new B,ws=new Kt,he=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ko,this.updateRanges=[],this.gpuType=cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ws.fromBufferAttribute(this,e),ws.applyMatrix3(t),this.setXY(e,ws.x,ws.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix3(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix4(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyNormalMatrix(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.transformDirection(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=pi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ko&&(t.usage=this.usage),t}};var qs=class extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Js=class extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fn=class extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}},Gu=0,Be=new oe,Lr=new Ve,hi=new B,Pe=new Xn,Hi=new Xn,pe=new B,Le=class i extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jl(t)?Js:qs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Nt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Be.makeRotationFromQuaternion(t),this.applyMatrix4(Be),this}rotateX(t){return Be.makeRotationX(t),this.applyMatrix4(Be),this}rotateY(t){return Be.makeRotationY(t),this.applyMatrix4(Be),this}rotateZ(t){return Be.makeRotationZ(t),this.applyMatrix4(Be),this}translate(t,e,n){return Be.makeTranslation(t,e,n),this.applyMatrix4(Be),this}scale(t,e,n){return Be.makeScale(t,e,n),this.applyMatrix4(Be),this}lookAt(t){return Lr.lookAt(t),Lr.updateMatrix(),this.applyMatrix4(Lr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hi).negate(),this.translate(hi.x,hi.y,hi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fn(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pe.setFromBufferAttribute(r),this.morphTargetsRelative?(pe.addVectors(this.boundingBox.min,Pe.min),this.boundingBox.expandByPoint(pe),pe.addVectors(this.boundingBox.max,Pe.max),this.boundingBox.expandByPoint(pe)):(this.boundingBox.expandByPoint(Pe.min),this.boundingBox.expandByPoint(Pe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Pe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Hi.setFromBufferAttribute(a),this.morphTargetsRelative?(pe.addVectors(Pe.min,Hi.min),Pe.expandByPoint(pe),pe.addVectors(Pe.max,Hi.max),Pe.expandByPoint(pe)):(Pe.expandByPoint(Hi.min),Pe.expandByPoint(Hi.max))}Pe.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],h=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)pe.fromBufferAttribute(a,l),h&&(hi.fromBufferAttribute(t,l),pe.add(hi)),s=Math.max(s,n.distanceToSquared(pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new he(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],h=[];for(let P=0;P<n.count;P++)a[P]=new B,h[P]=new B;let l=new B,c=new B,p=new B,f=new Kt,d=new Kt,g=new Kt,x=new B,m=new B;function u(P,M,v){l.fromBufferAttribute(n,P),c.fromBufferAttribute(n,M),p.fromBufferAttribute(n,v),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),c.sub(l),p.sub(l),d.sub(f),g.sub(f);let A=1/(d.x*g.y-g.x*d.y);isFinite(A)&&(x.copy(c).multiplyScalar(g.y).addScaledVector(p,-d.y).multiplyScalar(A),m.copy(p).multiplyScalar(d.x).addScaledVector(c,-g.x).multiplyScalar(A),a[P].add(x),a[M].add(x),a[v].add(x),h[P].add(m),h[M].add(m),h[v].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,M=E.length;P<M;++P){let v=E[P],A=v.start,z=v.count;for(let G=A,Z=A+z;G<Z;G+=3)u(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let w=new B,S=new B,I=new B,R=new B;function C(P){I.fromBufferAttribute(s,P),R.copy(I);let M=a[P];w.copy(M),w.sub(I.multiplyScalar(I.dot(M))).normalize(),S.crossVectors(R,M);let A=S.dot(h[P])<0?-1:1;o.setXYZW(P,w.x,w.y,w.z,A)}for(let P=0,M=E.length;P<M;++P){let v=E[P],A=v.start,z=v.count;for(let G=A,Z=A+z;G<Z;G+=3)C(t.getX(G+0)),C(t.getX(G+1)),C(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,o=new B,a=new B,h=new B,l=new B,c=new B,p=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),c.subVectors(o,r),p.subVectors(s,r),c.cross(p),a.fromBufferAttribute(n,g),h.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(c),h.add(c),l.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,h.x,h.y,h.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),c.subVectors(o,r),p.subVectors(s,r),c.cross(p),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pe.fromBufferAttribute(t,e),pe.normalize(),t.setXYZ(e,pe.x,pe.y,pe.z)}toNonIndexed(){function t(a,h){let l=a.array,c=a.itemSize,p=a.normalized,f=new l.constructor(h.length*c),d=0,g=0;for(let x=0,m=h.length;x<m;x++){a.isInterleavedBufferAttribute?d=h[x]*a.data.stride+a.offset:d=h[x]*c;for(let u=0;u<c;u++)f[g++]=l[d++]}return new he(f,c,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let h=s[a],l=t(h,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let h=[],l=r[a];for(let c=0,p=l.length;c<p;c++){let f=l[c],d=t(f,n);h.push(d)}e.morphAttributes[a]=h}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(t[l]=h[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let l=n[h];t.data.attributes[h]=l.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],c=[];for(let p=0,f=l.length;p<f;p++){let d=l[p];c.push(d.toJSON(t.data))}c.length>0&&(s[h]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(e))}let r=t.morphAttributes;for(let l in r){let c=[],p=r[l];for(let f=0,d=p.length;f<d;f++)c.push(p[f].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,c=o.length;l<c;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sl=new oe,Un=new Qi,Es=new Ti,rl=new B,As=new B,Ts=new B,Cs=new B,Ur=new B,Rs=new B,al=new B,Is=new B,Te=class extends Ve{constructor(t=new Le,e=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Rs.set(0,0,0);for(let h=0,l=r.length;h<l;h++){let c=a[h],p=r[h];c!==0&&(Ur.fromBufferAttribute(p,t),o?Rs.addScaledVector(Ur,c):Rs.addScaledVector(Ur.sub(e),c))}e.add(Rs)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Es.copy(n.boundingSphere),Es.applyMatrix4(r),Un.copy(t.ray).recast(t.near),!(Es.containsPoint(Un.origin)===!1&&(Un.intersectSphere(Es,rl)===null||Un.origin.distanceToSquared(rl)>(t.far-t.near)**2))&&(sl.copy(r).invert(),Un.copy(t.ray).applyMatrix4(sl),!(n.boundingBox!==null&&Un.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Un)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,p=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],u=o[m.materialIndex],E=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=E,I=w;S<I;S+=3){let R=a.getX(S),C=a.getX(S+1),P=a.getX(S+2);s=Ps(this,u,t,n,l,c,p,R,C,P),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,u=x;m<u;m+=3){let E=a.getX(m),w=a.getX(m+1),S=a.getX(m+2);s=Ps(this,o,t,n,l,c,p,E,w,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],u=o[m.materialIndex],E=Math.max(m.start,d.start),w=Math.min(h.count,Math.min(m.start+m.count,d.start+d.count));for(let S=E,I=w;S<I;S+=3){let R=S,C=S+1,P=S+2;s=Ps(this,u,t,n,l,c,p,R,C,P),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(h.count,d.start+d.count);for(let m=g,u=x;m<u;m+=3){let E=m,w=m+1,S=m+2;s=Ps(this,o,t,n,l,c,p,E,w,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Wu(i,t,e,n,s,r,o,a){let h;if(t.side===Ce?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,t.side===Rn,a),h===null)return null;Is.copy(a),Is.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Is);return l<e.near||l>e.far?null:{distance:l,point:Is.clone(),object:i}}function Ps(i,t,e,n,s,r,o,a,h,l){i.getVertexPosition(a,As),i.getVertexPosition(h,Ts),i.getVertexPosition(l,Cs);let c=Wu(i,t,e,n,As,Ts,Cs,al);if(c){let p=new B;kn.getBarycoord(al,As,Ts,Cs,p),s&&(c.uv=kn.getInterpolatedAttribute(s,a,h,l,p,new Kt)),r&&(c.uv1=kn.getInterpolatedAttribute(r,a,h,l,p,new Kt)),o&&(c.normal=kn.getInterpolatedAttribute(o,a,h,l,p,new B),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a,b:h,c:l,normal:new B,materialIndex:0};kn.getNormal(As,Ts,Cs,f.normal),c.face=f,c.barycoord=p}return c}var $i=class i extends Le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],l=[],c=[],p=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new fn(l,3)),this.setAttribute("normal",new fn(c,3)),this.setAttribute("uv",new fn(p,2));function g(x,m,u,E,w,S,I,R,C,P,M){let v=S/C,A=I/P,z=S/2,G=I/2,Z=R/2,et=C+1,k=P+1,K=0,W=0,ot=new B;for(let dt=0;dt<k;dt++){let vt=dt*A-G;for(let Pt=0;Pt<et;Pt++){let Yt=Pt*v-z;ot[x]=Yt*E,ot[m]=vt*w,ot[u]=Z,l.push(ot.x,ot.y,ot.z),ot[x]=0,ot[m]=0,ot[u]=R>0?1:-1,c.push(ot.x,ot.y,ot.z),p.push(Pt/C),p.push(1-dt/P),K+=1}}for(let dt=0;dt<P;dt++)for(let vt=0;vt<C;vt++){let Pt=f+vt+et*dt,Yt=f+vt+et*(dt+1),X=f+(vt+1)+et*(dt+1),tt=f+(vt+1)+et*dt;h.push(Pt,Yt,tt),h.push(Yt,X,tt),W+=6}a.addGroup(d,W,M),d+=W,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ci(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Me(i){let t={};for(let e=0;e<i.length;e++){let n=Ci(i[e]);for(let s in n)t[s]=n[s]}return t}function Xu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function tc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ht.workingColorSpace}var Yu={clone:Ci,merge:Me},Zu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends Yn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zu,this.fragmentShader=qu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ci(t.uniforms),this.uniformsGroups=Xu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ks=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},En=new B,ol=new Kt,ll=new Kt,ve=class extends Ks{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ji*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xi*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ji*2*Math.atan(Math.tan(Xi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){En.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(En.x,En.y).multiplyScalar(-t/En.z),En.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(En.x,En.y).multiplyScalar(-t/En.z)}getViewSize(t,e){return this.getViewBounds(t,ol,ll),e.subVectors(ll,ol)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xi*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/h,e-=o.offsetY*n/l,s*=o.width/h,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ui=-90,fi=1,Ia=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ve(ui,fi,t,e);s.layers=this.layers,this.add(s);let r=new ve(ui,fi,t,e);r.layers=this.layers,this.add(r);let o=new ve(ui,fi,t,e);o.layers=this.layers,this.add(o);let a=new ve(ui,fi,t,e);a.layers=this.layers,this.add(a);let h=new ve(ui,fi,t,e);h.layers=this.layers,this.add(h);let l=new ve(ui,fi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,h]=e;for(let l of e)this.remove(l);if(t===hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,l,c]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,h),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(p,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Qs=class extends De{constructor(t,e,n,s,r,o,a,h,l,c){t=t!==void 0?t:[],e=e!==void 0?e:Si,super(t,e,n,s,r,o,a,h,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pa=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qs(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:$e}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new $i(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ce,blending:Tn});r.uniforms.tEquirect.value=e;let o=new Te(s,r),a=e.minFilter;return e.minFilter===Gn&&(e.minFilter=$e),new Ia(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Nr=new B,Ju=new B,Ku=new Nt,ze=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Nr.subVectors(n,e).cross(Ju.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Nr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ku.getNormalMatrix(t),s=this.coplanarPoint(Nr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Nn=new Ti,Ds=new B,js=class{constructor(t=new ze,e=new ze,n=new ze,s=new ze,r=new ze,o=new ze){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],h=s[3],l=s[4],c=s[5],p=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],u=s[12],E=s[13],w=s[14],S=s[15];if(n[0].setComponents(h-r,f-l,m-d,S-u).normalize(),n[1].setComponents(h+r,f+l,m+d,S+u).normalize(),n[2].setComponents(h+o,f+c,m+g,S+E).normalize(),n[3].setComponents(h-o,f-c,m-g,S-E).normalize(),n[4].setComponents(h-a,f-p,m-x,S-w).normalize(),e===hn)n[5].setComponents(h+a,f+p,m+x,S+w).normalize();else if(e===Xs)n[5].setComponents(a,p,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Nn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Nn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Nn)}intersectsSprite(t){return Nn.center.set(0,0,0),Nn.radius=.7071067811865476,Nn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Nn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ds.x=s.normal.x>0?t.max.x:t.min.x,Ds.y=s.normal.y>0?t.max.y:t.min.y,Ds.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ds)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ec(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qu(i){let t=new WeakMap;function e(a,h){let l=a.array,c=a.usage,p=l.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,l,c),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,h,l){let c=h.array,p=h.updateRanges;if(i.bindBuffer(l,a),p.length===0)i.bufferSubData(l,0,c);else{p.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<p.length;d++){let g=p[f],x=p[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,p[f]=x)}p.length=f+1;for(let d=0,g=p.length;d<g;d++){let x=p[d];i.bufferSubData(l,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=t.get(a);h&&(i.deleteBuffer(h.buffer),t.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,h));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,h),l.version=a.version}}return{get:s,remove:r,update:o}}var $s=class i extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),h=Math.floor(s),l=a+1,c=h+1,p=t/a,f=e/h,d=[],g=[],x=[],m=[];for(let u=0;u<c;u++){let E=u*f-o;for(let w=0;w<l;w++){let S=w*p-r;g.push(S,-E,0),x.push(0,0,1),m.push(w/a),m.push(1-u/h)}}for(let u=0;u<h;u++)for(let E=0;E<a;E++){let w=E+l*u,S=E+l*(u+1),I=E+1+l*(u+1),R=E+1+l*u;d.push(w,S,R),d.push(S,I,R)}this.setIndex(d),this.setAttribute("position",new fn(g,3)),this.setAttribute("normal",new fn(x,3)),this.setAttribute("uv",new fn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ju=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$u=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,t0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,r0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,o0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,l0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,u0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,f0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,M0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,S0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,b0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C0="gl_FragColor = linearToOutputTexel( gl_FragColor );",R0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,D0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,N0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,k0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,W0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,X0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,K0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Q0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,j0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ef=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,af=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,of=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,lf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ff=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,df=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,mf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,_f=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Sf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ef=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Af=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Cf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,If=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Df=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Nf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ff=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Of=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Bf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,kf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Hf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Qf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$f=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,td=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ed=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,id=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,rd=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ad=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,od=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ld=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hd=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ud=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,dd=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pd=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,md=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gd=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,_d=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xd=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,vd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,yd=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Md=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sd=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,bd=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wd=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ed=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ad=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Td=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cd=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rd=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Id=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Pd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ft={alphahash_fragment:ju,alphahash_pars_fragment:$u,alphamap_fragment:t0,alphamap_pars_fragment:e0,alphatest_fragment:n0,alphatest_pars_fragment:i0,aomap_fragment:s0,aomap_pars_fragment:r0,batching_pars_vertex:a0,batching_vertex:o0,begin_vertex:l0,beginnormal_vertex:c0,bsdfs:h0,iridescence_fragment:u0,bumpmap_pars_fragment:f0,clipping_planes_fragment:d0,clipping_planes_pars_fragment:p0,clipping_planes_pars_vertex:m0,clipping_planes_vertex:g0,color_fragment:_0,color_pars_fragment:x0,color_pars_vertex:v0,color_vertex:y0,common:M0,cube_uv_reflection_fragment:S0,defaultnormal_vertex:b0,displacementmap_pars_vertex:w0,displacementmap_vertex:E0,emissivemap_fragment:A0,emissivemap_pars_fragment:T0,colorspace_fragment:C0,colorspace_pars_fragment:R0,envmap_fragment:I0,envmap_common_pars_fragment:P0,envmap_pars_fragment:D0,envmap_pars_vertex:L0,envmap_physical_pars_fragment:W0,envmap_vertex:U0,fog_vertex:N0,fog_pars_vertex:F0,fog_fragment:O0,fog_pars_fragment:B0,gradientmap_pars_fragment:z0,lightmap_pars_fragment:k0,lights_lambert_fragment:V0,lights_lambert_pars_fragment:H0,lights_pars_begin:G0,lights_toon_fragment:X0,lights_toon_pars_fragment:Y0,lights_phong_fragment:Z0,lights_phong_pars_fragment:q0,lights_physical_fragment:J0,lights_physical_pars_fragment:K0,lights_fragment_begin:Q0,lights_fragment_maps:j0,lights_fragment_end:$0,logdepthbuf_fragment:tf,logdepthbuf_pars_fragment:ef,logdepthbuf_pars_vertex:nf,logdepthbuf_vertex:sf,map_fragment:rf,map_pars_fragment:af,map_particle_fragment:of,map_particle_pars_fragment:lf,metalnessmap_fragment:cf,metalnessmap_pars_fragment:hf,morphinstance_vertex:uf,morphcolor_vertex:ff,morphnormal_vertex:df,morphtarget_pars_vertex:pf,morphtarget_vertex:mf,normal_fragment_begin:gf,normal_fragment_maps:_f,normal_pars_fragment:xf,normal_pars_vertex:vf,normal_vertex:yf,normalmap_pars_fragment:Mf,clearcoat_normal_fragment_begin:Sf,clearcoat_normal_fragment_maps:bf,clearcoat_pars_fragment:wf,iridescence_pars_fragment:Ef,opaque_fragment:Af,packing:Tf,premultiplied_alpha_fragment:Cf,project_vertex:Rf,dithering_fragment:If,dithering_pars_fragment:Pf,roughnessmap_fragment:Df,roughnessmap_pars_fragment:Lf,shadowmap_pars_fragment:Uf,shadowmap_pars_vertex:Nf,shadowmap_vertex:Ff,shadowmask_pars_fragment:Of,skinbase_vertex:Bf,skinning_pars_vertex:zf,skinning_vertex:kf,skinnormal_vertex:Vf,specularmap_fragment:Hf,specularmap_pars_fragment:Gf,tonemapping_fragment:Wf,tonemapping_pars_fragment:Xf,transmission_fragment:Yf,transmission_pars_fragment:Zf,uv_pars_fragment:qf,uv_pars_vertex:Jf,uv_vertex:Kf,worldpos_vertex:Qf,background_vert:jf,background_frag:$f,backgroundCube_vert:td,backgroundCube_frag:ed,cube_vert:nd,cube_frag:id,depth_vert:sd,depth_frag:rd,distanceRGBA_vert:ad,distanceRGBA_frag:od,equirect_vert:ld,equirect_frag:cd,linedashed_vert:hd,linedashed_frag:ud,meshbasic_vert:fd,meshbasic_frag:dd,meshlambert_vert:pd,meshlambert_frag:md,meshmatcap_vert:gd,meshmatcap_frag:_d,meshnormal_vert:xd,meshnormal_frag:vd,meshphong_vert:yd,meshphong_frag:Md,meshphysical_vert:Sd,meshphysical_frag:bd,meshtoon_vert:wd,meshtoon_frag:Ed,points_vert:Ad,points_frag:Td,shadow_vert:Cd,shadow_frag:Rd,sprite_vert:Id,sprite_frag:Pd},ht={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},je={basic:{uniforms:Me([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:Me([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:Me([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:Me([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:Me([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:Me([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:Me([ht.points,ht.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:Me([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:Me([ht.common,ht.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:Me([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:Me([ht.sprite,ht.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:Me([ht.common,ht.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:Me([ht.lights,ht.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};je.physical={uniforms:Me([je.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};var Ls={r:0,b:0,g:0},Fn=new mn,Dd=new oe;function Ld(i,t,e,n,s,r,o){let a=new Zt(0),h=r===!0?0:1,l,c,p=null,f=0,d=null;function g(E){let w=E.isScene===!0?E.background:null;return w&&w.isTexture&&(w=(E.backgroundBlurriness>0?e:t).get(w)),w}function x(E){let w=!1,S=g(E);S===null?u(a,h):S&&S.isColor&&(u(S,1),w=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,w){let S=g(w);S&&(S.isCubeTexture||S.mapping===ir)?(c===void 0&&(c=new Te(new $i(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:Ci(je.backgroundCube.uniforms),vertexShader:je.backgroundCube.vertexShader,fragmentShader:je.backgroundCube.fragmentShader,side:Ce,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Fn.copy(w.backgroundRotation),Fn.x*=-1,Fn.y*=-1,Fn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Fn.y*=-1,Fn.z*=-1),c.material.uniforms.envMap.value=S,c.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Dd.makeRotationFromEuler(Fn)),c.material.toneMapped=Ht.getTransfer(S.colorSpace)!==Qt,(p!==S||f!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,p=S,f=S.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Te(new $s(2,2),new Ue({name:"BackgroundMaterial",uniforms:Ci(je.background.uniforms),vertexShader:je.background.vertexShader,fragmentShader:je.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ht.getTransfer(S.colorSpace)!==Qt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(p!==S||f!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,p=S,f=S.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function u(E,w){E.getRGB(Ls,tc(i)),n.buffers.color.setClear(Ls.r,Ls.g,Ls.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),h=w,u(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(E){h=E,u(a,h)},render:x,addToRenderList:m}}function Ud(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,A,z,G,Z){let et=!1,k=p(G,z,A);r!==k&&(r=k,l(r.object)),et=d(v,G,z,Z),et&&g(v,G,z,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,S(v,A,z,G),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function h(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function c(v){return i.deleteVertexArray(v)}function p(v,A,z){let G=z.wireframe===!0,Z=n[v.id];Z===void 0&&(Z={},n[v.id]=Z);let et=Z[A.id];et===void 0&&(et={},Z[A.id]=et);let k=et[G];return k===void 0&&(k=f(h()),et[G]=k),k}function f(v){let A=[],z=[],G=[];for(let Z=0;Z<e;Z++)A[Z]=0,z[Z]=0,G[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:z,attributeDivisors:G,object:v,attributes:{},index:null}}function d(v,A,z,G){let Z=r.attributes,et=A.attributes,k=0,K=z.getAttributes();for(let W in K)if(K[W].location>=0){let dt=Z[W],vt=et[W];if(vt===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(vt=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(vt=v.instanceColor)),dt===void 0||dt.attribute!==vt||vt&&dt.data!==vt.data)return!0;k++}return r.attributesNum!==k||r.index!==G}function g(v,A,z,G){let Z={},et=A.attributes,k=0,K=z.getAttributes();for(let W in K)if(K[W].location>=0){let dt=et[W];dt===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(dt=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(dt=v.instanceColor));let vt={};vt.attribute=dt,dt&&dt.data&&(vt.data=dt.data),Z[W]=vt,k++}r.attributes=Z,r.attributesNum=k,r.index=G}function x(){let v=r.newAttributes;for(let A=0,z=v.length;A<z;A++)v[A]=0}function m(v){u(v,0)}function u(v,A){let z=r.newAttributes,G=r.enabledAttributes,Z=r.attributeDivisors;z[v]=1,G[v]===0&&(i.enableVertexAttribArray(v),G[v]=1),Z[v]!==A&&(i.vertexAttribDivisor(v,A),Z[v]=A)}function E(){let v=r.newAttributes,A=r.enabledAttributes;for(let z=0,G=A.length;z<G;z++)A[z]!==v[z]&&(i.disableVertexAttribArray(z),A[z]=0)}function w(v,A,z,G,Z,et,k){k===!0?i.vertexAttribIPointer(v,A,z,Z,et):i.vertexAttribPointer(v,A,z,G,Z,et)}function S(v,A,z,G){x();let Z=G.attributes,et=z.getAttributes(),k=A.defaultAttributeValues;for(let K in et){let W=et[K];if(W.location>=0){let ot=Z[K];if(ot===void 0&&(K==="instanceMatrix"&&v.instanceMatrix&&(ot=v.instanceMatrix),K==="instanceColor"&&v.instanceColor&&(ot=v.instanceColor)),ot!==void 0){let dt=ot.normalized,vt=ot.itemSize,Pt=t.get(ot);if(Pt===void 0)continue;let Yt=Pt.buffer,X=Pt.type,tt=Pt.bytesPerElement,pt=X===i.INT||X===i.UNSIGNED_INT||ot.gpuType===io;if(ot.isInterleavedBufferAttribute){let at=ot.data,wt=at.stride,Ct=ot.offset;if(at.isInstancedInterleavedBuffer){for(let It=0;It<W.locationSize;It++)u(W.location+It,at.meshPerAttribute);v.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let It=0;It<W.locationSize;It++)m(W.location+It);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let It=0;It<W.locationSize;It++)w(W.location+It,vt/W.locationSize,X,dt,wt*tt,(Ct+vt/W.locationSize*It)*tt,pt)}else{if(ot.isInstancedBufferAttribute){for(let at=0;at<W.locationSize;at++)u(W.location+at,ot.meshPerAttribute);v.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let at=0;at<W.locationSize;at++)m(W.location+at);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let at=0;at<W.locationSize;at++)w(W.location+at,vt/W.locationSize,X,dt,vt*tt,vt/W.locationSize*at*tt,pt)}}else if(k!==void 0){let dt=k[K];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(W.location,dt);break;case 3:i.vertexAttrib3fv(W.location,dt);break;case 4:i.vertexAttrib4fv(W.location,dt);break;default:i.vertexAttrib1fv(W.location,dt)}}}}E()}function I(){P();for(let v in n){let A=n[v];for(let z in A){let G=A[z];for(let Z in G)c(G[Z].object),delete G[Z];delete A[z]}delete n[v]}}function R(v){if(n[v.id]===void 0)return;let A=n[v.id];for(let z in A){let G=A[z];for(let Z in G)c(G[Z].object),delete G[Z];delete A[z]}delete n[v.id]}function C(v){for(let A in n){let z=n[A];if(z[v.id]===void 0)continue;let G=z[v.id];for(let Z in G)c(G[Z].object),delete G[Z];delete z[v.id]}}function P(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:I,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:E}}function Nd(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,p){p!==0&&(i.drawArraysInstanced(n,l,c,p),e.update(c,n,p))}function a(l,c,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,p);let d=0;for(let g=0;g<p;g++)d+=c[g];e.update(d,n,1)}function h(l,c,p,f){if(p===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],c[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,c,0,f,0,p);let g=0;for(let x=0;x<p;x++)g+=c[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function Fd(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Ze&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let P=C===as&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==dn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==cn&&!P)}function h(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",c=h(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let p=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:E,maxVaryings:w,maxFragmentUniforms:S,vertexTextures:I,maxSamples:R}}function Od(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ze,a=new Nt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let d=p.length!==0||f||n!==0||s;return s=f,n=p.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=c(p,f,0)},this.setState=function(p,f,d){let g=p.clippingPlanes,x=p.clipIntersection,m=p.clipShadows,u=i.get(p);if(!s||g===null||g.length===0||r&&!m)r?c(null):l();else{let E=r?0:n,w=E*4,S=u.clippingState||null;h.value=S,S=c(g,f,w,d);for(let I=0;I!==w;++I)S[I]=e[I];u.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function l(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(p,f,d,g){let x=p!==null?p.length:0,m=null;if(x!==0){if(m=h.value,g!==!0||m===null){let u=d+x*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<u)&&(m=new Float32Array(u));for(let w=0,S=d;w!==x;++w,S+=4)o.copy(p[w]).applyMatrix4(E,a),o.normal.toArray(m,S),m[S+3]=o.constant}h.value=m,h.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Bd(i){let t=new WeakMap;function e(o,a){return a===Qr?o.mapping=Si:a===jr&&(o.mapping=bi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qr||a===jr)if(t.has(o)){let h=t.get(o).texture;return e(h,o.mapping)}else{let h=o.image;if(h&&h.height>0){let l=new Pa(h.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let h=t.get(a);h!==void 0&&(t.delete(a),h.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Da=class extends Ks{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=c*this.view.offsetY,h=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mi=4,cl=[.125,.215,.35,.446,.526,.582],Vn=20,Fr=new Da,hl=new Zt,Or=null,Br=0,zr=0,kr=!1,Bn=(1+Math.sqrt(5))/2,di=1/Bn,ul=[new B(-Bn,di,0),new B(Bn,di,0),new B(-di,0,Bn),new B(di,0,Bn),new B(0,Bn,-di),new B(0,Bn,di),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],tr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Or=this._renderer.getRenderTarget(),Br=this._renderer.getActiveCubeFace(),zr=this._renderer.getActiveMipmapLevel(),kr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Or,Br,zr),this._renderer.xr.enabled=kr,t.scissorTest=!1,Us(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Si||t.mapping===bi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Or=this._renderer.getRenderTarget(),Br=this._renderer.getActiveCubeFace(),zr=this._renderer.getActiveMipmapLevel(),kr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:$e,minFilter:$e,generateMipmaps:!1,type:as,format:Ze,colorSpace:Ii,depthBuffer:!1},s=fl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zd(r)),this._blurMaterial=kd(r,t,e)}return s}_compileMaterial(t){let e=new Te(this._lodPlanes[0],t);this._renderer.compile(e,Fr)}_sceneToCubeUV(t,e,n,s){let a=new ve(90,1,e,n),h=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,p=c.autoClear,f=c.toneMapping;c.getClearColor(hl),c.toneMapping=Cn,c.autoClear=!1;let d=new Zn({name:"PMREM.Background",side:Ce,depthWrite:!1,depthTest:!1}),g=new Te(new $i,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(hl),x=!0);for(let u=0;u<6;u++){let E=u%3;E===0?(a.up.set(0,h[u],0),a.lookAt(l[u],0,0)):E===1?(a.up.set(0,0,h[u]),a.lookAt(0,l[u],0)):(a.up.set(0,h[u],0),a.lookAt(0,0,l[u]));let w=this._cubeSize;Us(s,E*w,u>2?w:0,w,w),c.setRenderTarget(s),x&&c.render(g,a),c.render(t,a)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=f,c.autoClear=p,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Si||t.mapping===bi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dl());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let h=this._cubeSize;Us(e,0,0,3*h,2*h),n.setRenderTarget(e),n.render(o,Fr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ul[(s-r-1)%ul.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let h=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,p=new Te(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Vn-1),x=r/g,m=isFinite(r)?1+Math.floor(c*x):Vn;m>Vn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vn}`);let u=[],E=0;for(let C=0;C<Vn;++C){let P=C/x,M=Math.exp(-P*P/2);u.push(M),C===0?E+=M:C<m&&(E+=2*M)}for(let C=0;C<u.length;C++)u[C]=u[C]/E;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-n;let S=this._sizeLods[s],I=3*S*(s>w-mi?s-w+mi:0),R=4*(this._cubeSize-S);Us(e,I,R,3*S,2*S),h.setRenderTarget(e),h.render(p,Fr)}};function zd(i){let t=[],e=[],n=[],s=i,r=i-mi+1+cl.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let h=1/a;o>i-mi?h=cl[o-i+mi-1]:o===0&&(h=0),n.push(h);let l=1/(a-2),c=-l,p=1+l,f=[c,c,p,c,p,p,c,c,p,p,c,p],d=6,g=6,x=3,m=2,u=1,E=new Float32Array(x*g*d),w=new Float32Array(m*g*d),S=new Float32Array(u*g*d);for(let R=0;R<d;R++){let C=R%3*2/3-1,P=R>2?0:-1,M=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];E.set(M,x*g*R),w.set(f,m*g*R);let v=[R,R,R,R,R,R];S.set(v,u*g*R)}let I=new Le;I.setAttribute("position",new he(E,x)),I.setAttribute("uv",new he(w,m)),I.setAttribute("faceIndex",new he(S,u)),t.push(I),s>mi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function fl(i,t,e){let n=new pn(i,t,e);return n.texture.mapping=ir,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Us(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function kd(i,t,e){let n=new Float32Array(Vn),s=new B(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:Vn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function dl(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function pl(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function ho(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Vd(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let h=a.mapping,l=h===Qr||h===jr,c=h===Si||h===bi;if(l||c){let p=t.get(a),f=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new tr(i)),p=l?e.fromEquirectangular(a,p):e.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),p.texture;if(p!==void 0)return p.texture;{let d=a.image;return l&&d&&d.height>0||c&&d&&s(d)?(e===null&&(e=new tr(i)),p=l?e.fromEquirectangular(a):e.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),a.addEventListener("dispose",r),p.texture):null}}}return a}function s(a){let h=0,l=6;for(let c=0;c<l;c++)a[c]!==void 0&&h++;return h===l}function r(a){let h=a.target;h.removeEventListener("dispose",r);let l=t.get(h);l!==void 0&&(t.delete(h),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Hd(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Gi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Gd(i,t,e,n){let s={},r=new WeakMap;function o(p){let f=p.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,u=x.length;m<u;m++)t.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(p,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function h(p){let f=p.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=p.morphAttributes;for(let g in d){let x=d[g];for(let m=0,u=x.length;m<u;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(p){let f=[],d=p.index,g=p.attributes.position,x=0;if(d!==null){let E=d.array;x=d.version;for(let w=0,S=E.length;w<S;w+=3){let I=E[w+0],R=E[w+1],C=E[w+2];f.push(I,R,R,C,C,I)}}else if(g!==void 0){let E=g.array;x=g.version;for(let w=0,S=E.length/3-1;w<S;w+=3){let I=w+0,R=w+1,C=w+2;f.push(I,R,R,C,C,I)}}else return;let m=new(jl(f)?Js:qs)(f,1);m.version=x;let u=r.get(p);u&&t.remove(u),r.set(p,m)}function c(p){let f=r.get(p);if(f){let d=p.index;d!==null&&f.version<d.version&&l(p)}else l(p);return r.get(p)}return{get:a,update:h,getWireframeAttribute:c}}function Wd(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function h(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function c(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let u=0;u<g;u++)m+=d[u];e.update(m,n,1)}function p(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)l(f[u]/o,d[u],x[u]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let u=0;for(let E=0;E<g;E++)u+=d[E]*x[E];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=p}function Xd(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yd(i,t,e){let n=new WeakMap,s=new ae;function r(o,a,h){let l=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=c!==void 0?c.length:0,f=n.get(a);if(f===void 0||f.count!==p){let M=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let S=a.attributes.position.count*w,I=1;S>t.maxTextureSize&&(I=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let R=new Float32Array(S*I*4*p),C=new Zs(R,S,I,p);C.type=cn,C.needsUpdate=!0;let P=w*4;for(let v=0;v<p;v++){let A=m[v],z=u[v],G=E[v],Z=S*I*4*v;for(let et=0;et<A.count;et++){let k=et*P;d===!0&&(s.fromBufferAttribute(A,et),R[Z+k+0]=s.x,R[Z+k+1]=s.y,R[Z+k+2]=s.z,R[Z+k+3]=0),g===!0&&(s.fromBufferAttribute(z,et),R[Z+k+4]=s.x,R[Z+k+5]=s.y,R[Z+k+6]=s.z,R[Z+k+7]=0),x===!0&&(s.fromBufferAttribute(G,et),R[Z+k+8]=s.x,R[Z+k+9]=s.y,R[Z+k+10]=s.z,R[Z+k+11]=G.itemSize===4?s.w:1)}}f={count:p,texture:C,size:new Kt(S,I)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",g),h.getUniforms().setValue(i,"morphTargetInfluences",l)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Zd(i,t,e,n){let s=new WeakMap;function r(h){let l=n.render.frame,c=h.geometry,p=t.get(h,c);if(s.get(p)!==l&&(t.update(p),s.set(p,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==l&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,l))),h.isSkinnedMesh){let f=h.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return p}function o(){s=new WeakMap}function a(h){let l=h.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var er=class extends De{constructor(t,e,n,s,r,o,a,h,l,c=xi){if(c!==xi&&c!==Ai)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===xi&&(n=Wn),n===void 0&&c===Ai&&(n=Ei),super(null,s,r,o,a,h,c,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:qe,this.minFilter=h!==void 0?h:qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},nc=new De,ml=new er(1,1),ic=new Zs,sc=new Ra,rc=new Qs,gl=[],_l=[],xl=new Float32Array(16),vl=new Float32Array(9),yl=new Float32Array(4);function Li(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gl[s];if(r===void 0&&(r=new Float32Array(s),gl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function de(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function rr(i,t){let e=_l[t];e===void 0&&(e=new Int32Array(t),_l[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Jd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;i.uniform2fv(this.addr,t),de(e,t)}}function Kd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fe(e,t))return;i.uniform3fv(this.addr,t),de(e,t)}}function Qd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;i.uniform4fv(this.addr,t),de(e,t)}}function jd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),de(e,t)}else{if(fe(e,n))return;yl.set(n),i.uniformMatrix2fv(this.addr,!1,yl),de(e,n)}}function $d(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),de(e,t)}else{if(fe(e,n))return;vl.set(n),i.uniformMatrix3fv(this.addr,!1,vl),de(e,n)}}function t1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),de(e,t)}else{if(fe(e,n))return;xl.set(n),i.uniformMatrix4fv(this.addr,!1,xl),de(e,n)}}function e1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function n1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;i.uniform2iv(this.addr,t),de(e,t)}}function i1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fe(e,t))return;i.uniform3iv(this.addr,t),de(e,t)}}function s1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;i.uniform4iv(this.addr,t),de(e,t)}}function r1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;i.uniform2uiv(this.addr,t),de(e,t)}}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fe(e,t))return;i.uniform3uiv(this.addr,t),de(e,t)}}function l1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;i.uniform4uiv(this.addr,t),de(e,t)}}function c1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ml.compareFunction=Ql,r=ml):r=nc,e.setTexture2D(t||r,s)}function h1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sc,s)}function u1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||rc,s)}function f1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ic,s)}function d1(i){switch(i){case 5126:return qd;case 35664:return Jd;case 35665:return Kd;case 35666:return Qd;case 35674:return jd;case 35675:return $d;case 35676:return t1;case 5124:case 35670:return e1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return s1;case 5125:return r1;case 36294:return a1;case 36295:return o1;case 36296:return l1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return f1}}function p1(i,t){i.uniform1fv(this.addr,t)}function m1(i,t){let e=Li(t,this.size,2);i.uniform2fv(this.addr,e)}function g1(i,t){let e=Li(t,this.size,3);i.uniform3fv(this.addr,e)}function _1(i,t){let e=Li(t,this.size,4);i.uniform4fv(this.addr,e)}function x1(i,t){let e=Li(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function v1(i,t){let e=Li(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function y1(i,t){let e=Li(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function M1(i,t){i.uniform1iv(this.addr,t)}function S1(i,t){i.uniform2iv(this.addr,t)}function b1(i,t){i.uniform3iv(this.addr,t)}function w1(i,t){i.uniform4iv(this.addr,t)}function E1(i,t){i.uniform1uiv(this.addr,t)}function A1(i,t){i.uniform2uiv(this.addr,t)}function T1(i,t){i.uniform3uiv(this.addr,t)}function C1(i,t){i.uniform4uiv(this.addr,t)}function R1(i,t,e){let n=this.cache,s=t.length,r=rr(e,s);fe(n,r)||(i.uniform1iv(this.addr,r),de(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||nc,r[o])}function I1(i,t,e){let n=this.cache,s=t.length,r=rr(e,s);fe(n,r)||(i.uniform1iv(this.addr,r),de(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||sc,r[o])}function P1(i,t,e){let n=this.cache,s=t.length,r=rr(e,s);fe(n,r)||(i.uniform1iv(this.addr,r),de(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||rc,r[o])}function D1(i,t,e){let n=this.cache,s=t.length,r=rr(e,s);fe(n,r)||(i.uniform1iv(this.addr,r),de(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ic,r[o])}function L1(i){switch(i){case 5126:return p1;case 35664:return m1;case 35665:return g1;case 35666:return _1;case 35674:return x1;case 35675:return v1;case 35676:return y1;case 5124:case 35670:return M1;case 35667:case 35671:return S1;case 35668:case 35672:return b1;case 35669:case 35673:return w1;case 5125:return E1;case 36294:return A1;case 36295:return T1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return D1}}var La=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=d1(e.type)}},Ua=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=L1(e.type)}},Na=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Vr=/(\w+)(\])?(\[|\.)?/g;function Ml(i,t){i.seq.push(t),i.map[t.id]=t}function U1(i,t,e){let n=i.name,s=n.length;for(Vr.lastIndex=0;;){let r=Vr.exec(n),o=Vr.lastIndex,a=r[1],h=r[2]==="]",l=r[3];if(h&&(a=a|0),l===void 0||l==="["&&o+2===s){Ml(e,l===void 0?new La(a,i,t):new Ua(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new Na(a),Ml(e,p)),e=p}}}var yi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);U1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Sl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var N1=37297,F1=0;function O1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var bl=new Nt;function B1(i){Ht._getMatrix(bl,Ht.workingColorSpace,i);let t=`mat3( ${bl.elements.map(e=>e.toFixed(4))} )`;switch(Ht.getTransfer(i)){case sr:return[t,"LinearTransferOETF"];case Qt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+O1(i.getShaderSource(t),o)}else return s}function z1(i,t){let e=B1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function k1(i,t){let e;switch(t){case qh:e="Linear";break;case Jh:e="Reinhard";break;case Kh:e="Cineon";break;case Qh:e="ACESFilmic";break;case $h:e="AgX";break;case tu:e="Neutral";break;case jh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ns=new B;function V1(){Ht.getLuminanceCoefficients(Ns);let i=Ns.x.toFixed(4),t=Ns.y.toFixed(4),e=Ns.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wi).join(`
`)}function G1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function W1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Wi(i){return i!==""}function El(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Al(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var X1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fa(i){return i.replace(X1,Z1)}var Y1=new Map;function Z1(i,t){let e=Ft[t];if(e===void 0){let n=Y1.get(t);if(n!==void 0)e=Ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fa(e)}var q1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tl(i){return i.replace(q1,J1)}function J1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cl(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function K1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Bl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Th?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ln&&(t="SHADOWMAP_TYPE_VSM"),t}function Q1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Si:case bi:t="ENVMAP_TYPE_CUBE";break;case ir:t="ENVMAP_TYPE_CUBE_UV";break}return t}function j1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===bi&&(t="ENVMAP_MODE_REFRACTION"),t}function $1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zl:t="ENVMAP_BLENDING_MULTIPLY";break;case Yh:t="ENVMAP_BLENDING_MIX";break;case Zh:t="ENVMAP_BLENDING_ADD";break}return t}function tp(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ep(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,h=K1(e),l=Q1(e),c=j1(e),p=$1(e),f=tp(e),d=H1(e),g=G1(r),x=s.createProgram(),m,u,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wi).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wi).join(`
`),u.length>0&&(u+=`
`)):(m=[Cl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wi).join(`
`),u=[Cl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+p:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Cn?"#define TONE_MAPPING":"",e.toneMapping!==Cn?Ft.tonemapping_pars_fragment:"",e.toneMapping!==Cn?k1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,z1("linearToOutputTexel",e.outputColorSpace),V1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wi).join(`
`)),o=Fa(o),o=El(o,e),o=Al(o,e),a=Fa(a),a=El(a,e),a=Al(a,e),o=Tl(o),a=Tl(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===Vo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let w=E+m+o,S=E+u+a,I=Sl(s,s.VERTEX_SHADER,w),R=Sl(s,s.FRAGMENT_SHADER,S);s.attachShader(x,I),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(A){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x).trim(),G=s.getShaderInfoLog(I).trim(),Z=s.getShaderInfoLog(R).trim(),et=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,R);else{let K=wl(s,I,"vertex"),W=wl(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+K+`
`+W)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(G===""||Z==="")&&(k=!1);k&&(A.diagnostics={runnable:et,programLog:z,vertexShader:{log:G,prefix:m},fragmentShader:{log:Z,prefix:u}})}s.deleteShader(I),s.deleteShader(R),P=new yi(s,x),M=W1(s,x)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,N1)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=F1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=R,this}var np=0,Oa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ba(t),e.set(t,n)),n}},Ba=class{constructor(t){this.id=np++,this.code=t,this.usedTimes=0}};function ip(i,t,e,n,s,r,o){let a=new ji,h=new Oa,l=new Set,c=[],p=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,v,A,z,G){let Z=z.fog,et=G.geometry,k=M.isMeshStandardMaterial?z.environment:null,K=(M.isMeshStandardMaterial?e:t).get(M.envMap||k),W=K&&K.mapping===ir?K.image.height:null,ot=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let dt=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,vt=dt!==void 0?dt.length:0,Pt=0;et.morphAttributes.position!==void 0&&(Pt=1),et.morphAttributes.normal!==void 0&&(Pt=2),et.morphAttributes.color!==void 0&&(Pt=3);let Yt,X,tt,pt;if(ot){let Vt=je[ot];Yt=Vt.vertexShader,X=Vt.fragmentShader}else Yt=M.vertexShader,X=M.fragmentShader,h.update(M),tt=h.getVertexShaderID(M),pt=h.getFragmentShaderID(M);let at=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Ct=G.isInstancedMesh===!0,It=G.isBatchedMesh===!0,jt=!!M.map,Ot=!!M.matcap,ee=!!K,D=!!M.aoMap,me=!!M.lightMap,Bt=!!M.bumpMap,kt=!!M.normalMap,Tt=!!M.displacementMap,Gt=!!M.emissiveMap,At=!!M.metalnessMap,b=!!M.roughnessMap,_=M.anisotropy>0,F=M.clearcoat>0,J=M.dispersion>0,j=M.iridescence>0,q=M.sheen>0,xt=M.transmission>0,ct=_&&!!M.anisotropyMap,ft=F&&!!M.clearcoatMap,zt=F&&!!M.clearcoatNormalMap,st=F&&!!M.clearcoatRoughnessMap,ut=j&&!!M.iridescenceMap,Rt=j&&!!M.iridescenceThicknessMap,Dt=q&&!!M.sheenColorMap,_t=q&&!!M.sheenRoughnessMap,O=!!M.specularMap,Q=!!M.specularColorMap,lt=!!M.specularIntensityMap,T=xt&&!!M.transmissionMap,$=xt&&!!M.thicknessMap,U=!!M.gradientMap,Y=!!M.alphaMap,nt=M.alphaTest>0,it=!!M.alphaHash,gt=!!M.extensions,Wt=Cn;M.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Wt=i.toneMapping);let ue={shaderID:ot,shaderType:M.type,shaderName:M.name,vertexShader:Yt,fragmentShader:X,defines:M.defines,customVertexShaderID:tt,customFragmentShaderID:pt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:It,batchingColor:It&&G._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&G.instanceColor!==null,instancingMorph:Ct&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Ii,alphaToCoverage:!!M.alphaToCoverage,map:jt,matcap:Ot,envMap:ee,envMapMode:ee&&K.mapping,envMapCubeUVHeight:W,aoMap:D,lightMap:me,bumpMap:Bt,normalMap:kt,displacementMap:f&&Tt,emissiveMap:Gt,normalMapObjectSpace:kt&&M.normalMapType===ru,normalMapTangentSpace:kt&&M.normalMapType===su,metalnessMap:At,roughnessMap:b,anisotropy:_,anisotropyMap:ct,clearcoat:F,clearcoatMap:ft,clearcoatNormalMap:zt,clearcoatRoughnessMap:st,dispersion:J,iridescence:j,iridescenceMap:ut,iridescenceThicknessMap:Rt,sheen:q,sheenColorMap:Dt,sheenRoughnessMap:_t,specularMap:O,specularColorMap:Q,specularIntensityMap:lt,transmission:xt,transmissionMap:T,thicknessMap:$,gradientMap:U,opaque:M.transparent===!1&&M.blending===_i&&M.alphaToCoverage===!1,alphaMap:Y,alphaTest:nt,alphaHash:it,combine:M.combine,mapUv:jt&&x(M.map.channel),aoMapUv:D&&x(M.aoMap.channel),lightMapUv:me&&x(M.lightMap.channel),bumpMapUv:Bt&&x(M.bumpMap.channel),normalMapUv:kt&&x(M.normalMap.channel),displacementMapUv:Tt&&x(M.displacementMap.channel),emissiveMapUv:Gt&&x(M.emissiveMap.channel),metalnessMapUv:At&&x(M.metalnessMap.channel),roughnessMapUv:b&&x(M.roughnessMap.channel),anisotropyMapUv:ct&&x(M.anisotropyMap.channel),clearcoatMapUv:ft&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:zt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:_t&&x(M.sheenRoughnessMap.channel),specularMapUv:O&&x(M.specularMap.channel),specularColorMapUv:Q&&x(M.specularColorMap.channel),specularIntensityMapUv:lt&&x(M.specularIntensityMap.channel),transmissionMapUv:T&&x(M.transmissionMap.channel),thicknessMapUv:$&&x(M.thicknessMap.channel),alphaMapUv:Y&&x(M.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(kt||_),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!et.attributes.uv&&(jt||Y),fog:!!Z,useFog:M.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:wt,skinning:G.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Pt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Wt,decodeVideoTexture:jt&&M.map.isVideoTexture===!0&&Ht.getTransfer(M.map.colorSpace)===Qt,decodeVideoTextureEmissive:Gt&&M.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(M.emissiveMap.colorSpace)===Qt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ke,flipSided:M.side===Ce,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:gt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&M.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function u(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let A in M.defines)v.push(A),v.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(E(v,M),w(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function E(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function w(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function S(M){let v=g[M.type],A;if(v){let z=je[v];A=Yu.clone(z.uniforms)}else A=M.uniforms;return A}function I(M,v){let A;for(let z=0,G=c.length;z<G;z++){let Z=c[z];if(Z.cacheKey===v){A=Z,++A.usedTimes;break}}return A===void 0&&(A=new ep(i,v,M,r),c.push(A)),A}function R(M){if(--M.usedTimes===0){let v=c.indexOf(M);c[v]=c[c.length-1],c.pop(),M.destroy()}}function C(M){h.remove(M)}function P(){h.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:S,acquireProgram:I,releaseProgram:R,releaseShaderCache:C,programs:c,dispose:P}}function sp(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function rp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Rl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Il(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p,f,d,g,x,m){let u=i[t];return u===void 0?(u={id:p.id,object:p,geometry:f,material:d,groupOrder:g,renderOrder:p.renderOrder,z:x,group:m},i[t]=u):(u.id=p.id,u.object=p,u.geometry=f,u.material=d,u.groupOrder=g,u.renderOrder=p.renderOrder,u.z=x,u.group=m),t++,u}function a(p,f,d,g,x,m){let u=o(p,f,d,g,x,m);d.transmission>0?n.push(u):d.transparent===!0?s.push(u):e.push(u)}function h(p,f,d,g,x,m){let u=o(p,f,d,g,x,m);d.transmission>0?n.unshift(u):d.transparent===!0?s.unshift(u):e.unshift(u)}function l(p,f){e.length>1&&e.sort(p||rp),n.length>1&&n.sort(f||Rl),s.length>1&&s.sort(f||Rl)}function c(){for(let p=t,f=i.length;p<f;p++){let d=i[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:c,sort:l}}function ap(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Il,i.set(n,[o])):s>=r.length?(o=new Il,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function op(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Zt};break;case"SpotLight":e={position:new B,direction:new B,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function lp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var cp=0;function hp(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function up(i){let t=new op,e=lp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let s=new B,r=new oe,o=new oe;function a(l){let c=0,p=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,x=0,m=0,u=0,E=0,w=0,S=0,I=0,R=0,C=0;l.sort(hp);for(let M=0,v=l.length;M<v;M++){let A=l[M],z=A.color,G=A.intensity,Z=A.distance,et=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)c+=z.r*G,p+=z.g*G,f+=z.b*G;else if(A.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(A.sh.coefficients[k],G);C++}else if(A.isDirectionalLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let K=A.shadow,W=e.get(A);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=et,n.directionalShadowMatrix[d]=A.shadow.matrix,E++}n.directional[d]=k,d++}else if(A.isSpotLight){let k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(z).multiplyScalar(G),k.distance=Z,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[x]=k;let K=A.shadow;if(A.map&&(n.spotLightMap[I]=A.map,I++,K.updateMatrices(A),A.castShadow&&R++),n.spotLightMatrix[x]=K.matrix,A.castShadow){let W=e.get(A);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=et,S++}x++}else if(A.isRectAreaLight){let k=t.get(A);k.color.copy(z).multiplyScalar(G),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=k,m++}else if(A.isPointLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let K=A.shadow,W=e.get(A);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,W.shadowCameraNear=K.camera.near,W.shadowCameraFar=K.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=et,n.pointShadowMatrix[g]=A.shadow.matrix,w++}n.point[g]=k,g++}else if(A.isHemisphereLight){let k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(G),k.groundColor.copy(A.groundColor).multiplyScalar(G),n.hemi[u]=k,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=p,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==u||P.numDirectionalShadows!==E||P.numPointShadows!==w||P.numSpotShadows!==S||P.numSpotMaps!==I||P.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=S+I-R,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,P.directionalLength=d,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=u,P.numDirectionalShadows=E,P.numPointShadows=w,P.numSpotShadows=S,P.numSpotMaps=I,P.numLightProbes=C,n.version=cp++)}function h(l,c){let p=0,f=0,d=0,g=0,x=0,m=c.matrixWorldInverse;for(let u=0,E=l.length;u<E;u++){let w=l[u];if(w.isDirectionalLight){let S=n.directional[p];S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(w.isSpotLight){let S=n.spot[d];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(w.isRectAreaLight){let S=n.rectArea[g];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(w.width*.5,0,0),S.halfHeight.set(0,w.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let S=n.hemi[x];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:a,setupView:h,state:n}}function Pl(i){let t=new up(i),e=[],n=[];function s(c){l.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function o(c){n.push(c)}function a(){t.setup(e)}function h(c){t.setupView(e,c)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function fp(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Pl(i),t.set(s,[a])):r>=o.length?(a=new Pl(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var za=class extends Yn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ka=class extends Yn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},dp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pp=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function mp(i,t,e){let n=new js,s=new Kt,r=new Kt,o=new ae,a=new za({depthPacking:iu}),h=new ka,l={},c=e.maxTextureSize,p={[Rn]:Ce,[Ce]:Rn,[ke]:ke},f=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:dp,fragmentShader:pp}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Le;g.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Te(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bl;let u=this.type;this.render=function(R,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Tn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let G=u!==ln&&this.type===ln,Z=u===ln&&this.type!==ln;for(let et=0,k=R.length;et<k;et++){let K=R[et],W=K.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ot=W.getFrameExtents();if(s.multiply(ot),r.copy(W.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/ot.x),s.x=r.x*ot.x,W.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/ot.y),s.y=r.y*ot.y,W.mapSize.y=r.y)),W.map===null||G===!0||Z===!0){let vt=this.type!==ln?{minFilter:qe,magFilter:qe}:{};W.map!==null&&W.map.dispose(),W.map=new pn(s.x,s.y,vt),W.map.texture.name=K.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let dt=W.getViewportCount();for(let vt=0;vt<dt;vt++){let Pt=W.getViewport(vt);o.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),z.viewport(o),W.updateMatrices(K,vt),n=W.getFrustum(),S(C,P,W.camera,K,this.type)}W.isPointLightShadow!==!0&&this.type===ln&&E(W,P),W.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(M,v,A)};function E(R,C){let P=t.update(x);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new pn(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,P,f,x,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,P,d,x,null)}function w(R,C,P,M){let v=null,A=P.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(A!==void 0)v=A;else if(v=P.isPointLight===!0?h:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let z=v.uuid,G=C.uuid,Z=l[z];Z===void 0&&(Z={},l[z]=Z);let et=Z[G];et===void 0&&(et=v.clone(),Z[G]=et,C.addEventListener("dispose",I)),v=et}if(v.visible=C.visible,v.wireframe=C.wireframe,M===ln?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:p[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let z=i.properties.get(v);z.light=P}return v}function S(R,C,P,M,v){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&v===ln)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,R.matrixWorld);let G=t.update(R),Z=R.material;if(Array.isArray(Z)){let et=G.groups;for(let k=0,K=et.length;k<K;k++){let W=et[k],ot=Z[W.materialIndex];if(ot&&ot.visible){let dt=w(R,ot,M,v);R.onBeforeShadow(i,R,C,P,G,dt,W),i.renderBufferDirect(P,null,G,dt,R,W),R.onAfterShadow(i,R,C,P,G,dt,W)}}}else if(Z.visible){let et=w(R,Z,M,v);R.onBeforeShadow(i,R,C,P,G,et,null),i.renderBufferDirect(P,null,G,et,R,null),R.onAfterShadow(i,R,C,P,G,et,null)}}let z=R.children;for(let G=0,Z=z.length;G<Z;G++)S(z[G],C,P,M,v)}function I(R){R.target.removeEventListener("dispose",I);for(let P in l){let M=l[P],v=R.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var gp={[Wr]:Xr,[Yr]:Jr,[Zr]:Kr,[Mi]:qr,[Xr]:Wr,[Jr]:Yr,[Kr]:Zr,[qr]:Mi};function _p(i,t){function e(){let T=!1,$=new ae,U=null,Y=new ae(0,0,0,0);return{setMask:function(nt){U!==nt&&!T&&(i.colorMask(nt,nt,nt,nt),U=nt)},setLocked:function(nt){T=nt},setClear:function(nt,it,gt,Wt,ue){ue===!0&&(nt*=Wt,it*=Wt,gt*=Wt),$.set(nt,it,gt,Wt),Y.equals($)===!1&&(i.clearColor(nt,it,gt,Wt),Y.copy($))},reset:function(){T=!1,U=null,Y.set(-1,0,0,0)}}}function n(){let T=!1,$=!1,U=null,Y=null,nt=null;return{setReversed:function(it){if($!==it){let gt=t.get("EXT_clip_control");$?gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.ZERO_TO_ONE_EXT):gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.NEGATIVE_ONE_TO_ONE_EXT);let Wt=nt;nt=null,this.setClear(Wt)}$=it},getReversed:function(){return $},setTest:function(it){it?at(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(it){U!==it&&!T&&(i.depthMask(it),U=it)},setFunc:function(it){if($&&(it=gp[it]),Y!==it){switch(it){case Wr:i.depthFunc(i.NEVER);break;case Xr:i.depthFunc(i.ALWAYS);break;case Yr:i.depthFunc(i.LESS);break;case Mi:i.depthFunc(i.LEQUAL);break;case Zr:i.depthFunc(i.EQUAL);break;case qr:i.depthFunc(i.GEQUAL);break;case Jr:i.depthFunc(i.GREATER);break;case Kr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Y=it}},setLocked:function(it){T=it},setClear:function(it){nt!==it&&($&&(it=1-it),i.clearDepth(it),nt=it)},reset:function(){T=!1,U=null,Y=null,nt=null,$=!1}}}function s(){let T=!1,$=null,U=null,Y=null,nt=null,it=null,gt=null,Wt=null,ue=null;return{setTest:function(Vt){T||(Vt?at(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(Vt){$!==Vt&&!T&&(i.stencilMask(Vt),$=Vt)},setFunc:function(Vt,ge,$t){(U!==Vt||Y!==ge||nt!==$t)&&(i.stencilFunc(Vt,ge,$t),U=Vt,Y=ge,nt=$t)},setOp:function(Vt,ge,$t){(it!==Vt||gt!==ge||Wt!==$t)&&(i.stencilOp(Vt,ge,$t),it=Vt,gt=ge,Wt=$t)},setLocked:function(Vt){T=Vt},setClear:function(Vt){ue!==Vt&&(i.clearStencil(Vt),ue=Vt)},reset:function(){T=!1,$=null,U=null,Y=null,nt=null,it=null,gt=null,Wt=null,ue=null}}}let r=new e,o=new n,a=new s,h=new WeakMap,l=new WeakMap,c={},p={},f=new WeakMap,d=[],g=null,x=!1,m=null,u=null,E=null,w=null,S=null,I=null,R=null,C=new Zt(0,0,0),P=0,M=!1,v=null,A=null,z=null,G=null,Z=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=K>=2);let ot=null,dt={},vt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),Yt=new ae().fromArray(vt),X=new ae().fromArray(Pt);function tt(T,$,U,Y){let nt=new Uint8Array(4),it=i.createTexture();i.bindTexture(T,it),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let gt=0;gt<U;gt++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,Y,0,i.RGBA,i.UNSIGNED_BYTE,nt):i.texImage2D($+gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,nt);return it}let pt={};pt[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),pt[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pt[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(i.DEPTH_TEST),o.setFunc(Mi),Bt(!1),kt(Do),at(i.CULL_FACE),D(Tn);function at(T){c[T]!==!0&&(i.enable(T),c[T]=!0)}function wt(T){c[T]!==!1&&(i.disable(T),c[T]=!1)}function Ct(T,$){return p[T]!==$?(i.bindFramebuffer(T,$),p[T]=$,T===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=$),T===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=$),!0):!1}function It(T,$){let U=d,Y=!1;if(T){U=f.get($),U===void 0&&(U=[],f.set($,U));let nt=T.textures;if(U.length!==nt.length||U[0]!==i.COLOR_ATTACHMENT0){for(let it=0,gt=nt.length;it<gt;it++)U[it]=i.COLOR_ATTACHMENT0+it;U.length=nt.length,Y=!0}}else U[0]!==i.BACK&&(U[0]=i.BACK,Y=!0);Y&&i.drawBuffers(U)}function jt(T){return g!==T?(i.useProgram(T),g=T,!0):!1}let Ot={[zn]:i.FUNC_ADD,[Rh]:i.FUNC_SUBTRACT,[Ih]:i.FUNC_REVERSE_SUBTRACT};Ot[Ph]=i.MIN,Ot[Dh]=i.MAX;let ee={[Lh]:i.ZERO,[Uh]:i.ONE,[Nh]:i.SRC_COLOR,[Hr]:i.SRC_ALPHA,[Vh]:i.SRC_ALPHA_SATURATE,[zh]:i.DST_COLOR,[Oh]:i.DST_ALPHA,[Fh]:i.ONE_MINUS_SRC_COLOR,[Gr]:i.ONE_MINUS_SRC_ALPHA,[kh]:i.ONE_MINUS_DST_COLOR,[Bh]:i.ONE_MINUS_DST_ALPHA,[Hh]:i.CONSTANT_COLOR,[Gh]:i.ONE_MINUS_CONSTANT_COLOR,[Wh]:i.CONSTANT_ALPHA,[Xh]:i.ONE_MINUS_CONSTANT_ALPHA};function D(T,$,U,Y,nt,it,gt,Wt,ue,Vt){if(T===Tn){x===!0&&(wt(i.BLEND),x=!1);return}if(x===!1&&(at(i.BLEND),x=!0),T!==Ch){if(T!==m||Vt!==M){if((u!==zn||S!==zn)&&(i.blendEquation(i.FUNC_ADD),u=zn,S=zn),Vt)switch(T){case _i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lo:i.blendFunc(i.ONE,i.ONE);break;case Uo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case No:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}else switch(T){case _i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Uo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case No:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}E=null,w=null,I=null,R=null,C.set(0,0,0),P=0,m=T,M=Vt}return}nt=nt||$,it=it||U,gt=gt||Y,($!==u||nt!==S)&&(i.blendEquationSeparate(Ot[$],Ot[nt]),u=$,S=nt),(U!==E||Y!==w||it!==I||gt!==R)&&(i.blendFuncSeparate(ee[U],ee[Y],ee[it],ee[gt]),E=U,w=Y,I=it,R=gt),(Wt.equals(C)===!1||ue!==P)&&(i.blendColor(Wt.r,Wt.g,Wt.b,ue),C.copy(Wt),P=ue),m=T,M=!1}function me(T,$){T.side===ke?wt(i.CULL_FACE):at(i.CULL_FACE);let U=T.side===Ce;$&&(U=!U),Bt(U),T.blending===_i&&T.transparent===!1?D(Tn):D(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),o.setFunc(T.depthFunc),o.setTest(T.depthTest),o.setMask(T.depthWrite),r.setMask(T.colorWrite);let Y=T.stencilWrite;a.setTest(Y),Y&&(a.setMask(T.stencilWriteMask),a.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),a.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),Gt(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(T){v!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),v=T)}function kt(T){T!==Eh?(at(i.CULL_FACE),T!==A&&(T===Do?i.cullFace(i.BACK):T===Ah?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),A=T}function Tt(T){T!==z&&(k&&i.lineWidth(T),z=T)}function Gt(T,$,U){T?(at(i.POLYGON_OFFSET_FILL),(G!==$||Z!==U)&&(i.polygonOffset($,U),G=$,Z=U)):wt(i.POLYGON_OFFSET_FILL)}function At(T){T?at(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function b(T){T===void 0&&(T=i.TEXTURE0+et-1),ot!==T&&(i.activeTexture(T),ot=T)}function _(T,$,U){U===void 0&&(ot===null?U=i.TEXTURE0+et-1:U=ot);let Y=dt[U];Y===void 0&&(Y={type:void 0,texture:void 0},dt[U]=Y),(Y.type!==T||Y.texture!==$)&&(ot!==U&&(i.activeTexture(U),ot=U),i.bindTexture(T,$||pt[T]),Y.type=T,Y.texture=$)}function F(){let T=dt[ot];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function xt(){try{i.texSubImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ct(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ft(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function zt(){try{i.texStorage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ut(){try{i.texImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Rt(){try{i.texImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Dt(T){Yt.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),Yt.copy(T))}function _t(T){X.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),X.copy(T))}function O(T,$){let U=l.get($);U===void 0&&(U=new WeakMap,l.set($,U));let Y=U.get(T);Y===void 0&&(Y=i.getUniformBlockIndex($,T.name),U.set(T,Y))}function Q(T,$){let Y=l.get($).get(T);h.get($)!==Y&&(i.uniformBlockBinding($,Y,T.__bindingPointIndex),h.set($,Y))}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},ot=null,dt={},p={},f=new WeakMap,d=[],g=null,x=!1,m=null,u=null,E=null,w=null,S=null,I=null,R=null,C=new Zt(0,0,0),P=0,M=!1,v=null,A=null,z=null,G=null,Z=null,Yt.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:wt,bindFramebuffer:Ct,drawBuffers:It,useProgram:jt,setBlending:D,setMaterial:me,setFlipSided:Bt,setCullFace:kt,setLineWidth:Tt,setPolygonOffset:Gt,setScissorTest:At,activeTexture:b,bindTexture:_,unbindTexture:F,compressedTexImage2D:J,compressedTexImage3D:j,texImage2D:ut,texImage3D:Rt,updateUBOMapping:O,uniformBlockBinding:Q,texStorage2D:zt,texStorage3D:st,texSubImage2D:q,texSubImage3D:xt,compressedTexSubImage2D:ct,compressedTexSubImage3D:ft,scissor:Dt,viewport:_t,reset:lt}}function Dl(i,t,e,n){let s=xp(n);switch(e){case Wl:return i*t;case Yl:return i*t;case Zl:return i*t*2;case ql:return i*t/s.components*s.byteLength;case ao:return i*t/s.components*s.byteLength;case Jl:return i*t*2/s.components*s.byteLength;case oo:return i*t*2/s.components*s.byteLength;case Xl:return i*t*3/s.components*s.byteLength;case Ze:return i*t*4/s.components*s.byteLength;case lo:return i*t*4/s.components*s.byteLength;case zs:case ks:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vs:case Hs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ea:case ia:return Math.max(i,16)*Math.max(t,8)/4;case ta:case na:return Math.max(i,8)*Math.max(t,8)/2;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case la:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ca:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ha:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ua:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case da:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case pa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ma:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ga:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _a:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case va:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gs:case Ma:case Sa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Kl:case ba:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wa:case Ea:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xp(i){switch(i){case dn:case Vl:return{byteLength:1,components:1};case qi:case Hl:case as:return{byteLength:2,components:1};case so:case ro:return{byteLength:2,components:4};case Wn:case io:case cn:return{byteLength:4,components:1};case Gl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function vp(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Kt,c=new WeakMap,p,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,_){return d?new OffscreenCanvas(b,_):Ki("canvas")}function x(b,_,F){let J=1,j=At(b);if((j.width>F||j.height>F)&&(J=F/Math.max(j.width,j.height)),J<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let q=Math.floor(J*j.width),xt=Math.floor(J*j.height);p===void 0&&(p=g(q,xt));let ct=_?g(q,xt):p;return ct.width=q,ct.height=xt,ct.getContext("2d").drawImage(b,0,0,q,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+q+"x"+xt+")."),ct}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),b;return b}function m(b){return b.generateMipmaps}function u(b){i.generateMipmap(b)}function E(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(b,_,F,J,j=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let q=_;if(_===i.RED&&(F===i.FLOAT&&(q=i.R32F),F===i.HALF_FLOAT&&(q=i.R16F),F===i.UNSIGNED_BYTE&&(q=i.R8)),_===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.R8UI),F===i.UNSIGNED_SHORT&&(q=i.R16UI),F===i.UNSIGNED_INT&&(q=i.R32UI),F===i.BYTE&&(q=i.R8I),F===i.SHORT&&(q=i.R16I),F===i.INT&&(q=i.R32I)),_===i.RG&&(F===i.FLOAT&&(q=i.RG32F),F===i.HALF_FLOAT&&(q=i.RG16F),F===i.UNSIGNED_BYTE&&(q=i.RG8)),_===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RG8UI),F===i.UNSIGNED_SHORT&&(q=i.RG16UI),F===i.UNSIGNED_INT&&(q=i.RG32UI),F===i.BYTE&&(q=i.RG8I),F===i.SHORT&&(q=i.RG16I),F===i.INT&&(q=i.RG32I)),_===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(q=i.RGB16UI),F===i.UNSIGNED_INT&&(q=i.RGB32UI),F===i.BYTE&&(q=i.RGB8I),F===i.SHORT&&(q=i.RGB16I),F===i.INT&&(q=i.RGB32I)),_===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),F===i.UNSIGNED_INT&&(q=i.RGBA32UI),F===i.BYTE&&(q=i.RGBA8I),F===i.SHORT&&(q=i.RGBA16I),F===i.INT&&(q=i.RGBA32I)),_===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),_===i.RGBA){let xt=j?sr:Ht.getTransfer(J);F===i.FLOAT&&(q=i.RGBA32F),F===i.HALF_FLOAT&&(q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(q=xt===Qt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function S(b,_){let F;return b?_===null||_===Wn||_===Ei?F=i.DEPTH24_STENCIL8:_===cn?F=i.DEPTH32F_STENCIL8:_===qi&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Wn||_===Ei?F=i.DEPTH_COMPONENT24:_===cn?F=i.DEPTH_COMPONENT32F:_===qi&&(F=i.DEPTH_COMPONENT16),F}function I(b,_){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==qe&&b.minFilter!==$e?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function R(b){let _=b.target;_.removeEventListener("dispose",R),P(_),_.isVideoTexture&&c.delete(_)}function C(b){let _=b.target;_.removeEventListener("dispose",C),v(_)}function P(b){let _=n.get(b);if(_.__webglInit===void 0)return;let F=b.source,J=f.get(F);if(J){let j=J[_.__cacheKey];j.usedTimes--,j.usedTimes===0&&M(b),Object.keys(J).length===0&&f.delete(F)}n.remove(b)}function M(b){let _=n.get(b);i.deleteTexture(_.__webglTexture);let F=b.source,J=f.get(F);delete J[_.__cacheKey],o.memory.textures--}function v(b){let _=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let j=0;j<_.__webglFramebuffer[J].length;j++)i.deleteFramebuffer(_.__webglFramebuffer[J][j]);else i.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)i.deleteFramebuffer(_.__webglFramebuffer[J]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let F=b.textures;for(let J=0,j=F.length;J<j;J++){let q=n.get(F[J]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(F[J])}n.remove(b)}let A=0;function z(){A=0}function G(){let b=A;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),A+=1,b}function Z(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function et(b,_){let F=n.get(b);if(b.isVideoTexture&&Tt(b),b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){let J=b.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(F,b,_);return}}e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+_)}function k(b,_){let F=n.get(b);if(b.version>0&&F.__version!==b.version){X(F,b,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+_)}function K(b,_){let F=n.get(b);if(b.version>0&&F.__version!==b.version){X(F,b,_);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+_)}function W(b,_){let F=n.get(b);if(b.version>0&&F.__version!==b.version){tt(F,b,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+_)}let ot={[wi]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[$r]:i.MIRRORED_REPEAT},dt={[qe]:i.NEAREST,[eu]:i.NEAREST_MIPMAP_NEAREST,[ms]:i.NEAREST_MIPMAP_LINEAR,[$e]:i.LINEAR,[pr]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},vt={[au]:i.NEVER,[fu]:i.ALWAYS,[ou]:i.LESS,[Ql]:i.LEQUAL,[lu]:i.EQUAL,[uu]:i.GEQUAL,[cu]:i.GREATER,[hu]:i.NOTEQUAL};function Pt(b,_){if(_.type===cn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===$e||_.magFilter===pr||_.magFilter===ms||_.magFilter===Gn||_.minFilter===$e||_.minFilter===pr||_.minFilter===ms||_.minFilter===Gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,ot[_.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,ot[_.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,ot[_.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,dt[_.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,dt[_.minFilter]),_.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,vt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===qe||_.minFilter!==ms&&_.minFilter!==Gn||_.type===cn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Yt(b,_){let F=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",R));let J=_.source,j=f.get(J);j===void 0&&(j={},f.set(J,j));let q=Z(_);if(q!==b.__cacheKey){j[q]===void 0&&(j[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),j[q].usedTimes++;let xt=j[b.__cacheKey];xt!==void 0&&(j[b.__cacheKey].usedTimes--,xt.usedTimes===0&&M(_)),b.__cacheKey=q,b.__webglTexture=j[q].texture}return F}function X(b,_,F){let J=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(J=i.TEXTURE_3D);let j=Yt(b,_),q=_.source;e.bindTexture(J,b.__webglTexture,i.TEXTURE0+F);let xt=n.get(q);if(q.version!==xt.__version||j===!0){e.activeTexture(i.TEXTURE0+F);let ct=Ht.getPrimaries(Ht.workingColorSpace),ft=_.colorSpace===An?null:Ht.getPrimaries(_.colorSpace),zt=_.colorSpace===An||ct===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let st=x(_.image,!1,s.maxTextureSize);st=Gt(_,st);let ut=r.convert(_.format,_.colorSpace),Rt=r.convert(_.type),Dt=w(_.internalFormat,ut,Rt,_.colorSpace,_.isVideoTexture);Pt(J,_);let _t,O=_.mipmaps,Q=_.isVideoTexture!==!0,lt=xt.__version===void 0||j===!0,T=q.dataReady,$=I(_,st);if(_.isDepthTexture)Dt=S(_.format===Ai,_.type),lt&&(Q?e.texStorage2D(i.TEXTURE_2D,1,Dt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Dt,st.width,st.height,0,ut,Rt,null));else if(_.isDataTexture)if(O.length>0){Q&&lt&&e.texStorage2D(i.TEXTURE_2D,$,Dt,O[0].width,O[0].height);for(let U=0,Y=O.length;U<Y;U++)_t=O[U],Q?T&&e.texSubImage2D(i.TEXTURE_2D,U,0,0,_t.width,_t.height,ut,Rt,_t.data):e.texImage2D(i.TEXTURE_2D,U,Dt,_t.width,_t.height,0,ut,Rt,_t.data);_.generateMipmaps=!1}else Q?(lt&&e.texStorage2D(i.TEXTURE_2D,$,Dt,st.width,st.height),T&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,ut,Rt,st.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,st.width,st.height,0,ut,Rt,st.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Q&&lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$,Dt,O[0].width,O[0].height,st.depth);for(let U=0,Y=O.length;U<Y;U++)if(_t=O[U],_.format!==Ze)if(ut!==null)if(Q){if(T)if(_.layerUpdates.size>0){let nt=Dl(_t.width,_t.height,_.format,_.type);for(let it of _.layerUpdates){let gt=_t.data.subarray(it*nt/_t.data.BYTES_PER_ELEMENT,(it+1)*nt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,it,_t.width,_t.height,1,ut,gt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,0,_t.width,_t.height,st.depth,ut,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,U,Dt,_t.width,_t.height,st.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?T&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,0,_t.width,_t.height,st.depth,ut,Rt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,U,Dt,_t.width,_t.height,st.depth,0,ut,Rt,_t.data)}else{Q&&lt&&e.texStorage2D(i.TEXTURE_2D,$,Dt,O[0].width,O[0].height);for(let U=0,Y=O.length;U<Y;U++)_t=O[U],_.format!==Ze?ut!==null?Q?T&&e.compressedTexSubImage2D(i.TEXTURE_2D,U,0,0,_t.width,_t.height,ut,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,U,Dt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?T&&e.texSubImage2D(i.TEXTURE_2D,U,0,0,_t.width,_t.height,ut,Rt,_t.data):e.texImage2D(i.TEXTURE_2D,U,Dt,_t.width,_t.height,0,ut,Rt,_t.data)}else if(_.isDataArrayTexture)if(Q){if(lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$,Dt,st.width,st.height,st.depth),T)if(_.layerUpdates.size>0){let U=Dl(st.width,st.height,_.format,_.type);for(let Y of _.layerUpdates){let nt=st.data.subarray(Y*U/st.data.BYTES_PER_ELEMENT,(Y+1)*U/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Y,st.width,st.height,1,ut,Rt,nt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,ut,Rt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,st.width,st.height,st.depth,0,ut,Rt,st.data);else if(_.isData3DTexture)Q?(lt&&e.texStorage3D(i.TEXTURE_3D,$,Dt,st.width,st.height,st.depth),T&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,ut,Rt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,st.width,st.height,st.depth,0,ut,Rt,st.data);else if(_.isFramebufferTexture){if(lt)if(Q)e.texStorage2D(i.TEXTURE_2D,$,Dt,st.width,st.height);else{let U=st.width,Y=st.height;for(let nt=0;nt<$;nt++)e.texImage2D(i.TEXTURE_2D,nt,Dt,U,Y,0,ut,Rt,null),U>>=1,Y>>=1}}else if(O.length>0){if(Q&&lt){let U=At(O[0]);e.texStorage2D(i.TEXTURE_2D,$,Dt,U.width,U.height)}for(let U=0,Y=O.length;U<Y;U++)_t=O[U],Q?T&&e.texSubImage2D(i.TEXTURE_2D,U,0,0,ut,Rt,_t):e.texImage2D(i.TEXTURE_2D,U,Dt,ut,Rt,_t);_.generateMipmaps=!1}else if(Q){if(lt){let U=At(st);e.texStorage2D(i.TEXTURE_2D,$,Dt,U.width,U.height)}T&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,Rt,st)}else e.texImage2D(i.TEXTURE_2D,0,Dt,ut,Rt,st);m(_)&&u(J),xt.__version=q.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function tt(b,_,F){if(_.image.length!==6)return;let J=Yt(b,_),j=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+F);let q=n.get(j);if(j.version!==q.__version||J===!0){e.activeTexture(i.TEXTURE0+F);let xt=Ht.getPrimaries(Ht.workingColorSpace),ct=_.colorSpace===An?null:Ht.getPrimaries(_.colorSpace),ft=_.colorSpace===An||xt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let zt=_.isCompressedTexture||_.image[0].isCompressedTexture,st=_.image[0]&&_.image[0].isDataTexture,ut=[];for(let Y=0;Y<6;Y++)!zt&&!st?ut[Y]=x(_.image[Y],!0,s.maxCubemapSize):ut[Y]=st?_.image[Y].image:_.image[Y],ut[Y]=Gt(_,ut[Y]);let Rt=ut[0],Dt=r.convert(_.format,_.colorSpace),_t=r.convert(_.type),O=w(_.internalFormat,Dt,_t,_.colorSpace),Q=_.isVideoTexture!==!0,lt=q.__version===void 0||J===!0,T=j.dataReady,$=I(_,Rt);Pt(i.TEXTURE_CUBE_MAP,_);let U;if(zt){Q&&lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$,O,Rt.width,Rt.height);for(let Y=0;Y<6;Y++){U=ut[Y].mipmaps;for(let nt=0;nt<U.length;nt++){let it=U[nt];_.format!==Ze?Dt!==null?Q?T&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,nt,0,0,it.width,it.height,Dt,it.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,nt,O,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,nt,0,0,it.width,it.height,Dt,_t,it.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,nt,O,it.width,it.height,0,Dt,_t,it.data)}}}else{if(U=_.mipmaps,Q&&lt){U.length>0&&$++;let Y=At(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$,O,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(st){Q?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ut[Y].width,ut[Y].height,Dt,_t,ut[Y].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,O,ut[Y].width,ut[Y].height,0,Dt,_t,ut[Y].data);for(let nt=0;nt<U.length;nt++){let gt=U[nt].image[Y].image;Q?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,nt+1,0,0,gt.width,gt.height,Dt,_t,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,nt+1,O,gt.width,gt.height,0,Dt,_t,gt.data)}}else{Q?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Dt,_t,ut[Y]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,O,Dt,_t,ut[Y]);for(let nt=0;nt<U.length;nt++){let it=U[nt];Q?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,nt+1,0,0,Dt,_t,it.image[Y]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,nt+1,O,Dt,_t,it.image[Y])}}}m(_)&&u(i.TEXTURE_CUBE_MAP),q.__version=j.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function pt(b,_,F,J,j,q){let xt=r.convert(F.format,F.colorSpace),ct=r.convert(F.type),ft=w(F.internalFormat,xt,ct,F.colorSpace),zt=n.get(_),st=n.get(F);if(st.__renderTarget=_,!zt.__hasExternalTextures){let ut=Math.max(1,_.width>>q),Rt=Math.max(1,_.height>>q);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,q,ft,ut,Rt,_.depth,0,xt,ct,null):e.texImage2D(j,q,ft,ut,Rt,0,xt,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),kt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,j,st.__webglTexture,0,Bt(_)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,j,st.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(b,_,F){if(i.bindRenderbuffer(i.RENDERBUFFER,b),_.depthBuffer){let J=_.depthTexture,j=J&&J.isDepthTexture?J.type:null,q=S(_.stencilBuffer,j),xt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=Bt(_);kt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,q,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,q,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,q,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,b)}else{let J=_.textures;for(let j=0;j<J.length;j++){let q=J[j],xt=r.convert(q.format,q.colorSpace),ct=r.convert(q.type),ft=w(q.internalFormat,xt,ct,q.colorSpace),zt=Bt(_);F&&kt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,ft,_.width,_.height):kt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,ft,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ft,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(b,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(_.depthTexture);J.__renderTarget=_,(!J.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),et(_.depthTexture,0);let j=J.__webglTexture,q=Bt(_);if(_.depthTexture.format===xi)kt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(_.depthTexture.format===Ai)kt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ct(b){let _=n.get(b),F=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){let J=b.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),J){let j=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,J.removeEventListener("dispose",j)};J.addEventListener("dispose",j),_.__depthDisposeCallback=j}_.__boundDepthTexture=J}if(b.depthTexture&&!_.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");wt(_.__webglFramebuffer,b)}else if(F){_.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[J]),_.__webglDepthbuffer[J]===void 0)_.__webglDepthbuffer[J]=i.createRenderbuffer(),at(_.__webglDepthbuffer[J],b,!1);else{let j=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),at(_.__webglDepthbuffer,b,!1);else{let J=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,j)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(b,_,F){let J=n.get(b);_!==void 0&&pt(J.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Ct(b)}function jt(b){let _=b.texture,F=n.get(b),J=n.get(_);b.addEventListener("dispose",C);let j=b.textures,q=b.isWebGLCubeRenderTarget===!0,xt=j.length>1;if(xt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=_.version,o.memory.textures++),q){F.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[ct]=[];for(let ft=0;ft<_.mipmaps.length;ft++)F.__webglFramebuffer[ct][ft]=i.createFramebuffer()}else F.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let ct=0;ct<_.mipmaps.length;ct++)F.__webglFramebuffer[ct]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(xt)for(let ct=0,ft=j.length;ct<ft;ct++){let zt=n.get(j[ct]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&kt(b)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ct=0;ct<j.length;ct++){let ft=j[ct];F.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[ct]);let zt=r.convert(ft.format,ft.colorSpace),st=r.convert(ft.type),ut=w(ft.internalFormat,zt,st,ft.colorSpace,b.isXRRenderTarget===!0),Rt=Bt(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,ut,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,F.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),at(F.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,_);for(let ct=0;ct<6;ct++)if(_.mipmaps&&_.mipmaps.length>0)for(let ft=0;ft<_.mipmaps.length;ft++)pt(F.__webglFramebuffer[ct][ft],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ft);else pt(F.__webglFramebuffer[ct],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(_)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let ct=0,ft=j.length;ct<ft;ct++){let zt=j[ct],st=n.get(zt);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),Pt(i.TEXTURE_2D,zt),pt(F.__webglFramebuffer,b,zt,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,0),m(zt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ct=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,J.__webglTexture),Pt(ct,_),_.mipmaps&&_.mipmaps.length>0)for(let ft=0;ft<_.mipmaps.length;ft++)pt(F.__webglFramebuffer[ft],b,_,i.COLOR_ATTACHMENT0,ct,ft);else pt(F.__webglFramebuffer,b,_,i.COLOR_ATTACHMENT0,ct,0);m(_)&&u(ct),e.unbindTexture()}b.depthBuffer&&Ct(b)}function Ot(b){let _=b.textures;for(let F=0,J=_.length;F<J;F++){let j=_[F];if(m(j)){let q=E(b),xt=n.get(j).__webglTexture;e.bindTexture(q,xt),u(q),e.unbindTexture()}}}let ee=[],D=[];function me(b){if(b.samples>0){if(kt(b)===!1){let _=b.textures,F=b.width,J=b.height,j=i.COLOR_BUFFER_BIT,q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(b),ct=_.length>1;if(ct)for(let ft=0;ft<_.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let ft=0;ft<_.length;ft++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[ft]);let zt=n.get(_[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,F,J,0,0,F,J,j,i.NEAREST),h===!0&&(ee.length=0,D.length=0,ee.push(i.COLOR_ATTACHMENT0+ft),b.depthBuffer&&b.resolveDepthBuffer===!1&&(ee.push(q),D.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ee))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let ft=0;ft<_.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,xt.__webglColorRenderbuffer[ft]);let zt=n.get(_[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&h){let _=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Bt(b){return Math.min(s.maxSamples,b.samples)}function kt(b){let _=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Tt(b){let _=o.render.frame;c.get(b)!==_&&(c.set(b,_),b.update())}function Gt(b,_){let F=b.colorSpace,J=b.format,j=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||F!==Ii&&F!==An&&(Ht.getTransfer(F)===Qt?(J!==Ze||j!==dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),_}function At(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=z,this.setTexture2D=et,this.setTexture2DArray=k,this.setTexture3D=K,this.setTextureCube=W,this.rebindTextures=It,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=kt}function yp(i,t){function e(n,s=An){let r,o=Ht.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===so)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ro)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vl)return i.BYTE;if(n===Hl)return i.SHORT;if(n===qi)return i.UNSIGNED_SHORT;if(n===io)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===as)return i.HALF_FLOAT;if(n===Wl)return i.ALPHA;if(n===Xl)return i.RGB;if(n===Ze)return i.RGBA;if(n===Yl)return i.LUMINANCE;if(n===Zl)return i.LUMINANCE_ALPHA;if(n===xi)return i.DEPTH_COMPONENT;if(n===Ai)return i.DEPTH_STENCIL;if(n===ql)return i.RED;if(n===ao)return i.RED_INTEGER;if(n===Jl)return i.RG;if(n===oo)return i.RG_INTEGER;if(n===lo)return i.RGBA_INTEGER;if(n===zs||n===ks||n===Vs||n===Hs)if(o===Qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ks)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ta||n===ea||n===na||n===ia)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ea)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sa||n===ra||n===aa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sa||n===ra)return o===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===aa)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===oa||n===la||n===ca||n===ha||n===ua||n===fa||n===da||n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===ya)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oa)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===la)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ca)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ha)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ua)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fa)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===da)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pa)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ma)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ga)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_a)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xa)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===va)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ya)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gs||n===Ma||n===Sa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gs)return o===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ma)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kl||n===ba||n===wa||n===Ea)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gs)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ba)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ea)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ei?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Va=class extends ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},gi=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mp={type:"move"},Zi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),u=this._getHandJoint(l,x);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let c=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],f=c.position.distanceTo(p.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mp)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new gi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Sp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bp=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ha=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new De,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ue({vertexShader:Sp,fragmentShader:bp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new $s(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ga=class extends In{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",h=1,l=null,c=null,p=null,f=null,d=null,g=null,x=new Ha,m=e.getContextAttributes(),u=null,E=null,w=[],S=[],I=new Kt,R=null,C=new ve;C.viewport=new ae;let P=new ve;P.viewport=new ae;let M=[C,P],v=new Va,A=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=w[X];return tt===void 0&&(tt=new Zi,w[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=w[X];return tt===void 0&&(tt=new Zi,w[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=w[X];return tt===void 0&&(tt=new Zi,w[X]=tt),tt.getHandSpace()};function G(X){let tt=S.indexOf(X.inputSource);if(tt===-1)return;let pt=w[tt];pt!==void 0&&(pt.update(X.inputSource,X.frame,l||o),pt.dispatchEvent({type:X.type,data:X.inputSource}))}function Z(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",et);for(let X=0;X<w.length;X++){let tt=S[X];tt!==null&&(S[X]=null,w[X].disconnect(tt))}A=null,z=null,x.reset(),t.setRenderTarget(u),d=null,f=null,p=null,s=null,E=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",et),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new pn(d.framebufferWidth,d.framebufferHeight,{format:Ze,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,pt=null,at=null;m.depth&&(at=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?Ai:xi,pt=m.stencil?Ei:Wn);let wt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};p=new XRWebGLBinding(s,e),f=p.createProjectionLayer(wt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new pn(f.textureWidth,f.textureHeight,{format:Ze,type:dn,depthTexture:new er(f.textureWidth,f.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(h),l=null,o=await s.requestReferenceSpace(a),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function et(X){for(let tt=0;tt<X.removed.length;tt++){let pt=X.removed[tt],at=S.indexOf(pt);at>=0&&(S[at]=null,w[at].disconnect(pt))}for(let tt=0;tt<X.added.length;tt++){let pt=X.added[tt],at=S.indexOf(pt);if(at===-1){for(let Ct=0;Ct<w.length;Ct++)if(Ct>=S.length){S.push(pt),at=Ct;break}else if(S[Ct]===null){S[Ct]=pt,at=Ct;break}if(at===-1)break}let wt=w[at];wt&&wt.connect(pt)}}let k=new B,K=new B;function W(X,tt,pt){k.setFromMatrixPosition(tt.matrixWorld),K.setFromMatrixPosition(pt.matrixWorld);let at=k.distanceTo(K),wt=tt.projectionMatrix.elements,Ct=pt.projectionMatrix.elements,It=wt[14]/(wt[10]-1),jt=wt[14]/(wt[10]+1),Ot=(wt[9]+1)/wt[5],ee=(wt[9]-1)/wt[5],D=(wt[8]-1)/wt[0],me=(Ct[8]+1)/Ct[0],Bt=It*D,kt=It*me,Tt=at/(-D+me),Gt=Tt*-D;if(tt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Gt),X.translateZ(Tt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),wt[10]===-1)X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let At=It+Tt,b=jt+Tt,_=Bt-Gt,F=kt+(at-Gt),J=Ot*jt/b*At,j=ee*jt/b*At;X.projectionMatrix.makePerspective(_,F,J,j,At,b),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ot(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let tt=X.near,pt=X.far;x.texture!==null&&(x.depthNear>0&&(tt=x.depthNear),x.depthFar>0&&(pt=x.depthFar)),v.near=P.near=C.near=tt,v.far=P.far=C.far=pt,(A!==v.near||z!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),A=v.near,z=v.far),C.layers.mask=X.layers.mask|2,P.layers.mask=X.layers.mask|4,v.layers.mask=C.layers.mask|P.layers.mask;let at=X.parent,wt=v.cameras;ot(v,at);for(let Ct=0;Ct<wt.length;Ct++)ot(wt[Ct],at);wt.length===2?W(v,C,P):v.projectionMatrix.copy(C.projectionMatrix),dt(X,v,at)};function dt(X,tt,pt){pt===null?X.matrix.copy(tt.matrixWorld):(X.matrix.copy(pt.matrixWorld),X.matrix.invert(),X.matrix.multiply(tt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ji*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return h},this.setFoveation=function(X){h=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let vt=null;function Pt(X,tt){if(c=tt.getViewerPose(l||o),g=tt,c!==null){let pt=c.views;d!==null&&(t.setRenderTargetFramebuffer(E,d.framebuffer),t.setRenderTarget(E));let at=!1;pt.length!==v.cameras.length&&(v.cameras.length=0,at=!0);for(let Ct=0;Ct<pt.length;Ct++){let It=pt[Ct],jt=null;if(d!==null)jt=d.getViewport(It);else{let ee=p.getViewSubImage(f,It);jt=ee.viewport,Ct===0&&(t.setRenderTargetTextures(E,ee.colorTexture,f.ignoreDepthValues?void 0:ee.depthStencilTexture),t.setRenderTarget(E))}let Ot=M[Ct];Ot===void 0&&(Ot=new ve,Ot.layers.enable(Ct),Ot.viewport=new ae,M[Ct]=Ot),Ot.matrix.fromArray(It.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(It.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(jt.x,jt.y,jt.width,jt.height),Ct===0&&(v.matrix.copy(Ot.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),at===!0&&v.cameras.push(Ot)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")){let Ct=p.getDepthInformation(pt[0]);Ct&&Ct.isValid&&Ct.texture&&x.init(t,Ct,s.renderState)}}for(let pt=0;pt<w.length;pt++){let at=S[pt],wt=w[pt];at!==null&&wt!==void 0&&wt.update(at,tt,l||o)}vt&&vt(X,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let Yt=new ec;Yt.setAnimationLoop(Pt),this.setAnimationLoop=function(X){vt=X},this.dispose=function(){}}},On=new mn,wp=new oe;function Ep(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,tc(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,E,w,S){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),p(m,u)):u.isMeshPhongMaterial?(r(m,u),c(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&d(m,u,S)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),x(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?h(m,u,E,w):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Ce&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Ce&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let E=t.get(u),w=E.envMap,S=E.envMapRotation;w&&(m.envMap.value=w,On.copy(S),On.x*=-1,On.y*=-1,On.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(On.y*=-1,On.z*=-1),m.envMapRotation.value.setFromMatrix4(wp.makeRotationFromEuler(On)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function h(m,u,E,w){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*E,m.scale.value=w*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function p(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function d(m,u,E){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ce&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function x(m,u){let E=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ap(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(E,w){let S=w.program;n.uniformBlockBinding(E,S)}function l(E,w){let S=s[E.id];S===void 0&&(g(E),S=c(E),s[E.id]=S,E.addEventListener("dispose",m));let I=w.program;n.updateUBOMapping(E,I);let R=t.render.frame;r[E.id]!==R&&(f(E),r[E.id]=R)}function c(E){let w=p();E.__bindingPointIndex=w;let S=i.createBuffer(),I=E.__size,R=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,I,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,S),S}function p(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let w=s[E.id],S=E.uniforms,I=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let R=0,C=S.length;R<C;R++){let P=Array.isArray(S[R])?S[R]:[S[R]];for(let M=0,v=P.length;M<v;M++){let A=P[M];if(d(A,R,M,I)===!0){let z=A.__offset,G=Array.isArray(A.value)?A.value:[A.value],Z=0;for(let et=0;et<G.length;et++){let k=G[et],K=x(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,z+Z,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,Z),Z+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(E,w,S,I){let R=E.value,C=w+"_"+S;if(I[C]===void 0)return typeof R=="number"||typeof R=="boolean"?I[C]=R:I[C]=R.clone(),!0;{let P=I[C];if(typeof R=="number"||typeof R=="boolean"){if(P!==R)return I[C]=R,!0}else if(P.equals(R)===!1)return P.copy(R),!0}return!1}function g(E){let w=E.uniforms,S=0,I=16;for(let C=0,P=w.length;C<P;C++){let M=Array.isArray(w[C])?w[C]:[w[C]];for(let v=0,A=M.length;v<A;v++){let z=M[v],G=Array.isArray(z.value)?z.value:[z.value];for(let Z=0,et=G.length;Z<et;Z++){let k=G[Z],K=x(k),W=S%I,ot=W%K.boundary,dt=W+ot;S+=ot,dt!==0&&I-dt<K.storage&&(S+=I-dt),z.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=S,S+=K.storage}}}let R=S%I;return R>0&&(S+=I-R),E.__size=S,E.__cache={},this}function x(E){let w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=48,w.storage=48):E.isMatrix4?(w.boundary=64,w.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),w}function m(E){let w=E.target;w.removeEventListener("dispose",m);let S=o.indexOf(w.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function u(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:h,update:l,dispose:u}}var ts=class{constructor(t={}){let{canvas:e=Ru(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,u=null,E=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Se,this.toneMapping=Cn,this.toneMappingExposure=1;let S=this,I=!1,R=0,C=0,P=null,M=-1,v=null,A=new ae,z=new ae,G=null,Z=new Zt(0),et=0,k=e.width,K=e.height,W=1,ot=null,dt=null,vt=new ae(0,0,k,K),Pt=new ae(0,0,k,K),Yt=!1,X=new js,tt=!1,pt=!1,at=new oe,wt=new oe,Ct=new B,It=new ae,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ot=!1;function ee(){return P===null?W:1}let D=n;function me(y,L){return e.getContext(y,L)}try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Y,!1),e.addEventListener("webglcontextrestored",nt,!1),e.addEventListener("webglcontextcreationerror",it,!1),D===null){let L="webgl2";if(D=me(L,y),D===null)throw me(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Bt,kt,Tt,Gt,At,b,_,F,J,j,q,xt,ct,ft,zt,st,ut,Rt,Dt,_t,O,Q,lt,T;function $(){Bt=new Hd(D),Bt.init(),Q=new yp(D,Bt),kt=new Fd(D,Bt,t,Q),Tt=new _p(D,Bt),kt.reverseDepthBuffer&&f&&Tt.buffers.depth.setReversed(!0),Gt=new Xd(D),At=new sp,b=new vp(D,Bt,Tt,At,kt,Q,Gt),_=new Bd(S),F=new Vd(S),J=new Qu(D),lt=new Ud(D,J),j=new Gd(D,J,Gt,lt),q=new Zd(D,j,J,Gt),Dt=new Yd(D,kt,b),st=new Od(At),xt=new ip(S,_,F,Bt,kt,lt,st),ct=new Ep(S,At),ft=new ap,zt=new fp(Bt),Rt=new Ld(S,_,F,Tt,q,d,h),ut=new mp(S,q,kt),T=new Ap(D,Gt,kt,Tt),_t=new Nd(D,Bt,Gt),O=new Wd(D,Bt,Gt),Gt.programs=xt.programs,S.capabilities=kt,S.extensions=Bt,S.properties=At,S.renderLists=ft,S.shadowMap=ut,S.state=Tt,S.info=Gt}$();let U=new Ga(S,D);this.xr=U,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let y=Bt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Bt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(y){y!==void 0&&(W=y,this.setSize(k,K,!1))},this.getSize=function(y){return y.set(k,K)},this.setSize=function(y,L,V=!0){if(U.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=y,K=L,e.width=Math.floor(y*W),e.height=Math.floor(L*W),V===!0&&(e.style.width=y+"px",e.style.height=L+"px"),this.setViewport(0,0,y,L)},this.getDrawingBufferSize=function(y){return y.set(k*W,K*W).floor()},this.setDrawingBufferSize=function(y,L,V){k=y,K=L,W=V,e.width=Math.floor(y*V),e.height=Math.floor(L*V),this.setViewport(0,0,y,L)},this.getCurrentViewport=function(y){return y.copy(A)},this.getViewport=function(y){return y.copy(vt)},this.setViewport=function(y,L,V,H){y.isVector4?vt.set(y.x,y.y,y.z,y.w):vt.set(y,L,V,H),Tt.viewport(A.copy(vt).multiplyScalar(W).round())},this.getScissor=function(y){return y.copy(Pt)},this.setScissor=function(y,L,V,H){y.isVector4?Pt.set(y.x,y.y,y.z,y.w):Pt.set(y,L,V,H),Tt.scissor(z.copy(Pt).multiplyScalar(W).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(y){Tt.setScissorTest(Yt=y)},this.setOpaqueSort=function(y){ot=y},this.setTransparentSort=function(y){dt=y},this.getClearColor=function(y){return y.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(y=!0,L=!0,V=!0){let H=0;if(y){let N=!1;if(P!==null){let rt=P.texture.format;N=rt===lo||rt===oo||rt===ao}if(N){let rt=P.texture.type,mt=rt===dn||rt===Wn||rt===qi||rt===Ei||rt===so||rt===ro,Mt=Rt.getClearColor(),St=Rt.getClearAlpha(),Lt=Mt.r,Ut=Mt.g,bt=Mt.b;mt?(g[0]=Lt,g[1]=Ut,g[2]=bt,g[3]=St,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Lt,x[1]=Ut,x[2]=bt,x[3]=St,D.clearBufferiv(D.COLOR,0,x))}else H|=D.COLOR_BUFFER_BIT}L&&(H|=D.DEPTH_BUFFER_BIT),V&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Y,!1),e.removeEventListener("webglcontextrestored",nt,!1),e.removeEventListener("webglcontextcreationerror",it,!1),ft.dispose(),zt.dispose(),At.dispose(),_.dispose(),F.dispose(),q.dispose(),lt.dispose(),T.dispose(),xt.dispose(),U.dispose(),U.removeEventListener("sessionstart",jn),U.removeEventListener("sessionend",fs),Ee.stop()};function Y(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function nt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let y=Gt.autoReset,L=ut.enabled,V=ut.autoUpdate,H=ut.needsUpdate,N=ut.type;$(),Gt.autoReset=y,ut.enabled=L,ut.autoUpdate=V,ut.needsUpdate=H,ut.type=N}function it(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function gt(y){let L=y.target;L.removeEventListener("dispose",gt),Wt(L)}function Wt(y){ue(y),At.remove(y)}function ue(y){let L=At.get(y).programs;L!==void 0&&(L.forEach(function(V){xt.releaseProgram(V)}),y.isShaderMaterial&&xt.releaseShaderCache(y))}this.renderBufferDirect=function(y,L,V,H,N,rt){L===null&&(L=jt);let mt=N.isMesh&&N.matrixWorld.determinant()<0,Mt=mh(y,L,V,H,N);Tt.setMaterial(H,mt);let St=V.index,Lt=1;if(H.wireframe===!0){if(St=j.getWireframeAttribute(V),St===void 0)return;Lt=2}let Ut=V.drawRange,bt=V.attributes.position,Xt=Ut.start*Lt,te=(Ut.start+Ut.count)*Lt;rt!==null&&(Xt=Math.max(Xt,rt.start*Lt),te=Math.min(te,(rt.start+rt.count)*Lt)),St!==null?(Xt=Math.max(Xt,0),te=Math.min(te,St.count)):bt!=null&&(Xt=Math.max(Xt,0),te=Math.min(te,bt.count));let ne=te-Xt;if(ne<0||ne===1/0)return;lt.setup(N,H,Mt,V,St);let Ae,qt=_t;if(St!==null&&(Ae=J.get(St),qt=O,qt.setIndex(Ae)),N.isMesh)H.wireframe===!0?(Tt.setLineWidth(H.wireframeLinewidth*ee()),qt.setMode(D.LINES)):qt.setMode(D.TRIANGLES);else if(N.isLine){let Et=H.linewidth;Et===void 0&&(Et=1),Tt.setLineWidth(Et*ee()),N.isLineSegments?qt.setMode(D.LINES):N.isLineLoop?qt.setMode(D.LINE_LOOP):qt.setMode(D.LINE_STRIP)}else N.isPoints?qt.setMode(D.POINTS):N.isSprite&&qt.setMode(D.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)qt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))qt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Et=N._multiDrawStarts,en=N._multiDrawCounts,Jt=N._multiDrawCount,Ge=St?J.get(St).bytesPerElement:1,$n=At.get(H).currentProgram.getUniforms();for(let Re=0;Re<Jt;Re++)$n.setValue(D,"_gl_DrawID",Re),qt.render(Et[Re]/Ge,en[Re])}else if(N.isInstancedMesh)qt.renderInstances(Xt,ne,N.count);else if(V.isInstancedBufferGeometry){let Et=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,en=Math.min(V.instanceCount,Et);qt.renderInstances(Xt,ne,en)}else qt.render(Xt,ne)};function Vt(y,L,V){y.transparent===!0&&y.side===ke&&y.forceSinglePass===!1?(y.side=Ce,y.needsUpdate=!0,ps(y,L,V),y.side=Rn,y.needsUpdate=!0,ps(y,L,V),y.side=ke):ps(y,L,V)}this.compile=function(y,L,V=null){V===null&&(V=y),u=zt.get(V),u.init(L),w.push(u),V.traverseVisible(function(N){N.isLight&&N.layers.test(L.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),y!==V&&y.traverseVisible(function(N){N.isLight&&N.layers.test(L.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),u.setupLights();let H=new Set;return y.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let rt=N.material;if(rt)if(Array.isArray(rt))for(let mt=0;mt<rt.length;mt++){let Mt=rt[mt];Vt(Mt,V,N),H.add(Mt)}else Vt(rt,V,N),H.add(rt)}),w.pop(),u=null,H},this.compileAsync=function(y,L,V=null){let H=this.compile(y,L,V);return new Promise(N=>{function rt(){if(H.forEach(function(mt){At.get(mt).currentProgram.isReady()&&H.delete(mt)}),H.size===0){N(y);return}setTimeout(rt,10)}Bt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let ge=null;function $t(y){ge&&ge(y)}function jn(){Ee.stop()}function fs(){Ee.start()}let Ee=new ec;Ee.setAnimationLoop($t),typeof self<"u"&&Ee.setContext(self),this.setAnimationLoop=function(y){ge=y,U.setAnimationLoop(y),y===null?Ee.stop():Ee.start()},U.addEventListener("sessionstart",jn),U.addEventListener("sessionend",fs),this.render=function(y,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),U.enabled===!0&&U.isPresenting===!0&&(U.cameraAutoUpdate===!0&&U.updateCamera(L),L=U.getCamera()),y.isScene===!0&&y.onBeforeRender(S,y,L,P),u=zt.get(y,w.length),u.init(L),w.push(u),wt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),X.setFromProjectionMatrix(wt),pt=this.localClippingEnabled,tt=st.init(this.clippingPlanes,pt),m=ft.get(y,E.length),m.init(),E.push(m),U.enabled===!0&&U.isPresenting===!0){let rt=S.xr.getDepthSensingMesh();rt!==null&&dr(rt,L,-1/0,S.sortObjects)}dr(y,L,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(ot,dt),Ot=U.enabled===!1||U.isPresenting===!1||U.hasDepthSensing()===!1,Ot&&Rt.addToRenderList(m,y),this.info.render.frame++,tt===!0&&st.beginShadows();let V=u.state.shadowsArray;ut.render(V,y,L),tt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,N=m.transmissive;if(u.setupLights(),L.isArrayCamera){let rt=L.cameras;if(N.length>0)for(let mt=0,Mt=rt.length;mt<Mt;mt++){let St=rt[mt];Ao(H,N,y,St)}Ot&&Rt.render(y);for(let mt=0,Mt=rt.length;mt<Mt;mt++){let St=rt[mt];Eo(m,y,St,St.viewport)}}else N.length>0&&Ao(H,N,y,L),Ot&&Rt.render(y),Eo(m,y,L);P!==null&&(b.updateMultisampleRenderTarget(P),b.updateRenderTargetMipmap(P)),y.isScene===!0&&y.onAfterRender(S,y,L),lt.resetDefaultState(),M=-1,v=null,w.pop(),w.length>0?(u=w[w.length-1],tt===!0&&st.setGlobalState(S.clippingPlanes,u.state.camera)):u=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function dr(y,L,V,H){if(y.visible===!1)return;if(y.layers.test(L.layers)){if(y.isGroup)V=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(L);else if(y.isLight)u.pushLight(y),y.castShadow&&u.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||X.intersectsSprite(y)){H&&It.setFromMatrixPosition(y.matrixWorld).applyMatrix4(wt);let mt=q.update(y),Mt=y.material;Mt.visible&&m.push(y,mt,Mt,V,It.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||X.intersectsObject(y))){let mt=q.update(y),Mt=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),It.copy(y.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),It.copy(mt.boundingSphere.center)),It.applyMatrix4(y.matrixWorld).applyMatrix4(wt)),Array.isArray(Mt)){let St=mt.groups;for(let Lt=0,Ut=St.length;Lt<Ut;Lt++){let bt=St[Lt],Xt=Mt[bt.materialIndex];Xt&&Xt.visible&&m.push(y,mt,Xt,V,It.z,bt)}}else Mt.visible&&m.push(y,mt,Mt,V,It.z,null)}}let rt=y.children;for(let mt=0,Mt=rt.length;mt<Mt;mt++)dr(rt[mt],L,V,H)}function Eo(y,L,V,H){let N=y.opaque,rt=y.transmissive,mt=y.transparent;u.setupLightsView(V),tt===!0&&st.setGlobalState(S.clippingPlanes,V),H&&Tt.viewport(A.copy(H)),N.length>0&&ds(N,L,V),rt.length>0&&ds(rt,L,V),mt.length>0&&ds(mt,L,V),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Ao(y,L,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[H.id]===void 0&&(u.state.transmissionRenderTarget[H.id]=new pn(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?as:dn,minFilter:Gn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ht.workingColorSpace}));let rt=u.state.transmissionRenderTarget[H.id],mt=H.viewport||A;rt.setSize(mt.z,mt.w);let Mt=S.getRenderTarget();S.setRenderTarget(rt),S.getClearColor(Z),et=S.getClearAlpha(),et<1&&S.setClearColor(16777215,.5),S.clear(),Ot&&Rt.render(V);let St=S.toneMapping;S.toneMapping=Cn;let Lt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),u.setupLightsView(H),tt===!0&&st.setGlobalState(S.clippingPlanes,H),ds(y,V,H),b.updateMultisampleRenderTarget(rt),b.updateRenderTargetMipmap(rt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let bt=0,Xt=L.length;bt<Xt;bt++){let te=L[bt],ne=te.object,Ae=te.geometry,qt=te.material,Et=te.group;if(qt.side===ke&&ne.layers.test(H.layers)){let en=qt.side;qt.side=Ce,qt.needsUpdate=!0,To(ne,V,H,Ae,qt,Et),qt.side=en,qt.needsUpdate=!0,Ut=!0}}Ut===!0&&(b.updateMultisampleRenderTarget(rt),b.updateRenderTargetMipmap(rt))}S.setRenderTarget(Mt),S.setClearColor(Z,et),Lt!==void 0&&(H.viewport=Lt),S.toneMapping=St}function ds(y,L,V){let H=L.isScene===!0?L.overrideMaterial:null;for(let N=0,rt=y.length;N<rt;N++){let mt=y[N],Mt=mt.object,St=mt.geometry,Lt=H===null?mt.material:H,Ut=mt.group;Mt.layers.test(V.layers)&&To(Mt,L,V,St,Lt,Ut)}}function To(y,L,V,H,N,rt){y.onBeforeRender(S,L,V,H,N,rt),y.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),N.onBeforeRender(S,L,V,H,y,rt),N.transparent===!0&&N.side===ke&&N.forceSinglePass===!1?(N.side=Ce,N.needsUpdate=!0,S.renderBufferDirect(V,L,H,N,y,rt),N.side=Rn,N.needsUpdate=!0,S.renderBufferDirect(V,L,H,N,y,rt),N.side=ke):S.renderBufferDirect(V,L,H,N,y,rt),y.onAfterRender(S,L,V,H,N,rt)}function ps(y,L,V){L.isScene!==!0&&(L=jt);let H=At.get(y),N=u.state.lights,rt=u.state.shadowsArray,mt=N.state.version,Mt=xt.getParameters(y,N.state,rt,L,V),St=xt.getProgramCacheKey(Mt),Lt=H.programs;H.environment=y.isMeshStandardMaterial?L.environment:null,H.fog=L.fog,H.envMap=(y.isMeshStandardMaterial?F:_).get(y.envMap||H.environment),H.envMapRotation=H.environment!==null&&y.envMap===null?L.environmentRotation:y.envMapRotation,Lt===void 0&&(y.addEventListener("dispose",gt),Lt=new Map,H.programs=Lt);let Ut=Lt.get(St);if(Ut!==void 0){if(H.currentProgram===Ut&&H.lightsStateVersion===mt)return Ro(y,Mt),Ut}else Mt.uniforms=xt.getUniforms(y),y.onBeforeCompile(Mt,S),Ut=xt.acquireProgram(Mt,St),Lt.set(St,Ut),H.uniforms=Mt.uniforms;let bt=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(bt.clippingPlanes=st.uniform),Ro(y,Mt),H.needsLights=_h(y),H.lightsStateVersion=mt,H.needsLights&&(bt.ambientLightColor.value=N.state.ambient,bt.lightProbe.value=N.state.probe,bt.directionalLights.value=N.state.directional,bt.directionalLightShadows.value=N.state.directionalShadow,bt.spotLights.value=N.state.spot,bt.spotLightShadows.value=N.state.spotShadow,bt.rectAreaLights.value=N.state.rectArea,bt.ltc_1.value=N.state.rectAreaLTC1,bt.ltc_2.value=N.state.rectAreaLTC2,bt.pointLights.value=N.state.point,bt.pointLightShadows.value=N.state.pointShadow,bt.hemisphereLights.value=N.state.hemi,bt.directionalShadowMap.value=N.state.directionalShadowMap,bt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,bt.spotShadowMap.value=N.state.spotShadowMap,bt.spotLightMatrix.value=N.state.spotLightMatrix,bt.spotLightMap.value=N.state.spotLightMap,bt.pointShadowMap.value=N.state.pointShadowMap,bt.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=Ut,H.uniformsList=null,Ut}function Co(y){if(y.uniformsList===null){let L=y.currentProgram.getUniforms();y.uniformsList=yi.seqWithValue(L.seq,y.uniforms)}return y.uniformsList}function Ro(y,L){let V=At.get(y);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function mh(y,L,V,H,N){L.isScene!==!0&&(L=jt),b.resetTextureUnits();let rt=L.fog,mt=H.isMeshStandardMaterial?L.environment:null,Mt=P===null?S.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ii,St=(H.isMeshStandardMaterial?F:_).get(H.envMap||mt),Lt=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ut=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),bt=!!V.morphAttributes.position,Xt=!!V.morphAttributes.normal,te=!!V.morphAttributes.color,ne=Cn;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ne=S.toneMapping);let Ae=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,qt=Ae!==void 0?Ae.length:0,Et=At.get(H),en=u.state.lights;if(tt===!0&&(pt===!0||y!==v)){let Fe=y===v&&H.id===M;st.setState(H,y,Fe)}let Jt=!1;H.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==en.state.version||Et.outputColorSpace!==Mt||N.isBatchedMesh&&Et.batching===!1||!N.isBatchedMesh&&Et.batching===!0||N.isBatchedMesh&&Et.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Et.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Et.instancing===!1||!N.isInstancedMesh&&Et.instancing===!0||N.isSkinnedMesh&&Et.skinning===!1||!N.isSkinnedMesh&&Et.skinning===!0||N.isInstancedMesh&&Et.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Et.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Et.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Et.instancingMorph===!1&&N.morphTexture!==null||Et.envMap!==St||H.fog===!0&&Et.fog!==rt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==st.numPlanes||Et.numIntersection!==st.numIntersection)||Et.vertexAlphas!==Lt||Et.vertexTangents!==Ut||Et.morphTargets!==bt||Et.morphNormals!==Xt||Et.morphColors!==te||Et.toneMapping!==ne||Et.morphTargetsCount!==qt)&&(Jt=!0):(Jt=!0,Et.__version=H.version);let Ge=Et.currentProgram;Jt===!0&&(Ge=ps(H,L,N));let $n=!1,Re=!1,Oi=!1,ie=Ge.getUniforms(),Qe=Et.uniforms;if(Tt.useProgram(Ge.program)&&($n=!0,Re=!0,Oi=!0),H.id!==M&&(M=H.id,Re=!0),$n||v!==y){Tt.buffers.depth.getReversed()?(at.copy(y.projectionMatrix),Pu(at),Du(at),ie.setValue(D,"projectionMatrix",at)):ie.setValue(D,"projectionMatrix",y.projectionMatrix),ie.setValue(D,"viewMatrix",y.matrixWorldInverse);let xn=ie.map.cameraPosition;xn!==void 0&&xn.setValue(D,Ct.setFromMatrixPosition(y.matrixWorld)),kt.logarithmicDepthBuffer&&ie.setValue(D,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ie.setValue(D,"isOrthographic",y.isOrthographicCamera===!0),v!==y&&(v=y,Re=!0,Oi=!0)}if(N.isSkinnedMesh){ie.setOptional(D,N,"bindMatrix"),ie.setOptional(D,N,"bindMatrixInverse");let Fe=N.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),ie.setValue(D,"boneTexture",Fe.boneTexture,b))}N.isBatchedMesh&&(ie.setOptional(D,N,"batchingTexture"),ie.setValue(D,"batchingTexture",N._matricesTexture,b),ie.setOptional(D,N,"batchingIdTexture"),ie.setValue(D,"batchingIdTexture",N._indirectTexture,b),ie.setOptional(D,N,"batchingColorTexture"),N._colorsTexture!==null&&ie.setValue(D,"batchingColorTexture",N._colorsTexture,b));let Bi=V.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&Dt.update(N,V,Ge),(Re||Et.receiveShadow!==N.receiveShadow)&&(Et.receiveShadow=N.receiveShadow,ie.setValue(D,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Qe.envMap.value=St,Qe.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&L.environment!==null&&(Qe.envMapIntensity.value=L.environmentIntensity),Re&&(ie.setValue(D,"toneMappingExposure",S.toneMappingExposure),Et.needsLights&&gh(Qe,Oi),rt&&H.fog===!0&&ct.refreshFogUniforms(Qe,rt),ct.refreshMaterialUniforms(Qe,H,W,K,u.state.transmissionRenderTarget[y.id]),yi.upload(D,Co(Et),Qe,b)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(yi.upload(D,Co(Et),Qe,b),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ie.setValue(D,"center",N.center),ie.setValue(D,"modelViewMatrix",N.modelViewMatrix),ie.setValue(D,"normalMatrix",N.normalMatrix),ie.setValue(D,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Fe=H.uniformsGroups;for(let xn=0,vn=Fe.length;xn<vn;xn++){let Io=Fe[xn];T.update(Io,Ge),T.bind(Io,Ge)}}return Ge}function gh(y,L){y.ambientLightColor.needsUpdate=L,y.lightProbe.needsUpdate=L,y.directionalLights.needsUpdate=L,y.directionalLightShadows.needsUpdate=L,y.pointLights.needsUpdate=L,y.pointLightShadows.needsUpdate=L,y.spotLights.needsUpdate=L,y.spotLightShadows.needsUpdate=L,y.rectAreaLights.needsUpdate=L,y.hemisphereLights.needsUpdate=L}function _h(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(y,L,V){At.get(y.texture).__webglTexture=L,At.get(y.depthTexture).__webglTexture=V;let H=At.get(y);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=V===void 0,H.__autoAllocateDepthBuffer||Bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,L){let V=At.get(y);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(y,L=0,V=0){P=y,R=L,C=V;let H=!0,N=null,rt=!1,mt=!1;if(y){let St=At.get(y);if(St.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(D.FRAMEBUFFER,null),H=!1;else if(St.__webglFramebuffer===void 0)b.setupRenderTarget(y);else if(St.__hasExternalTextures)b.rebindTextures(y,At.get(y.texture).__webglTexture,At.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let bt=y.depthTexture;if(St.__boundDepthTexture!==bt){if(bt!==null&&At.has(bt)&&(y.width!==bt.image.width||y.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(y)}}let Lt=y.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(mt=!0);let Ut=At.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ut[L])?N=Ut[L][V]:N=Ut[L],rt=!0):y.samples>0&&b.useMultisampledRTT(y)===!1?N=At.get(y).__webglMultisampledFramebuffer:Array.isArray(Ut)?N=Ut[V]:N=Ut,A.copy(y.viewport),z.copy(y.scissor),G=y.scissorTest}else A.copy(vt).multiplyScalar(W).floor(),z.copy(Pt).multiplyScalar(W).floor(),G=Yt;if(Tt.bindFramebuffer(D.FRAMEBUFFER,N)&&H&&Tt.drawBuffers(y,N),Tt.viewport(A),Tt.scissor(z),Tt.setScissorTest(G),rt){let St=At.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+L,St.__webglTexture,V)}else if(mt){let St=At.get(y.texture),Lt=L||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.__webglTexture,V||0,Lt)}M=-1},this.readRenderTargetPixels=function(y,L,V,H,N,rt,mt){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=At.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&mt!==void 0&&(Mt=Mt[mt]),Mt){Tt.bindFramebuffer(D.FRAMEBUFFER,Mt);try{let St=y.texture,Lt=St.format,Ut=St.type;if(!kt.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=y.width-H&&V>=0&&V<=y.height-N&&D.readPixels(L,V,H,N,Q.convert(Lt),Q.convert(Ut),rt)}finally{let St=P!==null?At.get(P).__webglFramebuffer:null;Tt.bindFramebuffer(D.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(y,L,V,H,N,rt,mt){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=At.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&mt!==void 0&&(Mt=Mt[mt]),Mt){let St=y.texture,Lt=St.format,Ut=St.type;if(!kt.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!kt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=y.width-H&&V>=0&&V<=y.height-N){Tt.bindFramebuffer(D.FRAMEBUFFER,Mt);let bt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,bt),D.bufferData(D.PIXEL_PACK_BUFFER,rt.byteLength,D.STREAM_READ),D.readPixels(L,V,H,N,Q.convert(Lt),Q.convert(Ut),0);let Xt=P!==null?At.get(P).__webglFramebuffer:null;Tt.bindFramebuffer(D.FRAMEBUFFER,Xt);let te=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Iu(D,te,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,bt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,rt),D.deleteBuffer(bt),D.deleteSync(te),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,L=null,V=0){y.isTexture!==!0&&(Gi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,y=arguments[1]);let H=Math.pow(2,-V),N=Math.floor(y.image.width*H),rt=Math.floor(y.image.height*H),mt=L!==null?L.x:0,Mt=L!==null?L.y:0;b.setTexture2D(y,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,mt,Mt,N,rt),Tt.unbindTexture()},this.copyTextureToTexture=function(y,L,V=null,H=null,N=0){y.isTexture!==!0&&(Gi("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,y=arguments[1],L=arguments[2],N=arguments[3]||0,V=null);let rt,mt,Mt,St,Lt,Ut,bt,Xt,te,ne=y.isCompressedTexture?y.mipmaps[N]:y.image;V!==null?(rt=V.max.x-V.min.x,mt=V.max.y-V.min.y,Mt=V.isBox3?V.max.z-V.min.z:1,St=V.min.x,Lt=V.min.y,Ut=V.isBox3?V.min.z:0):(rt=ne.width,mt=ne.height,Mt=ne.depth||1,St=0,Lt=0,Ut=0),H!==null?(bt=H.x,Xt=H.y,te=H.z):(bt=0,Xt=0,te=0);let Ae=Q.convert(L.format),qt=Q.convert(L.type),Et;L.isData3DTexture?(b.setTexture3D(L,0),Et=D.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(b.setTexture2DArray(L,0),Et=D.TEXTURE_2D_ARRAY):(b.setTexture2D(L,0),Et=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,L.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,L.unpackAlignment);let en=D.getParameter(D.UNPACK_ROW_LENGTH),Jt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ge=D.getParameter(D.UNPACK_SKIP_PIXELS),$n=D.getParameter(D.UNPACK_SKIP_ROWS),Re=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ne.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ne.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,St),D.pixelStorei(D.UNPACK_SKIP_ROWS,Lt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ut);let Oi=y.isDataArrayTexture||y.isData3DTexture,ie=L.isDataArrayTexture||L.isData3DTexture;if(y.isRenderTargetTexture||y.isDepthTexture){let Qe=At.get(y),Bi=At.get(L),Fe=At.get(Qe.__renderTarget),xn=At.get(Bi.__renderTarget);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,Fe.__webglFramebuffer),Tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,xn.__webglFramebuffer);for(let vn=0;vn<Mt;vn++)Oi&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,At.get(y).__webglTexture,N,Ut+vn),y.isDepthTexture?(ie&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,At.get(L).__webglTexture,N,te+vn),D.blitFramebuffer(St,Lt,rt,mt,bt,Xt,rt,mt,D.DEPTH_BUFFER_BIT,D.NEAREST)):ie?D.copyTexSubImage3D(Et,N,bt,Xt,te+vn,St,Lt,rt,mt):D.copyTexSubImage2D(Et,N,bt,Xt,te+vn,St,Lt,rt,mt);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ie?y.isDataTexture||y.isData3DTexture?D.texSubImage3D(Et,N,bt,Xt,te,rt,mt,Mt,Ae,qt,ne.data):L.isCompressedArrayTexture?D.compressedTexSubImage3D(Et,N,bt,Xt,te,rt,mt,Mt,Ae,ne.data):D.texSubImage3D(Et,N,bt,Xt,te,rt,mt,Mt,Ae,qt,ne):y.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,N,bt,Xt,rt,mt,Ae,qt,ne.data):y.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,N,bt,Xt,ne.width,ne.height,Ae,ne.data):D.texSubImage2D(D.TEXTURE_2D,N,bt,Xt,rt,mt,Ae,qt,ne);D.pixelStorei(D.UNPACK_ROW_LENGTH,en),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Jt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ge),D.pixelStorei(D.UNPACK_SKIP_ROWS,$n),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Re),N===0&&L.generateMipmaps&&D.generateMipmap(Et),Tt.unbindTexture()},this.copyTextureToTexture3D=function(y,L,V=null,H=null,N=0){return y.isTexture!==!0&&(Gi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,H=arguments[1]||null,y=arguments[2],L=arguments[3],N=arguments[4]||0),Gi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,L,V,H,N)},this.initRenderTarget=function(y){At.get(y).__webglFramebuffer===void 0&&b.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?b.setTextureCube(y,0):y.isData3DTexture?b.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?b.setTexture2DArray(y,0):b.setTexture2D(y,0),Tt.unbindTexture()},this.resetState=function(){R=0,C=0,P=null,Tt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ht._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ht._getUnpackColorSpace()}};var es=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Wa=class extends Yn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ll=new oe,Xa=new Qi,Fs=new Ti,Os=new B,ns=class extends Ve{constructor(t=new Le,e=new Wa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fs.copy(n.boundingSphere),Fs.applyMatrix4(s),Fs.radius+=r,t.ray.intersectsSphere(Fs)===!1)return;Ll.copy(s).invert(),Xa.copy(t.ray).applyMatrix4(Ll);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,l=n.index,p=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);Os.fromBufferAttribute(p,m),Ul(Os,m,h,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(p.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Os.fromBufferAttribute(p,g),Ul(Os,g,h,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ul(i,t,e,n,s,r,o){let a=Xa.distanceSqToPoint(i);if(a<e){let h=new B;Xa.closestPointToPoint(i,h),h.applyMatrix4(n);let l=s.ray.origin.distanceTo(h);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function Bs(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Tp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ri=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ya=class extends Ri{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fo,endingEnd:Fo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oo:r=t,a=2*e-n;break;case Bo:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Oo:o=t,h=2*n-e;break;case Bo:o=1,h=n+s[1]-s[0];break;default:o=t-1,h=e}let l=(n-e)*.5,c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(h-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,l=h-a,c=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,u=-f*m+2*f*x-f*g,E=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,w=(-1-d)*m+(1.5+d)*x+.5*g,S=d*m-d*x;for(let I=0;I!==a;++I)r[I]=u*o[c+I]+E*o[l+I]+w*o[h+I]+S*o[p+I];return r}},Za=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,l=h-a,c=(n-e)/(s-e),p=1-c;for(let f=0;f!==a;++f)r[f]=o[l+f]*p+o[h+f]*c;return r}},qa=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Je=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bs(e,this.TimeBufferType),this.values=Bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Bs(t.times,Array),values:Bs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ya(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ws:e=this.InterpolantFactoryMethodDiscrete;break;case Aa:e=this.InterpolantFactoryMethodLinear;break;case mr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ws;case this.InterpolantFactoryMethodLinear:return Aa;case this.InterpolantFactoryMethodSmooth:return mr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,h),t=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,h,o),t=!1;break}o=h}if(s!==void 0&&Tp(s))for(let a=0,h=s.length;a!==h;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mr,r=t.length-1,o=1;for(let a=1;a<r;++a){let h=!1,l=t[a],c=t[a+1];if(l!==c&&(a!==1||l!==t[0]))if(s)h=!0;else{let p=a*n,f=p-n,d=p+n;for(let g=0;g!==n;++g){let x=e[p+g];if(x!==e[f+g]||x!==e[d+g]){h=!0;break}}}if(h){if(a!==o){t[o]=t[a];let p=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[p+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,h=o*n,l=0;l!==n;++l)e[h+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Je.prototype.TimeBufferType=Float32Array;Je.prototype.ValueBufferType=Float32Array;Je.prototype.DefaultInterpolation=Aa;var qn=class extends Je{constructor(t,e,n){super(t,e,n)}};qn.prototype.ValueTypeName="bool";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=Ws;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends Je{};Ja.prototype.ValueTypeName="color";var Ka=class extends Je{};Ka.prototype.ValueTypeName="number";var Qa=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-e)/(s-e),l=t*a;for(let c=l+a;l!==c;l+=4)Pn.slerpFlat(r,0,o,l-a,o,l,h);return r}},nr=class extends Je{InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Jn=class extends Je{constructor(t,e,n){super(t,e,n)}};Jn.prototype.ValueTypeName="string";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=Ws;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Je{};ja.prototype.ValueTypeName="vector";var Nl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},$a=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,h,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return h?h(c):c},this.setURLModifier=function(c){return h=c,this},this.addHandler=function(c,p){return l.push(c,p),this},this.removeHandler=function(c){let p=l.indexOf(c);return p!==-1&&l.splice(p,2),this},this.getHandler=function(c){for(let p=0,f=l.length;p<f;p+=2){let d=l[p],g=l[p+1];if(d.global&&(d.lastIndex=0),d.test(c))return g}return null}}},Cp=new $a,is=class{constructor(t){this.manager=t!==void 0?t:Cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};is.DEFAULT_MATERIAL_NAME="__DEFAULT";var to=class extends is{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Nl.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Ki("img");function h(){c(),Nl.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(p){c(),s&&s(p),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",h,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",h,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var ss=class extends is{constructor(t){super(t)}load(t,e,n,s){let r=new De,o=new to(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var uo="\\[\\]\\.:\\/",Rp=new RegExp("["+uo+"]","g"),fo="[^"+uo+"]",Ip="[^"+uo.replace("\\.","")+"]",Pp=/((?:WC+[\/:])*)/.source.replace("WC",fo),Dp=/(WCOD+)?/.source.replace("WCOD",Ip),Lp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fo),Up=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fo),Np=new RegExp("^"+Pp+Dp+Lp+Up+"$"),Fp=["material","materials","bones","map"],eo=class{constructor(t,e,n){let s=n||se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rp,"")}static parseTrackName(t){let e=Np.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let h=n(a.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};se.Composite=eo;se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};se.prototype.GetterByBindingType=[se.prototype._getValue_direct,se.prototype._getValue_array,se.prototype._getValue_arrayElement,se.prototype._getValue_toArray];se.prototype.SetterByBindingTypeAndVersioning=[[se.prototype._setValue_direct,se.prototype._setValue_direct_setNeedsUpdate,se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[se.prototype._setValue_array,se.prototype._setValue_array_setNeedsUpdate,se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[se.prototype._setValue_arrayElement,se.prototype._setValue_arrayElement_setNeedsUpdate,se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[se.prototype._setValue_fromArray,se.prototype._setValue_fromArray_setNeedsUpdate,se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S2=new Float32Array(1);var Fl=new oe,rs=class{constructor(t,e,n=0,s=1/0){this.ray=new Qi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ji,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Fl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fl),this}intersectObject(t,e=!0,n=[]){return no(t,this,n,e),n.sort(Ol),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)no(t[s],this,n,e);return n.sort(Ol),n}};function Ol(i,t){return i.distance-t.distance}function no(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)no(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ph=wh(dh(),1),yt=i=>document.getElementById(i);function y2(i){if(Uint8Array.fromBase64)return Uint8Array.fromBase64(i);let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}(async()=>{let i={"detail.bin":4820241,"points.bin":3848256},t={};function e(O,Q){if(!yt("retry").hidden)return;t[O]=Q;let lt=Math.min(99,Math.floor(100*(t["detail.bin"]||0)/i["detail.bin"]));yt("loadbar").style.width=lt+"%",yt("loadmsg").textContent=lt===99?"Preparing the 3D view\u2026":"Loading HD model \xB7 "+lt+"%"}async function n(O,Q){let lt=new AbortController,T;function $(){clearTimeout(T),T=setTimeout(()=>lt.abort(),45e3)}$();try{let U=await fetch(O,{signal:lt.signal});if(!U.ok)throw Error(O+" HTTP "+U.status);if(!U.body||!U.body.getReader){let gt=new Uint8Array(await U.arrayBuffer());return Q(O,gt.length),gt}let Y=U.body.getReader(),nt=new Uint8Array(i[O]),it=0;for(;;){let{done:gt,value:Wt}=await Y.read();if(gt)break;$(),nt.set(Wt,it),it+=Wt.length,Q(O,it)}if(it!==nt.length)throw Error("Incomplete "+O);return nt}finally{clearTimeout(T)}}async function s(O,Q){let lt=await n(O,Q);return ph.ungzip(lt).buffer}let r=document.createElement("canvas"),o=r.getContext("webgl2",{antialias:!0,alpha:!1});if(!o)throw Error("webgl");let a=await s("detail.bin",e),h=new es,l=new ve(44,1,.022,230),c=new ts({canvas:r,context:o,antialias:!0});c.setPixelRatio(Math.min(devicePixelRatio,innerWidth<800?1.35:1.65)),c.localClippingEnabled=!0;let p=c.domElement;document.body.prepend(p),c.setClearColor(594972);let f=new ze(new B(0,-1,0),-3.88),d=!1,g={value:0};function x(O,Q){let lt=0;function T($,U){let Y=lt%$.BYTES_PER_ELEMENT?new $(O.slice(lt,lt+U*$.BYTES_PER_ELEMENT)):new $(O,lt,U);return lt+=Y.byteLength,Y}return[0,1].map($=>{let[U,Y]=T(Uint32Array,2),nt=T(Int16Array,3*U),it=T(Uint8Array,4*U),gt=T(U<65536?Uint16Array:Uint32Array,Y*3),Wt=new Float32Array(U*3),ue=new Uint8Array(U*3),Vt=new Uint32Array(Y*3);for(let $t=0;$t<3;$t++){let jn=0,fs=Q?$t===2?.0011:.001:$===0?.012:.005;for(let Ee=0;Ee<U;Ee++)jn=jn+nt[$t*U+Ee]<<16>>16,Wt[3*Ee+$t]=jn*fs,ue[3*Ee+$t]=it[$t*U+Ee]}let ge=0;for(let $t=0;$t<Y;$t++)ge+=gt[$t],Vt[3*$t]=ge,Vt[3*$t+1]=ge+gt[Y+$t],Vt[3*$t+2]=ge+gt[2*Y+$t];return{pos:Wt,col:ue,idx:Vt,inf:it.slice(3*U)}})}function m({pos:O,col:Q,idx:lt,inf:T}){let $=new Le;$.setAttribute("position",new he(O,3)),$.setAttribute("color",new he(Q,3,!0)),$.setAttribute("estimate",new he(T,1,!0)),$.setIndex(new he(lt,1)),$.computeVertexNormals();let U=new Zn({vertexColors:!0,side:ke});U.onBeforeCompile=nt=>{nt.uniforms.mark=g,nt.uniforms.tuff={value:w},nt.uniforms.disc={value:S},nt.uniforms.textured=u,nt.vertexShader=`attribute float estimate;varying float gap;varying vec3 rock;varying vec3 rockN;
`+nt.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
gap=estimate;rock=vec3(position.x,-position.z,position.y);rockN=vec3(normal.x,-normal.z,normal.y);`),nt.fragmentShader=`varying float gap;varying vec3 rock;varying vec3 rockN;
 uniform sampler2D tuff;uniform sampler2D disc;uniform float mark;uniform float textured;
 `+nt.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec3 w=max(abs(rockN),vec3(.0001));w*=w;w*=w;w/=w.x+w.y+w.z;
 vec3 uvT=rock/2.36;
 vec2 delta=rock.xz+vec2(15.82,4.464);
 float d=length((delta-vec2(.0,.126))*vec2(1.,1.04));
 float face=(1.-smoothstep(.98,1.09,d))*(1.-smoothstep(22.0,22.12,rock.y))*smoothstep(21.52,21.71,rock.y);
 vec3 mX=texture2D(tuff,vec2(uvT.y,-uvT.z)+vec2(.42,.13)).rgb;
 vec3 mY=texture2D(tuff,vec2(uvT.x,-uvT.z)).rgb;
 vec3 mZ=texture2D(tuff,uvT.xy+vec2(.73,.31)).rgb;
 vec3 stone=texture2D(disc,vec2(.5)+delta*vec2(1.,-1.)/2.60).rgb;
 vec3 albedo=mix(w.x*mX+w.y*mY+w.z*mZ,stone,face);
 diffuseColor.rgb*=mix(vec3(1.),albedo/.634,textured);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.33,.035),mark*.78*smoothstep(.05,.95,gap));
 `)};let Y=new Te($,U);return h.add(Y),Y}let u={value:1};async function E(O){let Q=await new ss().loadAsync(O);return Q.flipY=!1,Q.wrapS=Q.wrapT=wi,Q.colorSpace=Se,Q.anisotropy=Math.min(4,c.capabilities.getMaxAnisotropy()),Q}let[w,S]=await Promise.all([E("tuff.jpg"),E("disc.jpg")]),[I,R]=x(a,!0).map(m),C=[[33.638959,19.353858,14.869501,29.572264,-19.783929,66],[33.623839,19.340437,14.857429,29.568981,-19.78215,66],[33.60784,19.326281,14.844682,29.565406,-19.780227,66],[33.590962,19.311398,14.831264,29.561522,-19.778153,66],[33.573209,19.295798,14.817182,29.557317,-19.775924,66],[33.554588,19.279495,14.802448,29.552774,-19.773533,66],[33.53511,19.262507,14.787073,29.547879,-19.770976,66],[33.51479,19.244855,14.771074,29.542621,-19.768248,66],[33.493645,19.226562,14.754471,29.536984,-19.765343,66],[33.471697,19.207655,14.737283,29.530957,-19.762258,66],[33.448968,19.188163,14.719533,29.524529,-19.758988,66],[33.425483,19.168115,14.701247,29.517687,-19.755531,66],[33.401269,19.147543,14.68245,29.510423,-19.751882,66],[33.376354,19.12648,14.663168,29.502725,-19.74804,66],[33.350768,19.104961,14.643429,29.494586,-19.744001,66],[33.32454,19.083018,14.623261,29.485997,-19.739763,66],[33.297701,19.060686,14.602691,29.476951,-19.735324,66],[33.27028,19.037999,14.581748,29.467442,-19.730683,66],[33.242307,19.014989,14.560459,29.457464,-19.725838,66],[33.213812,18.991689,14.538849,29.447012,-19.720789,66],[33.184823,18.968131,14.516944,29.436081,-19.715534,66],[33.155367,18.944343,14.49477,29.424669,-19.710074,66],[33.12547,18.920355,14.472348,29.412771,-19.704407,66],[33.095157,18.896192,14.449701,29.400387,-19.698534,66],[33.064451,18.871881,14.42685,29.387513,-19.692455,66],[33.033374,18.847446,14.403812,29.374149,-19.68617,66],[33.001945,18.822907,14.380607,29.360295,-19.679679,66],[32.970185,18.798284,14.35725,29.345949,-19.672984,66],[32.938108,18.773598,14.333756,29.331112,-19.666084,66],[32.905732,18.748863,14.310138,29.315785,-19.658981,66],[32.87307,18.724096,14.286408,29.299968,-19.651674,66],[32.840134,18.699311,14.262576,29.283662,-19.644167,66],[32.806936,18.674519,14.238653,29.266869,-19.636458,66],[32.773487,18.649731,14.214647,29.249591,-19.62855,66],[32.739794,18.624959,14.190564,29.231829,-19.620443,66],[32.705867,18.60021,14.166412,29.213586,-19.612139,66],[32.671711,18.575493,14.142195,29.194863,-19.603639,66],[32.637334,18.550815,14.11792,29.175663,-19.594944,66],[32.60274,18.52618,14.093589,29.155989,-19.586054,66],[32.567934,18.501596,14.069207,29.135842,-19.576973,66],[32.53292,18.477067,14.044776,29.115227,-19.5677,66],[32.497702,18.452598,14.020299,29.094144,-19.558237,66],[32.462283,18.428191,13.995778,29.072598,-19.548586,66],[32.426665,18.403851,13.971214,29.05059,-19.538747,66],[32.390851,18.379581,13.94661,29.028124,-19.528722,66],[32.354844,18.355383,13.921966,29.005203,-19.518512,66],[32.318644,18.331261,13.897284,28.98183,-19.508119,66],[32.282254,18.307216,13.872563,28.958006,-19.497543,66],[32.245675,18.283251,13.847806,28.933737,-19.486787,66],[32.208909,18.259368,13.823013,28.909023,-19.475852,66],[32.171956,18.235569,13.798183,28.88387,-19.464738,66],[32.134819,18.211855,13.773318,28.858278,-19.453447,66],[32.097497,18.188228,13.748417,28.832252,-19.441981,66],[32.059992,18.164691,13.723481,28.805794,-19.430341,66],[32.022305,18.141245,13.69851,28.778908,-19.418528,66],[31.984437,18.117891,13.673505,28.751596,-19.406543,66],[31.946389,18.094631,13.648465,28.723862,-19.394388,66],[31.908161,18.071467,13.623391,28.695708,-19.382064,66],[31.869755,18.0484,13.598282,28.667138,-19.369573,66],[31.831172,18.025432,13.57314,28.638154,-19.356915,66],[31.792412,18.002565,13.547963,28.60876,-19.344093,66],[31.753476,17.979799,13.522753,28.578958,-19.331107,66],[31.714365,17.957137,13.497509,28.548752,-19.317958,66],[31.675079,17.934579,13.47223,28.518145,-19.304649,66],[31.63562,17.912128,13.446918,28.487139,-19.29118,66],[31.595988,17.889784,13.421573,28.455738,-19.277553,66],[31.556185,17.86755,13.396194,28.423945,-19.263769,66],[31.51621,17.845427,13.370781,28.391763,-19.249829,66],[31.476064,17.823416,13.345334,28.359194,-19.235735,66],[31.435749,17.801519,13.319854,28.326242,-19.221488,66],[31.395266,17.779737,13.294341,28.29291,-19.207089,66],[31.354614,17.758072,13.268794,28.259201,-19.192541,66],[31.313795,17.736525,13.243214,28.225118,-19.177843,66],[31.27281,17.715098,13.217601,28.190663,-19.162997,66],[31.231659,17.693792,13.191955,28.155841,-19.148005,66],[31.190343,17.672609,13.166275,28.120654,-19.132868,66],[31.148863,17.65155,13.140562,28.085104,-19.117587,66],[31.10722,17.630616,13.114817,28.049196,-19.102164,66],[31.065414,17.60981,13.089038,28.012932,-19.0866,66],[31.023447,17.589133,13.063227,27.976314,-19.070896,66],[30.981319,17.568586,13.037383,27.939347,-19.055054,66],[30.939031,17.548171,13.011506,27.902033,-19.039074,66],[30.896583,17.527888,12.985596,27.864376,-19.022959,66],[30.853977,17.507741,12.959653,27.826377,-19.00671,66],[30.811214,17.487729,12.933678,27.788041,-18.990327,66],[30.768293,17.467856,12.907671,27.74937,-18.973813,66],[30.725216,17.448121,12.881631,27.710367,-18.957168,66],[30.681984,17.428527,12.855559,27.671036,-18.940394,66],[30.638597,17.409075,12.829454,27.631379,-18.923493,66],[30.595057,17.389767,12.803317,27.591399,-18.906465,66],[30.551364,17.370604,12.777148,27.5511,-18.889311,66],[30.507518,17.351587,12.750946,27.510484,-18.872034,66],[30.463521,17.332719,12.724713,27.469555,-18.854635,66],[30.419374,17.314,12.698447,27.428315,-18.837114,66],[30.375077,17.295432,12.67215,27.386768,-18.819473,66],[30.330631,17.277017,12.64582,27.344916,-18.801714,66],[30.286036,17.258756,12.619459,27.302763,-18.783838,66],[30.241294,17.240651,12.593066,27.260311,-18.765846,66],[30.196406,17.222702,12.566641,27.217564,-18.747739,66],[30.151372,17.204912,12.540184,27.174525,-18.72952,66],[30.106192,17.187282,12.513696,27.131196,-18.711188,66],[30.060869,17.169814,12.487176,27.087581,-18.692746,66],[30.015402,17.152508,12.460624,27.043683,-18.674194,66],[29.969792,17.135368,12.434041,26.999504,-18.655535,66],[29.92404,17.118393,12.407427,26.955049,-18.636769,66],[29.878148,17.101585,12.380782,26.910319,-18.617897,66],[29.832115,17.084947,12.354105,26.865318,-18.598922,66],[29.785943,17.068479,12.327397,26.820049,-18.579845,66],[29.739631,17.052183,12.300657,26.774515,-18.560666,66],[29.693182,17.03606,12.273887,26.728719,-18.541387,66],[29.646596,17.020113,12.247086,26.682663,-18.522009,66],[29.599874,17.004342,12.220253,26.636352,-18.502534,66],[29.553016,16.988748,12.19339,26.589788,-18.482963,66],[29.506023,16.973335,12.166496,26.542974,-18.463298,66],[29.458897,16.958102,12.139571,26.495913,-18.443539,66],[29.411637,16.943051,12.112615,26.448608,-18.423688,66],[29.364245,16.928185,12.085628,26.401062,-18.403746,66],[29.316721,16.913504,12.058611,26.353278,-18.383716,66],[29.269067,16.899009,12.031564,26.30526,-18.363597,66],[29.221282,16.884703,12.004486,26.257009,-18.343391,66],[29.173368,16.870587,11.977377,26.20853,-18.3231,66],[29.125326,16.856663,11.950238,26.159825,-18.302725,66],[29.077157,16.842931,11.923069,26.110898,-18.282268,66],[29.02886,16.829393,11.895869,26.061751,-18.261728,66],[28.980438,16.816052,11.868639,26.012387,-18.241109,66],[28.93189,16.802907,11.841379,25.96281,-18.220411,66],[28.883218,16.789962,11.814089,25.913022,-18.199636,66],[28.834422,16.777217,11.786769,25.863026,-18.178785,66],[28.785503,16.764673,11.759419,25.812826,-18.157858,66],[28.736462,16.752333,11.732039,25.762424,-18.136859,66],[28.6873,16.740198,11.704629,25.711823,-18.115787,66],[28.638017,16.728269,11.677189,25.661027,-18.094644,66],[28.588615,16.716547,11.64972,25.610038,-18.073431,66],[28.539093,16.705035,11.62222,25.558858,-18.05215,66],[28.489454,16.693733,11.594692,25.507492,-18.030802,66],[28.439696,16.682644,11.567133,25.455942,-18.009388,66],[28.389822,16.671768,11.539545,25.40421,-17.987909,66],[28.339832,16.661107,11.511928,25.352299,-17.966367,66],[28.289727,16.650662,11.484281,25.300211,-17.944762,66],[28.239506,16.640436,11.456604,25.24795,-17.923096,66],[28.189172,16.630428,11.428898,25.195518,-17.901369,66],[28.138725,16.620641,11.401163,25.142916,-17.879583,66],[28.088164,16.611076,11.373399,25.090147,-17.857738,66],[28.037491,16.601735,11.345605,25.037212,-17.835835,66],[27.986706,16.592618,11.317782,24.984113,-17.813875,66],[27.93581,16.583727,11.289929,24.930851,-17.791857,66],[27.884802,16.575062,11.262047,24.877428,-17.769784,66],[27.833684,16.566626,11.234135,24.823842,-17.747653,66],[27.782454,16.558419,11.206194,24.770095,-17.725466,66],[27.731114,16.550442,11.178224,24.716184,-17.703221,66],[27.679663,16.542696,11.150224,24.66211,-17.680918,66],[27.6281,16.535181,11.122193,24.60787,-17.658556,66],[27.576426,16.527899,11.094133,24.553461,-17.636134,66],[27.524639,16.52085,11.066043,24.49888,-17.613649,66],[27.472739,16.514034,11.037922,24.44412,-17.591098,66],[27.420724,16.507451,11.00977,24.389176,-17.56848,66],[27.368593,16.501102,10.981587,24.334041,-17.545789,66],[27.316344,16.494985,10.953372,24.278706,-17.523023,66],[27.263975,16.489102,10.925126,24.223161,-17.500176,66],[27.211485,16.48345,10.896847,24.167394,-17.477241,66],[27.158869,16.478029,10.868534,24.11139,-17.454213,66],[27.106125,16.472838,10.840188,24.055136,-17.431085,66],[27.053249,16.467876,10.811807,23.998613,-17.407847,66],[27.000238,16.46314,10.783391,23.941801,-17.38449,66],[26.947086,16.458628,10.754938,23.88468,-17.361005,66],[26.893789,16.454338,10.726448,23.827226,-17.337379,66],[26.840342,16.450267,10.69792,23.769412,-17.3136,66],[26.786738,16.446411,10.669352,23.711211,-17.289656,66],[26.732971,16.442768,10.640743,23.652593,-17.265531,66],[26.679035,16.439333,10.612092,23.593525,-17.24121,66],[26.624922,16.436102,10.583398,23.533973,-17.216678,66],[26.570624,16.433071,10.554658,23.4739,-17.191915,66],[26.516134,16.430234,10.525872,23.413267,-17.166906,66],[26.461443,16.427586,10.497038,23.352036,-17.141629,66],[26.406543,16.425122,10.468154,23.290164,-17.116067,66],[26.351423,16.422836,10.439219,23.227608,-17.090198,66],[26.296076,16.420722,10.41023,23.164325,-17.064003,66],[26.240491,16.418773,10.381187,23.100269,-17.037459,66],[26.184658,16.416983,10.352086,23.035394,-17.010545,66],[26.128569,16.415345,10.322927,22.969655,-16.983241,66],[26.072214,16.413853,10.293708,22.903006,-16.955524,66],[26.015582,16.4125,10.264426,22.8354,-16.927374,66],[25.958665,16.411278,10.235081,22.766793,-16.898769,66],[25.901453,16.410181,10.20567,22.69714,-16.869689,66],[25.843937,16.409203,10.176192,22.626397,-16.840115,66],[25.786108,16.408335,10.146645,22.554524,-16.810026,66],[25.727957,16.407572,10.117028,22.481478,-16.779405,66],[25.669477,16.406907,10.08734,22.407223,-16.748234,66],[25.610661,16.406333,10.057579,22.331721,-16.716498,66],[25.5515,16.405845,10.027743,22.254938,-16.68418,66],[25.491989,16.405437,9.997833,22.176844,-16.651268,66],[25.432121,16.405102,9.967846,22.097408,-16.617748,66],[25.371891,16.404836,9.937783,22.016604,-16.583609,66],[25.311294,16.404632,9.907642,21.934409,-16.548841,66],[25.250326,16.404487,9.877423,21.850802,-16.513437,66],[25.188984,16.404396,9.847125,21.765765,-16.477388,66],[25.127264,16.404355,9.816748,21.679282,-16.44069,66],[25.065164,16.404359,9.786292,21.591342,-16.403337,66],[25.002682,16.404405,9.755756,21.501935,-16.365328,66],[24.939818,16.40449,9.725141,21.411054,-16.32666,66],[24.876569,16.40461,9.694446,21.318693,-16.287334,66],[24.812937,16.404763,9.663673,21.224853,-16.247349,66],[24.748921,16.404947,9.632821,21.129532,-16.206708,66],[24.684522,16.405158,9.60189,21.032733,-16.165415,66],[24.619742,16.405395,9.570882,20.934461,-16.123473,66],[24.554582,16.405657,9.539796,20.834722,-16.080887,66],[24.489044,16.405941,9.508634,20.733524,-16.037663,66],[24.423131,16.406246,9.477396,20.630878,-15.993808,66],[24.356845,16.406571,9.446082,20.526794,-15.949329,66],[24.290189,16.406915,9.414695,20.421285,-15.904234,66],[24.223167,16.407276,9.383234,20.314365,-15.858532,66],[24.155782,16.407655,9.351701,20.206048,-15.812232,66],[24.088038,16.40805,9.320096,20.096351,-15.765344,66],[24.019938,16.40846,9.28842,19.98529,-15.717877,66],[23.951487,16.408886,9.256675,19.872883,-15.669842,66],[23.882688,16.409327,9.224862,19.759146,-15.62125,66],[23.813546,16.409782,9.192982,19.6441,-15.572112,66],[23.744066,16.410251,9.161035,19.527762,-15.522438,66],[23.674251,16.410733,9.129023,19.410153,-15.472241,66],[23.604107,16.41123,9.096948,19.291293,-15.421532,66],[23.533638,16.41174,9.06481,19.1712,-15.370321,66],[23.462848,16.412263,9.03261,19.049896,-15.318623,66],[23.391743,16.412799,9.000349,18.927401,-15.266447,66],[23.320326,16.413348,8.96803,18.803736,-15.213807,66],[23.248604,16.41391,8.935652,18.678922,-15.160715,66],[23.17658,16.414484,8.903218,18.552979,-15.107181,66],[23.104259,16.415072,8.870728,18.42593,-15.05322,66],[23.031647,16.415672,8.838183,18.297794,-14.998843,66],[22.958747,16.416285,8.805586,18.168593,-14.944061,66],[22.885566,16.416911,8.772936,18.038349,-14.888889,66],[22.812107,16.417549,8.740235,17.907082,-14.833337,66],[22.738376,16.418199,8.707485,17.774815,-14.777418,66],[22.664378,16.418863,8.674687,17.641568,-14.721145,66],[22.590117,16.419538,8.641841,17.507362,-14.66453,66],[22.515598,16.420226,8.608949,17.37222,-14.607585,66],[22.440826,16.420927,8.576012,17.236163,-14.550323,66],[22.365807,16.42164,8.543032,17.099212,-14.492755,66],[22.290544,16.422366,8.51001,16.961388,-14.434895,66],[22.215044,16.423103,8.476946,16.822714,-14.376755,66],[22.13931,16.423854,8.443842,16.683209,-14.318347,66],[22.063347,16.424616,8.4107,16.542897,-14.259683,66],[21.987162,16.425391,8.37752,16.401798,-14.200776,66],[21.910757,16.426178,8.344304,16.259934,-14.141638,66],[21.834139,16.426978,8.311053,16.117327,-14.082282,66],[21.757313,16.42779,8.277768,15.973997,-14.02272,66],[21.680282,16.428614,8.24445,15.829966,-13.962965,66],[21.603053,16.42945,8.211101,15.685256,-13.903028,66],[21.525629,16.430299,8.177721,15.539888,-13.842923,66],[21.448016,16.43116,8.144313,15.393883,-13.782661,66],[21.370219,16.432033,8.110877,15.247264,-13.722255,66],[21.292243,16.432918,8.077414,15.100052,-13.661717,66],[21.214092,16.433816,8.043926,14.952267,-13.60106,66],[21.135771,16.434725,8.010413,14.803932,-13.540297,66],[21.057286,16.435647,7.976878,14.655067,-13.479438,66],[20.978641,16.436581,7.943321,14.505695,-13.418498,66],[20.899841,16.437527,7.909743,14.355837,-13.357488,66],[20.820891,16.438485,7.876147,14.205515,-13.296421,66],[20.741796,16.439456,7.842532,14.054749,-13.235308,66],[20.662561,16.440438,7.8089,13.903561,-13.174163,66],[20.58319,16.441432,7.775252,13.751973,-13.112998,66],[20.503689,16.442439,7.74159,13.600006,-13.051825,66],[20.424063,16.443457,7.707915,13.447681,-12.990657,66],[20.344315,16.444487,7.674227,13.295021,-12.929506,66],[20.264453,16.44553,7.640529,13.142047,-12.868384,66],[20.184479,16.446584,7.606821,12.988779,-12.807303,66],[20.104399,16.44765,7.573105,12.83524,-12.746277,66],[20.024218,16.448729,7.539382,12.68145,-12.685318,66],[19.943942,16.449819,7.505653,12.527432,-12.624437,66],[19.863573,16.450921,7.471918,12.373207,-12.563647,66],[19.783119,16.452035,7.438181,12.218797,-12.502962,66],[19.702583,16.45316,7.404441,12.064222,-12.442392,66],[19.621971,16.454298,7.3707,11.909504,-12.381951,66],[19.541286,16.455448,7.336959,11.754665,-12.32165,66],[19.460536,16.456609,7.303219,11.599726,-12.261503,66],[19.379723,16.457782,7.269482,11.444709,-12.201521,66],[19.298853,16.458967,7.235748,11.289634,-12.141718,66],[19.217931,16.460163,7.20202,11.134525,-12.082104,66],[19.136962,16.461372,7.168297,10.979401,-12.022694,66],[19.055951,16.462592,7.134582,10.824285,-11.963498,66],[18.974902,16.463824,7.100876,10.669198,-11.904531,66],[18.893821,16.465067,7.067179,10.514161,-11.845803,66],[18.812712,16.466323,7.033494,10.359196,-11.787327,66],[18.73158,16.46759,6.99982,10.204324,-11.729116,66],[18.650431,16.468868,6.96616,10.049567,-11.671182,66],[18.569269,16.470158,6.932515,9.894947,-11.613538,66],[18.488099,16.47146,6.898885,9.740484,-11.556195,66],[18.406925,16.472774,6.865273,9.5862,-11.499166,66],[18.325754,16.474099,6.831679,9.432117,-11.442465,66],[18.244589,16.475435,6.798104,9.278256,-11.386102,66],[18.163435,16.476784,6.76455,9.124638,-11.33009,66],[18.082298,16.478143,6.731018,8.971285,-11.274443,66],[18.001183,16.479514,6.697509,8.818219,-11.219171,66],[17.920094,16.480897,6.664025,8.665461,-11.164288,66],[17.839035,16.482291,6.630566,8.513033,-11.109806,66],[17.758013,16.483697,6.597134,8.360955,-11.055737,66],[17.677032,16.485114,6.563729,8.209249,-11.002094,66],[17.596097,16.486543,6.530354,8.057937,-10.948889,66],[17.515213,16.487983,6.49701,7.907041,-10.896135,66],[17.434384,16.489434,6.463697,7.756581,-10.843843,66],[17.353615,16.490897,6.430417,7.606579,-10.792026,66],[17.272912,16.492371,6.39717,7.457057,-10.740697,66],[17.19228,16.493857,6.36396,7.308036,-10.689869,66],[17.111722,16.495354,6.330785,7.159538,-10.639552,66],[17.031245,16.496862,6.297648,7.011583,-10.58976,66],[16.950853,16.498381,6.264551,6.864194,-10.540506,66],[16.87055,16.499912,6.231493,6.717392,-10.491801,66],[16.790343,16.501454,6.198477,6.571199,-10.443658,66],[16.710235,16.503008,6.165503,6.425635,-10.396089,66],[16.630232,16.504572,6.132573,6.280722,-10.349107,66],[16.550338,16.506148,6.099687,6.136482,-10.302724,66],[16.470559,16.507736,6.066848,5.992937,-10.256952,66],[16.390898,16.509334,6.034057,5.850106,-10.211804,66],[16.311362,16.510944,6.001314,5.708012,-10.167292,66],[16.231955,16.512565,5.968621,5.566676,-10.123429,66],[16.152682,16.514197,5.935978,5.42612,-10.080227,66],[16.073547,16.515841,5.903388,5.286364,-10.037698,66],[15.994556,16.517497,5.870852,5.14743,-9.995855,66],[15.915713,16.519164,5.83837,5.009339,-9.954709,66],[15.837023,16.520842,5.805943,4.872111,-9.914274,66],[15.758492,16.522533,5.773574,4.735769,-9.874561,66],[15.680123,16.524235,5.741263,4.600331,-9.835583,66],[15.601921,16.52595,5.709011,4.46582,-9.797352,66],[15.523891,16.527677,5.67682,4.332255,-9.75988,66],[15.446039,16.529417,5.64469,4.199657,-9.72318,66],[15.368367,16.531171,5.612624,4.068044,-9.687263,66],[15.290881,16.532938,5.580621,3.937438,-9.652141,66],[15.213586,16.53472,5.548683,3.807857,-9.617827,66],[15.136485,16.536518,5.516811,3.679319,-9.584333,66],[15.059583,16.538331,5.485007,3.551843,-9.551669,66],[14.982883,16.540162,5.453271,3.425445,-9.519849,66],[14.906391,16.542011,5.421604,3.300144,-9.488882,66],[14.830109,16.543881,5.390007,3.175955,-9.458782,66],[14.754042,16.545773,5.358482,3.052892,-9.429558,66],[14.678192,16.547688,5.327028,2.930971,-9.401223,66],[14.602564,16.54963,5.295648,2.810203,-9.373786,66],[14.527159,16.5516,5.264341,2.690601,-9.347259,66],[14.451981,16.553603,5.233109,2.572174,-9.321651,66],[14.377031,16.555641,5.201952,2.454931,-9.296973,66],[14.302313,16.557718,5.170871,2.33888,-9.273234,66],[14.227827,16.55984,5.139866,2.224024,-9.250443,66],[14.153575,16.56201,5.108937,2.110368,-9.22861,66],[14.079558,16.564235,5.078086,1.997912,-9.207741,66],[14.005776,16.566519,5.047312,1.886656,-9.187847,66],[13.932229,16.568871,5.016616,1.776595,-9.168932,66],[13.858916,16.571297,4.985997,1.667724,-9.151006,66],[13.785837,16.573805,4.955455,1.560034,-9.134072,66],[13.71299,16.576404,4.924991,1.453514,-9.118138,66],[13.640373,16.579102,4.894603,1.34815,-9.103207,66],[13.567983,16.581911,4.864292,1.243926,-9.089284,66],[13.495817,16.584839,4.834057,1.140822,-9.076372,66],[13.423871,16.587899,4.803897,1.038817,-9.064474,66],[13.352141,16.591102,4.773812,.937886,-9.053592,66],[13.280623,16.59446,4.743801,.838002,-9.043726,66],[13.20931,16.597986,4.713862,.739135,-9.034877,66],[13.138198,16.601693,4.683994,.641254,-9.027044,66],[13.067279,16.605595,4.654197,.544325,-9.020227,66],[12.996548,16.609705,4.624469,.448312,-9.014422,66],[12.925998,16.614039,4.594808,.353178,-9.009627,66],[12.855621,16.61861,4.565213,.258882,-9.005838,66],[12.785411,16.623432,4.535683,.165386,-9.00305,66],[12.715358,16.628521,4.506215,.072647,-9.001259,66],[12.645455,16.633891,4.476809,-.019377,-9.000458,66],[12.575695,16.639555,4.447463,-.110727,-9.00064,66],[12.50607,16.645529,4.418174,-.201447,-9.001799,66],[12.43657,16.651825,4.388942,-.291578,-9.003927,66],[12.367189,16.658457,4.359764,-.381163,-9.007015,66],[12.297919,16.665438,4.330638,-.470243,-9.011054,66],[12.228752,16.672779,4.301564,-.558858,-9.016035,66],[12.15968,16.680493,4.272539,-.647046,-9.021948,66],[12.090697,16.68859,4.243562,-.734846,-9.028784,66],[12.021795,16.697081,4.214631,-.822294,-9.03653,66],[11.952968,16.705974,4.185745,-.909423,-9.045178,66],[11.88421,16.715279,4.156902,-.996267,-9.054715,66],[11.815516,16.725004,4.128101,-1.082854,-9.065131,66],[11.746879,16.735154,4.099341,-1.169213,-9.076414,66],[11.678295,16.745736,4.07062,-1.25537,-9.088553,66],[11.609759,16.756756,4.041937,-1.341349,-9.101536,66],[11.541267,16.768218,4.013292,-1.427172,-9.11535,66],[11.472815,16.780125,3.984682,-1.512856,-9.129986,66],[11.404401,16.79248,3.956109,-1.598421,-9.14543,66],[11.33602,16.805286,3.927569,-1.68388,-9.161671,66],[11.267671,16.818543,3.899064,-1.769247,-9.178697,66],[11.199352,16.832252,3.870591,-1.854532,-9.196497,66],[11.13106,16.846413,3.842151,-1.939746,-9.215058,66],[11.062795,16.861025,3.813743,-2.024895,-9.234368,66],[10.994554,16.876088,3.785366,-2.109986,-9.254417,66],[10.926338,16.891599,3.757021,-2.195022,-9.275192,66],[10.858146,16.907556,3.728706,-2.280007,-9.296682,66],[10.789976,16.923957,3.700421,-2.364942,-9.318875,66],[10.72183,16.940799,3.672166,-2.449829,-9.34176,66],[10.653707,16.958077,3.643941,-2.534666,-9.365325,66],[10.585607,16.975789,3.615746,-2.619452,-9.389559,66],[10.517532,16.99393,3.58758,-2.704186,-9.414449,66],[10.44948,17.012496,3.559443,-2.788863,-9.439986,66],[10.381454,17.031483,3.531336,-2.873481,-9.466158,66],[10.313454,17.050886,3.503257,-2.958035,-9.492952,66],[10.24548,17.0707,3.475208,-3.04252,-9.520359,66],[10.177534,17.090921,3.447187,-3.126932,-9.548366,66],[10.109617,17.111542,3.419195,-3.211264,-9.576963,66],[10.04173,17.132559,3.391232,-3.295512,-9.606138,66],[9.973874,17.153967,3.363297,-3.379668,-9.63588,66],[9.90605,17.17576,3.335392,-3.463728,-9.666178,66],[9.838259,17.197933,3.307515,-3.547683,-9.697021,66],[9.770503,17.22048,3.279666,-3.631528,-9.728397,66],[9.702783,17.243396,3.251847,-3.715256,-9.760295,66],[9.635101,17.266675,3.224056,-3.79886,-9.792705,66],[9.567457,17.290312,3.196294,-3.882333,-9.825615,66],[9.499853,17.314301,3.16856,-3.965668,-9.859014,66],[9.43229,17.338636,3.140856,-4.048857,-9.892891,66],[9.36477,17.363312,3.11318,-4.131895,-9.927234,66],[9.297294,17.388324,3.085532,-4.214772,-9.962034,66],[9.229864,17.413665,3.057914,-4.297483,-9.997277,66],[9.16248,17.439329,3.030324,-4.38002,-10.032954,66],[9.095144,17.465312,3.002763,-4.462376,-10.069053,66],[9.027858,17.491607,2.975231,-4.544544,-10.105563,66],[8.960623,17.518209,2.947728,-4.626515,-10.142474,66],[8.893441,17.545112,2.920253,-4.708284,-10.179773,66],[8.826312,17.57231,2.892808,-4.789842,-10.21745,66],[8.759238,17.599799,2.865391,-4.871182,-10.255493,66],[8.692221,17.627571,2.838003,-4.952298,-10.293893,66],[8.625261,17.655621,2.810644,-5.033181,-10.332636,66],[8.558361,17.683944,2.783314,-5.113824,-10.371713,66],[8.491522,17.712534,2.756013,-5.194221,-10.411112,66],[8.424745,17.741385,2.728741,-5.274363,-10.450823,66],[8.358031,17.770492,2.701498,-5.354244,-10.490833,66],[8.291382,17.799848,2.674284,-5.433855,-10.531132,66],[8.224799,17.829448,2.647099,-5.513191,-10.571709,66],[8.158284,17.859287,2.619943,-5.592243,-10.612553,66],[8.091838,17.889359,2.592817,-5.671003,-10.653652,66],[8.025463,17.919657,2.565719,-5.749466,-10.694995,66],[7.959159,17.950177,2.53865,-5.827623,-10.736572,66],[7.892929,17.980913,2.511611,-5.905467,-10.778371,66],[7.826773,18.011858,2.4846,-5.982991,-10.820382,66],[7.760693,18.043008,2.457619,-6.060188,-10.862592,66],[7.694691,18.074356,2.430667,-6.13705,-10.904991,66],[7.628768,18.105897,2.403744,-6.213569,-10.947568,66],[7.562924,18.137625,2.37685,-6.289739,-10.990312,66],[7.497163,18.169534,2.349986,-6.365552,-11.033211,66],[7.431484,18.20162,2.323151,-6.441001,-11.076254,66],[7.36589,18.233875,2.296345,-6.516079,-11.119431,66],[7.300382,18.266295,2.269568,-6.590778,-11.162731,66],[7.23496,18.298873,2.242821,-6.66509,-11.206141,66],[7.169628,18.331604,2.216103,-6.73901,-11.249651,66],[7.104385,18.364482,2.189415,-6.812528,-11.29325,66],[7.039234,18.397502,2.162755,-6.885639,-11.336927,66],[6.974175,18.430658,2.136126,-6.958334,-11.380671,66],[6.909211,18.463944,2.109525,-7.030606,-11.42447,66],[6.844342,18.497354,2.082954,-7.102448,-11.468314,66],[6.77957,18.530883,2.056413,-7.173853,-11.512191,66],[6.714897,18.564525,2.0299,-7.244813,-11.55609,66],[6.650323,18.598275,2.003418,-7.315322,-11.6,66],[6.58585,18.632126,1.976965,-7.38537,-11.64391,66],[6.52148,18.666073,1.950541,-7.454953,-11.687809,66],[6.457214,18.70011,1.924147,-7.524061,-11.731686,66],[6.393053,18.734232,1.897783,-7.592688,-11.77553,66],[6.328999,18.768433,1.871448,-7.660826,-11.819329,66],[6.265053,18.802707,1.845142,-7.728469,-11.863073,66],[6.201216,18.837048,1.818867,-7.795608,-11.90675,66],[6.13749,18.871451,1.79262,-7.862236,-11.950349,66],[6.073877,18.905911,1.766404,-7.928347,-11.993859,66],[6.010377,18.94042,1.740217,-7.993932,-12.037269,66],[5.946992,18.974974,1.71406,-8.058985,-12.080569,66],[5.883724,19.009567,1.687933,-8.123498,-12.123746,66],[5.820574,19.044194,1.661835,-8.187464,-12.166789,66],[5.757543,19.078848,1.635767,-8.250875,-12.209688,66],[5.694632,19.113524,1.609729,-8.313724,-12.252432,66],[5.631844,19.148216,1.583721,-8.376005,-12.295009,66],[5.569179,19.182918,1.557742,-8.437708,-12.337408,66],[5.506639,19.217626,1.531793,-8.498828,-12.379618,66],[5.444225,19.252332,1.505874,-8.559357,-12.421629,66],[5.381939,19.287032,1.479985,-8.619287,-12.463428,66],[5.319781,19.321719,1.454126,-8.678612,-12.505005,66],[5.257755,19.356389,1.428297,-8.737323,-12.546348,66],[5.19586,19.391035,1.402497,-8.795414,-12.587447,66],[5.134098,19.425651,1.376728,-8.852877,-12.628291,66],[5.07247,19.460232,1.350988,-8.909705,-12.668868,66],[5.010979,19.494773,1.325279,-8.965891,-12.709167,66],[4.949625,19.529267,1.299599,-9.021427,-12.749177,66],[4.88841,19.563708,1.273949,-9.076306,-12.788888,66],[4.827335,19.598092,1.24833,-9.130521,-12.828287,66],[4.766402,19.632413,1.22274,-9.184064,-12.867364,66],[4.705611,19.666664,1.197181,-9.236927,-12.906107,66],[4.644965,19.700839,1.171652,-9.289105,-12.944507,66],[4.584465,19.734935,1.146152,-9.340589,-12.98255,66],[4.524112,19.768944,1.120683,-9.391372,-13.020227,66],[4.463907,19.80286,1.095244,-9.441446,-13.057526,66],[4.403852,19.836679,1.069835,-9.490805,-13.094437,66],[4.343949,19.870395,1.044456,-9.539441,-13.130947,66],[4.284198,19.904001,1.019108,-9.587347,-13.167046,66],[4.224602,19.937493,.99379,-9.634515,-13.202723,66],[4.165161,19.970864,.968502,-9.680939,-13.237967,66],[4.105876,20.004109,.943244,-9.72661,-13.272766,66],[4.04675,20.037222,.918016,-9.771521,-13.30711,66],[3.987784,20.070197,.892819,-9.815666,-13.340987,66],[3.928979,20.103029,.867652,-9.859036,-13.374386,66],[3.870336,20.135713,.842515,-9.901625,-13.407297,66],[3.811857,20.168241,.817408,-9.943424,-13.439708,66],[3.753543,20.20061,.792332,-9.984428,-13.471608,66],[3.695396,20.232813,.767286,-10.024628,-13.502986,66],[3.637416,20.264845,.74227,-10.064018,-13.533831,66],[3.579606,20.2967,.717285,-10.102589,-13.564132,66],[3.521967,20.328373,.69233,-10.140334,-13.593879,66],[3.464499,20.359858,.667405,-10.177247,-13.623059,66],[3.407205,20.391151,.64251,-10.21332,-13.651662,66],[3.350085,20.422244,.617645,-10.248545,-13.679678,66],[3.293141,20.453134,.59281,-10.282915,-13.707095,66],[3.236374,20.483816,.568006,-10.316423,-13.733903,66],[3.179786,20.514283,.543231,-10.349062,-13.760091,66],[3.123377,20.544532,.518485,-10.380823,-13.785648,66],[3.067149,20.574557,.49377,-10.411701,-13.810564,66],[3.011103,20.604354,.469083,-10.441687,-13.834828,66],[2.95524,20.633919,.444426,-10.470775,-13.85843,66],[2.899561,20.663246,.419798,-10.498956,-13.881361,66],[2.844067,20.692333,.395198,-10.526225,-13.903609,66],[2.788759,20.721176,.370627,-10.552572,-13.925166,66],[2.733638,20.749771,.346083,-10.577992,-13.946021,66],[2.678705,20.778115,.321566,-10.602477,-13.966165,66],[2.62396,20.806205,.297077,-10.62602,-13.98559,66],[2.569403,20.83404,.272613,-10.648614,-14.004285,66],[2.515037,20.861617,.248175,-10.670252,-14.022244,66],[2.46086,20.888934,.223762,-10.690926,-14.039457,66],[2.406873,20.915992,.199372,-10.710631,-14.055916,66],[2.353076,20.942789,.175006,-10.729358,-14.071615,66],[2.29947,20.969326,.150661,-10.747102,-14.086546,66],[2.246053,20.995602,.126337,-10.763856,-14.100703,66],[2.192827,21.021621,.102033,-10.779614,-14.11408,66],[2.13979,21.047383,.077747,-10.794369,-14.126671,66],[2.086942,21.072891,.053478,-10.808116,-14.138471,66],[2.034282,21.098149,.029224,-10.820848,-14.149476,66],[1.98181,21.12316,.004985,-10.83256,-14.159682,66],[1.929524,21.147928,-.019243,-10.843247,-14.169085,66],[1.877423,21.172459,-.043461,-10.852904,-14.177684,66],[1.825505,21.196759,-.06767,-10.861527,-14.185475,66],[1.77377,21.220833,-.091872,-10.86911,-14.192458,66],[1.722216,21.244688,-.11607,-10.87565,-14.198631,66],[1.67084,21.268332,-.140266,-10.881144,-14.203995,66],[1.619641,21.291773,-.16446,-10.885589,-14.208549,66],[1.568617,21.315018,-.188656,-10.888981,-14.212296,66],[1.517766,21.338077,-.212856,-10.89132,-14.215236,66],[1.467085,21.360958,-.237062,-10.892603,-14.217372,66],[1.416572,21.38367,-.261275,-10.892829,-14.218706,66],[1.366225,21.406222,-.285498,-10.891997,-14.219242,66],[1.316042,21.428625,-.309732,-10.890109,-14.218983,66],[1.26602,21.450887,-.33398,-10.887165,-14.217934,66],[1.216156,21.473018,-.358244,-10.883165,-14.216098,66],[1.166448,21.495028,-.382524,-10.878112,-14.213482,66],[1.116893,21.516924,-.406823,-10.872008,-14.210091,66],[1.06749,21.538717,-.431143,-10.864857,-14.205929,66],[1.018235,21.560415,-.455484,-10.856661,-14.201003,66],[.969126,21.582027,-.479848,-10.847426,-14.19532,66],[.920162,21.603561,-.504236,-10.837156,-14.188885,66],[.871338,21.625023,-.528649,-10.825857,-14.181705,66],[.822654,21.646422,-.553087,-10.813533,-14.173787,66],[.774108,21.667765,-.577552,-10.800193,-14.165137,66],[.725696,21.689057,-.602043,-10.785844,-14.155763,66],[.677418,21.710304,-.626562,-10.770491,-14.14567,66],[.629272,21.731512,-.651108,-10.754145,-14.134868,66],[.581255,21.752685,-.675681,-10.736812,-14.123361,66],[.533366,21.773829,-.700282,-10.718503,-14.111157,66],[.485603,21.794946,-.724909,-10.699225,-14.098264,66],[.437966,21.81604,-.749563,-10.67899,-14.084687,66],[.390452,21.837114,-.774243,-10.657806,-14.070434,66],[.343061,21.85817,-.798948,-10.635685,-14.055512,66],[.29579,21.879211,-.823677,-10.612636,-14.039928,66],[.24864,21.900237,-.848431,-10.58867,-14.023687,66],[.201608,21.921251,-.873206,-10.5638,-14.006798,66],[.154694,21.942253,-.898003,-10.538035,-13.989266,66],[.107898,21.963244,-.922821,-10.511387,-13.971097,66],[.061217,21.984224,-.947657,-10.483869,-13.9523,66],[.014652,22.005193,-.972511,-10.455491,-13.932879,66],[-.031798,22.026151,-.997382,-10.426266,-13.912841,66],[-.078135,22.047097,-1.022267,-10.396206,-13.892193,66],[-.124359,22.068032,-1.047166,-10.365323,-13.870941,66],[-.17047,22.088954,-1.072077,-10.333628,-13.849092,66],[-.216469,22.109862,-1.096998,-10.301135,-13.82665,66],[-.262357,22.130756,-1.121927,-10.267856,-13.803623,66],[-.308135,22.151633,-1.146864,-10.233804,-13.780017,66],[-.353802,22.172494,-1.171806,-10.19899,-13.755838,66],[-.399359,22.193336,-1.196751,-10.163427,-13.731091,66],[-.444807,22.214158,-1.221699,-10.127128,-13.705784,66],[-.490147,22.234959,-1.246646,-10.090105,-13.679922,66],[-.535379,22.255737,-1.271593,-10.052371,-13.653511,66],[-.580502,22.27649,-1.296536,-10.013939,-13.626557,66],[-.625519,22.297218,-1.321474,-9.974822,-13.599066,66],[-.670429,22.317918,-1.346405,-9.935031,-13.571044,66],[-.715233,22.338589,-1.371328,-9.89458,-13.542498,66],[-.75993,22.359228,-1.39624,-9.853481,-13.513433,66],[-.804523,22.379835,-1.421141,-9.811746,-13.483855,66],[-.84901,22.400408,-1.446027,-9.76939,-13.45377,66],[-.893394,22.420945,-1.470898,-9.726424,-13.423185,66],[-.937673,22.441444,-1.495752,-9.682861,-13.392105,66],[-.981848,22.461903,-1.520586,-9.638714,-13.360536,66],[-1.025921,22.482321,-1.5454,-9.593995,-13.328484,66],[-1.06989,22.502697,-1.57019,-9.548717,-13.295955,66],[-1.113758,22.523027,-1.594956,-9.502893,-13.262956,66],[-1.157524,22.543311,-1.619696,-9.456536,-13.229491,66],[-1.201188,22.563547,-1.644407,-9.409658,-13.195568,66],[-1.244751,22.583732,-1.669089,-9.362272,-13.161192,66],[-1.288214,22.603866,-1.693739,-9.31439,-13.126369,66],[-1.331577,22.623947,-1.718355,-9.266026,-13.091105,66],[-1.374841,22.643972,-1.742936,-9.217192,-13.055406,66],[-1.418005,22.663941,-1.76748,-9.167901,-13.019278,66],[-1.46107,22.68385,-1.791986,-9.118165,-12.982726,66],[-1.504038,22.703699,-1.81645,-9.067998,-12.945758,66],[-1.546907,22.723486,-1.840872,-9.017411,-12.908379,66],[-1.589679,22.743209,-1.86525,-8.966418,-12.870595,66],[-1.632354,22.762866,-1.889581,-8.915032,-12.832411,66],[-1.674933,22.782456,-1.913865,-8.863264,-12.793835,66],[-1.717415,22.801976,-1.938099,-8.811129,-12.754871,66],[-1.759802,22.821425,-1.962282,-8.758637,-12.715526,66],[-1.802094,22.840802,-1.986411,-8.705803,-12.675806,66],[-1.844291,22.860104,-2.010486,-8.652639,-12.635717,66],[-1.886393,22.879329,-2.034503,-8.599158,-12.595264,66],[-1.928402,22.898477,-2.058462,-8.545371,-12.554454,66],[-1.970317,22.917545,-2.082361,-8.491293,-12.513293,66],[-2.01214,22.936531,-2.106198,-8.436936,-12.471787,66],[-2.053869,22.955434,-2.12997,-8.382312,-12.429941,66],[-2.095507,22.974252,-2.153677,-8.327434,-12.387762,66],[-2.137053,22.992983,-2.177316,-8.272315,-12.345255,66],[-2.178508,23.011625,-2.200886,-8.216968,-12.302427,66],[-2.219872,23.030178,-2.224385,-8.161404,-12.259284,66],[-2.261145,23.048638,-2.24781,-8.105638,-12.215831,66],[-2.302329,23.067004,-2.271162,-8.049682,-12.172075,66],[-2.343423,23.085275,-2.294436,-7.993548,-12.128021,66],[-2.384428,23.103448,-2.317632,-7.937249,-12.083676,66],[-2.425345,23.121522,-2.340748,-7.880798,-12.039045,66],[-2.466173,23.139496,-2.363783,-7.824207,-11.994134,66],[-2.506914,23.157366,-2.386733,-7.76749,-11.94895,66],[-2.547568,23.175133,-2.409598,-7.710659,-11.903499,66],[-2.588134,23.192793,-2.432376,-7.653726,-11.857786,66],[-2.628615,23.210345,-2.455065,-7.596705,-11.811817,66],[-2.669009,23.227788,-2.477663,-7.539608,-11.765598,66],[-2.709318,23.24512,-2.500168,-7.482447,-11.719136,66],[-2.749542,23.262338,-2.522579,-7.425236,-11.672436,66],[-2.789681,23.279441,-2.544894,-7.367988,-11.625504,66],[-2.829736,23.296428,-2.56711,-7.310714,-11.578347,66],[-2.869707,23.313296,-2.589227,-7.253428,-11.530969,66],[-2.909595,23.330045,-2.611242,-7.196142,-11.483378,66],[-2.9494,23.346671,-2.633154,-7.138869,-11.435579,66],[-2.989122,23.363173,-2.654961,-7.081623,-11.387579,66],[-3.028763,23.379551,-2.676661,-7.024414,-11.339382,66],[-3.068322,23.395801,-2.698252,-6.967257,-11.290995,66],[-3.1078,23.411922,-2.719732,-6.910163,-11.242425,66],[-3.147197,23.427912,-2.7411,-6.853147,-11.193677,66],[-3.186514,23.44377,-2.762354,-6.796219,-11.144756,66],[-3.225751,23.459494,-2.783492,-6.739394,-11.09567,66],[-3.264909,23.475082,-2.804512,-6.682683,-11.046423,66],[-3.303988,23.490532,-2.825413,-6.6261,-10.997023,66],[-3.342989,23.505843,-2.846192,-6.569657,-10.947474,66],[-3.381911,23.521012,-2.866848,-6.513366,-10.897784,66],[-3.420756,23.536039,-2.88738,-6.457242,-10.847957,66],[-3.459524,23.550921,-2.907785,-6.401295,-10.798,66],[-3.498215,23.565656,-2.928061,-6.34554,-10.747919,66],[-3.536829,23.580243,-2.948207,-6.289988,-10.697719,66],[-3.575368,23.594681,-2.968221,-6.234652,-10.647407,66],[-3.613832,23.608966,-2.988101,-6.179545,-10.596988,66],[-3.652221,23.623099,-3.007846,-6.12468,-10.546468,66],[-3.690535,23.637076,-3.027454,-6.070068,-10.495854,66],[-3.728775,23.650896,-3.046922,-6.015724,-10.44515,66],[-3.766941,23.664557,-3.06625,-5.961659,-10.394363,66],[-3.805034,23.678059,-3.085435,-5.907886,-10.343498,66],[-3.843055,23.691398,-3.104475,-5.854417,-10.29256,66],[-3.881003,23.704574,-3.12337,-5.801265,-10.241556,66],[-3.91888,23.717584,-3.142117,-5.748442,-10.190491,66],[-3.956685,23.730428,-3.160715,-5.695961,-10.139369,66],[-3.994419,23.743103,-3.179161,-5.643833,-10.088196,66],[-4.032082,23.755607,-3.197455,-5.592071,-10.036977,66],[-4.069676,23.76794,-3.215595,-5.540687,-9.985716,66],[-4.1072,23.7801,-3.23358,-5.489692,-9.934418,66],[-4.144655,23.792085,-3.251407,-5.439099,-9.883086,66],[-4.182041,23.803894,-3.269075,-5.388918,-9.831725,66],[-4.219359,23.815526,-3.286584,-5.339161,-9.780338,66],[-4.256609,23.826979,-3.303931,-5.289838,-9.728927,66],[-4.293792,23.838253,-3.321117,-5.240961,-9.677494,66],[-4.330908,23.849345,-3.338138,-5.19254,-9.626042,66],[-4.367958,23.860255,-3.354996,-5.144584,-9.574571,66],[-4.404942,23.870983,-3.371688,-5.097102,-9.523082,66],[-4.441861,23.881528,-3.388214,-5.050105,-9.471574,66],[-4.478715,23.891888,-3.404575,-5.0036,-9.420045,66],[-4.515505,23.902064,-3.420768,-4.957595,-9.368493,66],[-4.55223,23.912056,-3.436795,-4.912096,-9.316913,66],[-4.588893,23.921862,-3.452654,-4.867111,-9.265303,66],[-4.625493,23.931485,-3.468348,-4.822645,-9.213654,66],[-4.66203,23.940923,-3.483875,-4.778703,-9.161961,66],[-4.698506,23.950178,-3.499237,-4.735289,-9.110214,66],[-4.734921,23.95925,-3.514434,-4.692405,-9.058403,66],[-4.771275,23.968141,-3.529469,-4.650054,-9.006517,66],[-4.807569,23.976852,-3.544342,-4.608236,-8.954543,66],[-4.843803,23.985385,-3.559055,-4.566952,-8.902465,66],[-4.879979,23.993742,-3.573611,-4.5262,-8.850267,66],[-4.916096,24.001924,-3.588012,-4.485978,-8.797933,66],[-4.952156,24.009935,-3.60226,-4.446283,-8.745443,66],[-4.988158,24.017778,-3.616359,-4.407109,-8.692776,66],[-5.024103,24.025454,-3.630311,-4.368452,-8.63991,66],[-5.059992,24.032969,-3.644121,-4.330305,-8.586822,66],[-5.095826,24.040325,-3.657792,-4.292659,-8.533489,66],[-5.131604,24.047527,-3.671327,-4.255506,-8.479884,66],[-5.167327,24.054578,-3.684732,-4.218836,-8.425981,66],[-5.202997,24.061482,-3.69801,-4.182639,-8.371754,66],[-5.238612,24.068245,-3.711166,-4.146902,-8.317176,66],[-5.274174,24.074871,-3.724205,-4.111615,-8.262218,66],[-5.309683,24.081364,-3.737131,-4.076762,-8.206854,66],[-5.345139,24.08773,-3.74995,-4.042332,-8.151055,66],[-5.380543,24.093974,-3.762665,-4.008309,-8.094795,66],[-5.415894,24.1001,-3.775282,-3.97468,-8.038048,66],[-5.451194,24.106114,-3.787806,-3.941431,-7.980786,66],[-5.486442,24.11202,-3.800241,-3.908545,-7.922987,66],[-5.521638,24.117824,-3.812592,-3.876008,-7.864626,66],[-5.556782,24.12353,-3.824863,-3.843806,-7.80568,66],[-5.591875,24.129143,-3.837059,-3.811924,-7.746131,66],[-5.626916,24.134668,-3.849184,-3.780346,-7.685959,66],[-5.661905,24.14011,-3.861241,-3.74906,-7.625146,66],[-5.696843,24.145472,-3.873235,-3.718052,-7.563679,66],[-5.731728,24.150758,-3.885168,-3.687307,-7.501545,66],[-5.766561,24.155974,-3.897044,-3.656813,-7.438732,66],[-5.801341,24.161122,-3.908866,-3.626559,-7.375232,66],[-5.836067,24.166206,-3.920637,-3.596531,-7.31104,66],[-5.870741,24.171229,-3.932357,-3.566721,-7.246151,66],[-5.90536,24.176194,-3.944031,-3.537116,-7.180563,66],[-5.939924,24.181104,-3.955658,-3.507708,-7.114277,66],[-5.974434,24.185962,-3.967241,-3.478487,-7.047296,66],[-6.008887,24.19077,-3.978781,-3.449445,-6.979624,66],[-6.043284,24.195531,-3.990278,-3.420575,-6.911268,66],[-6.077624,24.200245,-4.001734,-3.39187,-6.842236,66],[-6.111906,24.204914,-4.013147,-3.363322,-6.772539,66],[-6.146129,24.209541,-4.02452,-3.334927,-6.702189,66],[-6.180292,24.214127,-4.035851,-3.306679,-6.631199,66],[-6.214396,24.218672,-4.04714,-3.278574,-6.559585,66],[-6.248438,24.223179,-4.058386,-3.250606,-6.487363,66],[-6.282417,24.227646,-4.06959,-3.222773,-6.41455,66],[-6.316334,24.232076,-4.080749,-3.195071,-6.341166,66],[-6.350187,24.236469,-4.091863,-3.167497,-6.26723,66],[-6.383975,24.240826,-4.102932,-3.140048,-6.192763,66],[-6.417697,24.245146,-4.113952,-3.112723,-6.117786,66],[-6.451353,24.24943,-4.124925,-3.085518,-6.042323,66],[-6.48494,24.253679,-4.135847,-3.058433,-5.966395,66],[-6.518459,24.257892,-4.146717,-3.031465,-5.890027,66],[-6.551908,24.262069,-4.157534,-3.004613,-5.813241,66],[-6.585286,24.266212,-4.168296,-2.977877,-5.736064,66],[-6.618592,24.270319,-4.179001,-2.951254,-5.658519,66],[-6.651826,24.27439,-4.189648,-2.924745,-5.580631,66],[-6.684985,24.278426,-4.200235,-2.898347,-5.502426,66],[-6.71807,24.282427,-4.21076,-2.872061,-5.423929,66],[-6.751079,24.286392,-4.22122,-2.845886,-5.345167,66],[-6.784011,24.290321,-4.231615,-2.81982,-5.266164,66],[-6.816864,24.294214,-4.241943,-2.793864,-5.186948,66],[-6.849639,24.29807,-4.2522,-2.768018,-5.107544,66],[-6.882334,24.301891,-4.262386,-2.742279,-5.027979,66],[-6.914947,24.305675,-4.272499,-2.716649,-4.948278,66],[-6.947478,24.309422,-4.282536,-2.691126,-4.868469,66],[-6.979926,24.313132,-4.292496,-2.665711,-4.788577,66],[-7.01229,24.316805,-4.302376,-2.640403,-4.708629,66],[-7.044569,24.320441,-4.312175,-2.6152,-4.628652,66],[-7.076761,24.324039,-4.321891,-2.590104,-4.548673,66],[-7.108865,24.3276,-4.331521,-2.565114,-4.468717,66],[-7.140881,24.331122,-4.341065,-2.540229,-4.388811,66],[-7.172808,24.334606,-4.350519,-2.515449,-4.308982,66],[-7.204644,24.338051,-4.359881,-2.490774,-4.229257,66],[-7.236389,24.341458,-4.369151,-2.466203,-4.149661,66],[-7.268041,24.344826,-4.378325,-2.441736,-4.070223,66],[-7.299599,24.348154,-4.387403,-2.417373,-3.990967,66],[-7.331062,24.351444,-4.396381,-2.393113,-3.911922,66],[-7.36243,24.354693,-4.405258,-2.368956,-3.833113,66],[-7.393701,24.357903,-4.414031,-2.344902,-3.754567,66],[-7.424874,24.361072,-4.4227,-2.32095,-3.67631,66],[-7.455948,24.364201,-4.431262,-2.297101,-3.59837,66],[-7.486922,24.36729,-4.439715,-2.273353,-3.520773,66],[-7.517795,24.370338,-4.448056,-2.249706,-3.443545,66],[-7.548565,24.373345,-4.456285,-2.22616,-3.366714,66],[-7.579233,24.37631,-4.464398,-2.202716,-3.290304,66],[-7.609797,24.379234,-4.472395,-2.179371,-3.214344,66],[-7.640255,24.382117,-4.480273,-2.156127,-3.138858,66],[-7.670608,24.384957,-4.48803,-2.132982,-3.063875,66],[-7.700853,24.387755,-4.495664,-2.109938,-2.98942,66],[-7.730989,24.390511,-4.503174,-2.086992,-2.915519,66],[-7.761017,24.393224,-4.510556,-2.064145,-2.842199,66],[-7.790934,24.395895,-4.517811,-2.041397,-2.769486,66],[-7.820739,24.398522,-4.524935,-2.018748,-2.697405,66],[-7.850433,24.401106,-4.531926,-1.996197,-2.625983,66],[-7.880013,24.403647,-4.538783,-1.973744,-2.555246,66],[-7.909479,24.406144,-4.545505,-1.951388,-2.485218,66],[-7.938829,24.408598,-4.552088,-1.929131,-2.415925,66],[-7.968063,24.411007,-4.558532,-1.90697,-2.347392,66],[-7.99718,24.413373,-4.564835,-1.884908,-2.279643,66],[-8.026179,24.415694,-4.570995,-1.862943,-2.212704,66],[-8.055059,24.41797,-4.577011,-1.841075,-2.146596,66],[-8.083819,24.420202,-4.582881,-1.819306,-2.081345,66],[-8.112459,24.42239,-4.588603,-1.797633,-2.016972,66],[-8.140977,24.424532,-4.594177,-1.776059,-1.953499,66],[-8.169373,24.42663,-4.599601,-1.754584,-1.890948,66],[-8.197646,24.428683,-4.604875,-1.733207,-1.82934,66],[-8.225796,24.430692,-4.609996,-1.711929,-1.768693,66],[-8.253821,24.432655,-4.614965,-1.690751,-1.709026,66],[-8.281722,24.434574,-4.619781,-1.669674,-1.650356,66],[-8.309498,24.436449,-4.624442,-1.648699,-1.5927,66],[-8.337148,24.438279,-4.62895,-1.627826,-1.536072,66],[-8.364673,24.440065,-4.633304,-1.607058,-1.480486,66],[-8.392072,24.441806,-4.637504,-1.586395,-1.425952,66],[-8.419344,24.443505,-4.641551,-1.565838,-1.372481,66],[-8.446491,24.44516,-4.645445,-1.545391,-1.320081,66],[-8.473512,24.446772,-4.649187,-1.525054,-1.268758,66],[-8.500407,24.448342,-4.652778,-1.50483,-1.218516,66],[-8.527177,24.44987,-4.656221,-1.48472,-1.169359,66],[-8.553822,24.451357,-4.659515,-1.464729,-1.121285,66],[-8.580342,24.452803,-4.662665,-1.444857,-1.074293,66],[-8.606739,24.45421,-4.665671,-1.425108,-1.028378,66],[-8.633013,24.455578,-4.668537,-1.405485,-.983534,66],[-8.659165,24.456907,-4.671265,-1.385992,-.939753,66],[-8.685196,24.4582,-4.673859,-1.36663,-.897023,66],[-8.711107,24.459456,-4.676322,-1.347405,-.855333,66],[-8.7369,24.460677,-4.678658,-1.328319,-.814666,66],[-8.762575,24.461864,-4.680871,-1.309375,-.775005,66],[-8.788135,24.463018,-4.682964,-1.290578,-.736333,66],[-8.81358,24.46414,-4.684943,-1.27193,-.698628,66],[-8.838913,24.465231,-4.686811,-1.253437,-.661869,66],[-8.864135,24.466293,-4.688574,-1.2351,-.626032,66],[-8.889248,24.467327,-4.690236,-1.216924,-.591091,66],[-8.914254,24.468334,-4.691801,-1.198912,-.557022,66],[-8.939154,24.469316,-4.693276,-1.181067,-.523797,66],[-8.96395,24.470273,-4.694664,-1.163392,-.491389,66],[-8.988645,24.471207,-4.695972,-1.145891,-.459769,66],[-9.013239,24.472119,-4.697203,-1.128565,-.42891,66],[-9.037736,24.47301,-4.698362,-1.111418,-.398782,66],[-9.062137,24.473882,-4.699455,-1.09445,-.369358,66],[-9.086443,24.474735,-4.700485,-1.077665,-.340609,66],[-9.110657,24.475571,-4.701458,-1.061064,-.312507,66],[-9.134779,24.476391,-4.702378,-1.044648,-.285025,66],[-9.158813,24.477196,-4.703249,-1.028417,-.258137,66],[-9.18276,24.477987,-4.704074,-1.012373,-.231815,66],[-9.20662,24.478765,-4.704858,-.996515,-.206035,66],[-9.230396,24.47953,-4.705605,-.980844,-.180773,66],[-9.254089,24.480283,-4.706317,-.965359,-.156006,66],[-9.277701,24.481026,-4.706998,-.950058,-.131712,66],[-9.301232,24.481759,-4.707651,-.934942,-.107869,66],[-9.324684,24.482482,-4.708278,-.920007,-.084458,66],[-9.348059,24.483197,-4.708882,-.905253,-.06146,66],[-9.371356,24.483903,-4.709465,-.890678,-.038858,66],[-9.394578,24.484601,-4.71003,-.876278,-.016634,66],[-9.417725,24.485292,-4.710577,-.862052,.005226,66],[-9.440797,24.485976,-4.711109,-.847996,.026737,66],[-9.463797,24.486654,-4.711628,-.834107,.047914,66],[-9.486724,24.487325,-4.712134,-.820381,.068768,66],[-9.509579,24.48799,-4.712629,-.806816,.089312,66],[-9.532363,24.488649,-4.713115,-.793407,.109556,66],[-9.555077,24.489302,-4.71359,-.780151,.129511,66],[-9.577721,24.48995,-4.714058,-.767043,.149187,66],[-9.600295,24.490593,-4.714518,-.754079,.168592,66],[-9.6228,24.49123,-4.714971,-.741255,.187736,66],[-9.645237,24.491863,-4.715417,-.728565,.206627,66],[-9.667606,24.49249,-4.715857,-.716007,.225271,66],[-9.689907,24.493113,-4.716291,-.703575,.243677,66],[-9.712141,24.493731,-4.71672,-.691264,.261851,66],[-9.734308,24.494343,-4.717144,-.679069,.279801,66],[-9.756409,24.494952,-4.717563,-.666987,.297532,66],[-9.778443,24.495555,-4.717978,-.655011,.31505,66],[-9.800412,24.496154,-4.718387,-.643137,.332363,66],[-9.822315,24.496747,-4.718793,-.631361,.349474,66],[-9.844152,24.497337,-4.719194,-.619676,.366391,66],[-9.865925,24.497921,-4.719591,-.608079,.383119,66],[-9.887634,24.498501,-4.719983,-.596563,.399663,66],[-9.909278,24.499076,-4.720372,-.585125,.416029,66],[-9.930858,24.499646,-4.720756,-.573759,.432223,66],[-9.952374,24.500212,-4.721137,-.562459,.448248,66],[-9.973827,24.500772,-4.721514,-.551222,.464111,66],[-9.995217,24.501328,-4.721886,-.540041,.479818,66],[-10.016543,24.501879,-4.722255,-.528912,.495372,66],[-10.037808,24.502426,-4.722619,-.51783,.51078,66],[-10.059009,24.502967,-4.72298,-.506789,.526046,66],[-10.080149,24.503504,-4.723337,-.495785,.541176,66],[-10.101227,24.504036,-4.72369,-.484813,.556174,66],[-10.122244,24.504562,-4.724039,-.473867,.571047,66],[-10.143199,24.505084,-4.724384,-.462942,.585798,66],[-10.164094,24.505601,-4.724726,-.452033,.600434,66],[-10.184928,24.506114,-4.725063,-.441135,.614959,66],[-10.205701,24.506621,-4.725396,-.430244,.629378,66],[-10.226414,24.507123,-4.725726,-.419353,.643697,66],[-10.247068,24.50762,-4.726052,-.408458,.65792,66],[-10.267661,24.508112,-4.726374,-.397554,.672053,66],[-10.288196,24.508599,-4.726692,-.386635,.6861,66],[-10.308672,24.509081,-4.727006,-.375697,.700067,66],[-10.329088,24.509558,-4.727316,-.364734,.713959,66],[-10.349447,24.510029,-4.727623,-.353742,.727782,66],[-10.369747,24.510496,-4.727925,-.342715,.741539,66],[-10.389989,24.510957,-4.728224,-.331648,.755236,66],[-10.410174,24.511413,-4.728518,-.320537,.768879,66],[-10.430301,24.511864,-4.728809,-.309375,.782472,66],[-10.450371,24.51231,-4.729096,-.298158,.79602,66],[-10.470385,24.512751,-4.729379,-.286881,.809529,66],[-10.490341,24.513186,-4.729659,-.275538,.823004,66],[-10.510242,24.513616,-4.729934,-.264126,.836449,66],[-10.530087,24.514041,-4.730206,-.252638,.84987,66],[-10.549875,24.51446,-4.730473,-.241069,.863272,66],[-10.569609,24.514874,-4.730737,-.229414,.87666,66],[-10.589287,24.515283,-4.730997,-.217669,.89004,66],[-10.60891,24.515686,-4.731253,-.205828,.903415,66],[-10.628479,24.516084,-4.731505,-.193886,.916792,66],[-10.647993,24.516476,-4.731753,-.181838,.930175,66],[-10.667453,24.516863,-4.731998,-.169679,.943569,66],[-10.68686,24.517245,-4.732238,-.157404,.95698,66],[-10.706213,24.517621,-4.732475,-.145007,.970413,66],[-10.725513,24.517991,-4.732708,-.132484,.983873,66],[-10.744759,24.518356,-4.732937,-.11983,.997364,66],[-10.763953,24.518715,-4.733162,-.107039,1.010892,66],[-10.783095,24.519069,-4.733383,-.094106,1.024463,66],[-10.802184,24.519417,-4.7336,-.081026,1.03808,66],[-10.821222,24.51976,-4.733814,-.067795,1.05175,66],[-10.840208,24.520097,-4.734023,-.054407,1.065477,66],[-10.859142,24.520428,-4.734229,-.040856,1.079266,66],[-10.878026,24.520754,-4.734431,-.027138,1.093123,66],[-10.896859,24.521073,-4.734629,-.013248,1.107053,66],[-10.915641,24.521388,-4.734823,82e-5,1.12106,66],[-10.934373,24.521696,-4.735014,.01507,1.135151,66],[-10.953055,24.521999,-4.7352,.029509,1.149329,66],[-10.971687,24.522295,-4.735383,.044141,1.163601,66],[-10.99027,24.522586,-4.735562,.058972,1.17797,66],[-11.008804,24.522872,-4.735736,.074007,1.192444,66],[-11.027289,24.523151,-4.735908,.089252,1.207026,66],[-11.045726,24.523425,-4.736075,.104712,1.221722,66],[-11.064114,24.523692,-4.736238,.120393,1.236537,66],[-11.082454,24.523954,-4.736398,.136301,1.251477,66],[-11.100746,24.52421,-4.736553,.152441,1.266546,66],[-11.118991,24.52446,-4.736705,.168821,1.281751,66],[-11.137189,24.524703,-4.736853,.185447,1.297097,66],[-11.155339,24.524941,-4.736997,.202326,1.312588,66],[-11.173444,24.525173,-4.737137,.219464,1.328232,66],[-11.191501,24.525399,-4.737273,.236871,1.344033,66],[-11.209513,24.525619,-4.737406,.254553,1.359997,66],[-11.227479,24.525833,-4.737534,.27252,1.376132,66],[-11.245399,24.526041,-4.737659,.290782,1.392441,66],[-11.263274,24.526242,-4.73778,.309349,1.408933,66],[-11.281104,24.526438,-4.737897,.328232,1.425614,66],[-11.298889,24.526628,-4.73801,.347444,1.44249,66],[-11.31663,24.526811,-4.738119,.366999,1.459568,66],[-11.334327,24.526988,-4.738225,.38691,1.476857,66],[-11.35198,24.52716,-4.738326,.407196,1.494364,66],[-11.369589,24.527325,-4.738424,.427873,1.512096,66],[-11.387155,24.527484,-4.738517,.448962,1.530064,66],[-11.404678,24.527637,-4.738607,.470485,1.548274,66],[-11.422158,24.527784,-4.738693,.492466,1.566738,66],[-11.439596,24.527925,-4.738774,.514931,1.585464,66],[-11.456992,24.52806,-4.738852,.537908,1.604464,66],[-11.474346,24.528189,-4.738926,.561431,1.623748,66],[-11.491658,24.528313,-4.738996,.585532,1.643327,66],[-11.508929,24.52843,-4.739062,.610249,1.663215,66],[-11.526159,24.528541,-4.739124,.635623,1.683423,66],[-11.543349,24.528647,-4.739181,.661695,1.703965,66],[-11.560497,24.528747,-4.739235,.688513,1.724855,66],[-11.577606,24.528841,-4.739284,.716126,1.746106,66],[-11.594675,24.528929,-4.73933,.744586,1.767734,66],[-11.611704,24.529012,-4.739371,.773949,1.789754,66],[-11.628694,24.52909,-4.739408,.804273,1.812181,66],[-11.645644,24.529162,-4.73944,.835621,1.835032,66],[-11.662556,24.529229,-4.739469,.868055,1.858322,66],[-11.679429,24.529291,-4.739493,.901643,1.882068,66],[-11.696264,24.529348,-4.739512,.936452,1.906286,66],[-11.713061,24.5294,-4.739527,.972555,1.930993,66],[-11.72982,24.529447,-4.739538,1.010022,1.956205,66],[-11.746541,24.52949,-4.739544,1.048927,1.981938,66],[-11.763224,24.529528,-4.739546,1.089345,2.008207,66],[-11.77987,24.529562,-4.739543,1.131351,2.035029,66],[-11.796479,24.529591,-4.739535,1.175019,2.062416,66],[-11.813051,24.529616,-4.739522,1.220424,2.090383,66],[-11.829586,24.529637,-4.739505,1.267639,2.118943,66],[-11.846084,24.529655,-4.739483,1.316738,2.148108,66],[-11.862545,24.529668,-4.739456,1.367791,2.177887,66],[-11.878969,24.529678,-4.739424,1.420867,2.208292,66],[-11.895357,24.529685,-4.739388,1.476032,2.23933,66],[-11.911709,24.529688,-4.739346,1.533352,2.271008,66],[-11.928023,24.529688,-4.739299,1.592886,2.303331,66],[-11.944301,24.529685,-4.739247,1.654693,2.336303,66],[-11.960543,24.529679,-4.73919,1.718825,2.369926,66],[-11.976748,24.52967,-4.739128,1.785335,2.404202,66],[-11.992915,24.529658,-4.739061,1.854268,2.439129,66],[-12.009047,24.529643,-4.738989,1.925667,2.474705,66],[-12.025141,24.529626,-4.738911,1.99957,2.510925,66],[-12.041198,24.529606,-4.738829,2.076013,2.547785,66],[-12.057218,24.529584,-4.738741,2.155024,2.585275,66],[-12.0732,24.52956,-4.738647,2.236632,2.623389,66],[-12.089145,24.529533,-4.738549,2.320857,2.662115,66],[-12.105052,24.529505,-4.738445,2.40772,2.701442,66],[-12.120921,24.529474,-4.738336,2.497235,2.741357,66],[-12.136752,24.529441,-4.738222,2.589414,2.781846,66],[-12.152545,24.529405,-4.738102,2.684264,2.822893,66],[-12.168299,24.529368,-4.737978,2.781792,2.864482,66],[-12.184014,24.529329,-4.737847,2.881999,2.906595,66],[-12.19969,24.529288,-4.737712,2.984884,2.949213,66],[-12.215327,24.529245,-4.737571,3.090445,2.992318,66],[-12.230924,24.5292,-4.737425,3.198677,3.035889,66],[-12.246481,24.529154,-4.737274,3.309572,3.079906,66],[-12.261998,24.529105,-4.737118,3.42312,3.124346,66],[-12.277474,24.529055,-4.736956,3.539311,3.169187,66],[-12.292909,24.529003,-4.736789,3.658132,3.214408,66],[-12.308304,24.528949,-4.736617,3.779569,3.259984,66],[-12.323656,24.528893,-4.73644,3.903607,3.305893,66],[-12.338967,24.528836,-4.736257,4.03023,3.352111,66],[-12.354237,24.528777,-4.73607,4.159421,3.398613,66],[-12.369463,24.528716,-4.735877,4.291161,3.445376,66],[-12.384647,24.528653,-4.735679,4.425434,3.492373,66],[-12.399788,24.528589,-4.735476,4.562218,3.539582,66],[-12.414886,24.528522,-4.735268,4.701496,3.586976,66],[-12.42994,24.528455,-4.735055,4.843246,3.634531,66],[-12.44495,24.528385,-4.734836,4.987448,3.682222,66],[-12.459916,24.528314,-4.734613,5.134081,3.730023,66],[-12.474837,24.528241,-4.734385,5.283125,3.777908,66],[-12.489713,24.528166,-4.734151,5.434559,3.825853,66],[-12.504544,24.52809,-4.733913,5.588361,3.873832,66],[-12.51933,24.528011,-4.73367,5.744509,3.921819,66],[-12.534069,24.527931,-4.733421,5.902982,3.969788,66],[-12.548763,24.52785,-4.733168,6.063758,4.017715,66],[-12.56341,24.527767,-4.73291,6.226816,4.065573,66],[-12.57801,24.527682,-4.732647,6.392134,4.113337,66],[-12.592563,24.527595,-4.732379,6.559689,4.16098,66],[-12.607068,24.527506,-4.732106,6.729461,4.208478,66],[-12.621525,24.527416,-4.731828,6.901426,4.255805,66],[-12.635935,24.527324,-4.731546,7.075564,4.302935,66],[-12.650296,24.527231,-4.731259,7.251852,4.349842,66],[-12.664608,24.527135,-4.730966,7.43027,4.396501,66],[-12.678871,24.527038,-4.73067,7.610794,4.442885,66],[-12.693084,24.52694,-4.730368,7.793405,4.48897,66],[-12.707248,24.526839,-4.730061,7.97808,4.53473,66],[-12.721362,24.526737,-4.72975,8.164798,4.580138,66],[-12.735425,24.526633,-4.729434,8.353539,4.62517,66],[-12.749437,24.526528,-4.729114,8.544281,4.669799,66],[-12.763399,24.52642,-4.728788,8.737005,4.714001,66],[-12.777309,24.526311,-4.728458,8.931691,4.75775,66],[-12.791168,24.5262,-4.728124,9.128319,4.80102,66],[-12.804974,24.526088,-4.727784,9.326872,4.843786,66],[-12.818729,24.525973,-4.72744,9.527331,4.886023,66],[-12.83243,24.525857,-4.727091,9.729679,4.927705,66],[-12.846079,24.525739,-4.726737,9.933902,4.968808,66],[-12.859675,24.525619,-4.726379,10.139986,5.009307,66],[-12.873218,24.525498,-4.726015,10.347918,5.049177,66],[-12.886707,24.525374,-4.725647,10.557689,5.088394,66],[-12.900142,24.525248,-4.725274,10.76929,5.126934,66],[-12.913523,24.52512,-4.724895,10.982717,5.164773,66],[-12.92685,24.52499,-4.724512,11.197969,5.201888,66],[-12.940122,24.524858,-4.724123,11.415049,5.238256,66],[-12.95334,24.524724,-4.723728,11.633962,5.273854,66],[-12.966503,24.524587,-4.723328,11.85472,5.308661,66],[-12.979611,24.524447,-4.722922,12.077342,5.342656,66],[-12.992664,24.524304,-4.72251,12.30185,5.375818,66],[-13.005663,24.524159,-4.722091,12.528277,5.408128,66],[-13.018606,24.52401,-4.721665,12.75666,5.439568,66],[-13.031495,24.523857,-4.721232,12.987047,5.47012,66],[-13.04433,24.523701,-4.72079,13.219494,5.499769,66],[-13.05711,24.523541,-4.720341,13.45407,5.528498,66],[-13.069836,24.523376,-4.719882,13.690852,5.556297,66],[-13.082508,24.523205,-4.719413,13.929931,5.583151,66],[-13.095127,24.523029,-4.718934,14.171409,5.609052,66],[-13.107694,24.522848,-4.718443,14.415403,5.633992,66],[-13.120208,24.522659,-4.71794,14.662042,5.657964,66],[-13.13267,24.522463,-4.717423,14.911471,5.680963,66],[-13.145082,24.522258,-4.716892,15.163849,5.702989,66],[-13.157444,24.522045,-4.716344,15.419349,5.724041,66],[-13.169757,24.521822,-4.715779,15.678161,5.744123,66],[-13.182022,24.521587,-4.715195,15.940487,5.763238,66],[-13.19424,24.521342,-4.71459,16.206546,5.781395,66],[-13.206413,24.521083,-4.713963,16.47657,5.798603,66],[-13.218541,24.52081,-4.713313,16.750802,5.814874,66],[-13.230626,24.520522,-4.712636,17.029499,5.830224,66],[-13.24267,24.520217,-4.711932,17.31293,5.84467,66],[-13.254673,24.519895,-4.711199,17.60137,5.858231,66],[-13.266637,24.519554,-4.710433,17.895104,5.870928,66],[-13.278565,24.519192,-4.709634,18.194423,5.882786,66],[-13.290456,24.518808,-4.708799,18.49962,5.893831,66],[-13.302314,24.518401,-4.707926,18.810991,5.904089,66],[-13.314138,24.517968,-4.707014,19.12883,5.91359,66],[-13.325932,24.51751,-4.706059,19.453429,5.922364,66],[-13.337696,24.517024,-4.705059,19.785074,5.930443,66],[-13.349431,24.516508,-4.704014,20.124043,5.93786,66],[-13.36114,24.515962,-4.70292,20.470603,5.944647,66],[-13.372823,24.515384,-4.701776,20.825008,5.95084,66],[-13.384481,24.514772,-4.700581,21.187497,5.956472,66],[-13.396115,24.514125,-4.699332,21.558292,5.961577,66],[-13.407727,24.513442,-4.698028,21.937594,5.966189,66],[-13.419317,24.512722,-4.696667,22.325584,5.970343,66],[-13.430885,24.511963,-4.695249,22.722419,5.974069,66],[-13.442432,24.511165,-4.693772,23.128232,5.977402,66],[-13.453959,24.510325,-4.692236,23.543131,5.980372,66],[-13.465465,24.509444,-4.690638,23.967195,5.983009,66],[-13.47695,24.508521,-4.68898,24.400479,5.985342,66],[-13.488414,24.507554,-4.68726,24.843009,5.987399,66],[-13.499857,24.506544,-4.685479,25.294783,5.989205,66],[-13.511278,24.505488,-4.683635,25.755771,5.990786,66],[-13.522676,24.504388,-4.68173,26.225917,5.992163,66],[-13.534051,24.503242,-4.679763,26.705138,5.993359,66],[-13.545401,24.50205,-4.677736,27.193325,5.994393,66],[-13.556724,24.500812,-4.675647,27.690344,5.995284,66],[-13.568021,24.499528,-4.6735,28.196036,5.996049,66],[-13.579288,24.498197,-4.671293,28.710221,5.996703,66],[-13.590525,24.49682,-4.669029,29.232697,5.997259,66],[-13.601729,24.495397,-4.666709,29.763241,5.997731,66],[-13.612898,24.493927,-4.664333,30.301612,5.998129,66],[-13.624032,24.49241,-4.661903,30.84755,5.998463,66],[-13.635126,24.490848,-4.659421,31.400783,5.998744,66],[-13.64618,24.48924,-4.656889,31.96102,5.998977,66],[-13.65719,24.487587,-4.654307,32.527958,5.999171,66],[-13.668155,24.485888,-4.651678,33.101284,5.999331,66],[-13.679072,24.484145,-4.649004,33.680672,5.999463,66],[-13.689939,24.482357,-4.646287,34.265788,5.999571,66],[-13.700752,24.480525,-4.643527,34.856289,5.999658,66],[-13.711509,24.47865,-4.640729,35.451824,5.99973,66],[-13.722208,24.476732,-4.637893,36.052037,5.999787,66],[-13.732846,24.474771,-4.635021,36.656566,5.999832,66],[-13.74342,24.472768,-4.632117,37.265043,5.999868,66],[-13.753928,24.470724,-4.629181,37.877097,5.999897,66],[-13.764366,24.468639,-4.626216,38.492355,5.999918,66],[-13.774732,24.466513,-4.623225,39.11044,5.999934,66],[-13.785024,24.464347,-4.620208,39.730972,5.999944,66],[-13.795237,24.462142,-4.61717,40.353572,5.999951,66],[-13.80537,24.459899,-4.614111,40.977858,5.999953,66],[-13.81542,24.457617,-4.611035,41.603448,5.999951,66],[-13.825384,24.455297,-4.607942,42.22996,5.999946,66],[-13.835259,24.45294,-4.604836,42.857013,5.999936,66],[-13.845043,24.450546,-4.601719,43.484227,5.999921,66],[-13.854732,24.448116,-4.598593,44.111223,5.999901,66],[-13.864324,24.445651,-4.59546,44.737624,5.999875,66],[-13.873817,24.44315,-4.592322,45.363057,5.999841,66],[-13.883207,24.440614,-4.589182,45.98715,5.999797,66],[-13.892492,24.438044,-4.586042,46.609537,5.999743,66],[-13.90167,24.435439,-4.582903,47.229856,5.999676,66],[-13.910738,24.4328,-4.579768,47.84775,5.999593,66],[-13.919693,24.430128,-4.576639,48.462869,5.999491,66],[-13.928534,24.427423,-4.573519,49.074871,5.999367,66],[-13.937258,24.424684,-4.570408,49.683422,5.999216,66],[-13.945862,24.421911,-4.56731,50.288195,5.999033,66],[-13.954346,24.419105,-4.564225,50.888878,5.998813,66],[-13.962707,24.416266,-4.561157,51.485168,5.998549,66],[-13.970942,24.413392,-4.558106,52.076774,5.998235,66],[-13.979052,24.410485,-4.555075,52.663422,5.99786,66],[-13.987034,24.407542,-4.552065,53.244854,5.997418,66],[-13.994886,24.404564,-4.549077,53.820825,5.996896,66],[-14.002609,24.40155,-4.546114,54.391113,5.996284,66],[-14.010201,24.398499,-4.543177,54.955513,5.995568,66],[-14.017662,24.395409,-4.540267,55.513842,5.994734,66],[-14.02499,24.39228,-4.537385,56.065938,5.993768,66],[-14.032187,24.389109,-4.534532,56.611663,5.992652,66],[-14.039252,24.385897,-4.53171,57.150902,5.991368,66],[-14.046185,24.382639,-4.528919,57.683566,5.989896,66],[-14.052988,24.379335,-4.52616,58.209588,5.988216,66],[-14.059661,24.375983,-4.523433,58.728932,5.986305,66],[-14.066206,24.372579,-4.52074,59.241583,5.984141,66],[-14.072624,24.369122,-4.51808,59.747553,5.981697,66],[-14.078916,24.365609,-4.515455,60.24688,5.978949,66],[-14.085086,24.362038,-4.512863,60.739626,5.975869,66],[-14.091134,24.358404,-4.510305,61.225877,5.97243,66],[-14.097064,24.354705,-4.507781,61.705741,5.968604,66],[-14.102878,24.350938,-4.50529,62.179349,5.964361,66],[-14.10858,24.3471,-4.502832,62.646848,5.959672,66],[-14.114172,24.343187,-4.500407,63.108406,5.954509,66],[-14.119658,24.339196,-4.498015,63.564205,5.948841,66],[-14.125041,24.335124,-4.495653,64.01444,5.94264,66],[-14.130324,24.330967,-4.493323,64.459318,5.935878,66],[-14.135511,24.326722,-4.491022,64.899053,5.928526,66],[-14.140607,24.322385,-4.488751,65.333866,5.920559,66],[-14.145613,24.317955,-4.486507,65.76398,5.91195,66],[-14.150535,24.313427,-4.484291,66.18962,5.902676,66],[-14.155375,24.308799,-4.482101,66.611009,5.892714,66],[-14.160138,24.304067,-4.479936,67.028363,5.882044,66],[-14.164826,24.299231,-4.477795,67.441894,5.870648,66],[-14.169443,24.294286,-4.475677,67.851804,5.858509,66],[-14.173992,24.289231,-4.473582,68.258285,5.845612,66],[-14.178475,24.284065,-4.471507,68.661514,5.831947,66],[-14.182897,24.278784,-4.469453,69.061657,5.817505,66],[-14.187259,24.273389,-4.467418,69.458861,5.802277,66],[-14.191564,24.267877,-4.465401,69.853259,5.786262,66],[-14.195815,24.262249,-4.463401,70.244964,5.769457,66],[-14.200012,24.256502,-4.461419,70.634072,5.751862,66],[-14.204159,24.250638,-4.459452,71.020662,5.733483,66],[-14.208256,24.244655,-4.457501,71.404791,5.714325,66],[-14.212304,24.238554,-4.455564,71.786499,5.694397,66],[-14.216306,24.232336,-4.453641,72.16581,5.673709,66],[-14.220262,24.226,-4.451732,72.542725,5.652275,66],[-14.224173,24.219548,-4.449836,72.917232,5.63011,66],[-14.228039,24.21298,-4.447952,73.2893,5.607231,66],[-14.23186,24.206298,-4.446081,73.658883,5.583658,66],[-14.235637,24.199504,-4.444222,74.025921,5.559411,66],[-14.239371,24.192598,-4.442374,74.390337,5.534513,66],[-14.243059,24.185582,-4.440538,74.752045,5.508987,66],[-14.246703,24.178459,-4.438713,75.110944,5.482861,66],[-14.250303,24.17123,-4.436899,75.466924,5.456159,66],[-14.253856,24.163898,-4.435096,75.819863,5.428909,66],[-14.257364,24.156464,-4.433304,76.169632,5.401141,66],[-14.260825,24.148931,-4.431523,76.516094,5.372884,66],[-14.264238,24.141301,-4.429753,76.859103,5.344168,66],[-14.267603,24.133577,-4.427993,77.198508,5.315024,66],[-14.270918,24.125761,-4.426245,77.534154,5.285484,66],[-14.274184,24.117856,-4.424507,77.865879,5.25558,66],[-14.277398,24.109864,-4.42278,78.19352,5.225344,66],[-14.280559,24.101788,-4.421065,78.516909,5.194809,66],[-14.283667,24.093631,-4.41936,78.835875,5.164008,66],[-14.286721,24.085395,-4.417666,79.150248,5.132975,66],[-14.289719,24.077083,-4.415984,79.459854,5.101743,66],[-14.29266,24.068698,-4.414313,79.76452,5.070345,66],[-14.295543,24.060242,-4.412653,80.064074,5.038815,66],[-14.298368,24.051718,-4.411005,80.358344,5.007186,66],[-14.301132,24.043129,-4.409368,80.647157,4.975492,66],[-14.303835,24.034477,-4.407744,80.930346,4.943765,66],[-14.306475,24.025765,-4.406131,81.207744,4.912039,66],[-14.309053,24.016995,-4.40453,81.479187,4.880346,66],[-14.311565,24.00817,-4.402941,81.744518,4.848719,66],[-14.314013,23.999292,-4.401364,82.00358,4.817188,66],[-14.316394,23.990364,-4.399799,82.256226,4.785786,66],[-14.318708,23.981388,-4.398247,82.502311,4.754544,66],[-14.320954,23.972366,-4.396707,82.741702,4.723491,66],[-14.323131,23.9633,-4.395179,82.97427,4.692656,66],[-14.325239,23.954192,-4.393665,83.199896,4.662068,66],[-14.327277,23.945044,-4.392163,83.418471,4.631755,66],[-14.329244,23.935857,-4.390673,83.629897,4.601743,66],[-14.331141,23.926634,-4.389197,83.834087,4.572058,66],[-14.332966,23.917375,-4.387733,84.030968,4.542722,66],[-14.33472,23.908082,-4.386282,84.220478,4.513761,66],[-14.336402,23.898756,-4.384844,84.402572,4.485194,66],[-14.338013,23.889397,-4.383419,84.577219,4.457041,66],[-14.339553,23.880006,-4.382007,84.744405,4.429322,66],[-14.341023,23.870585,-4.380608,84.90413,4.402052,66],[-14.342422,23.861132,-4.379222,85.056414,4.375246,66],[-14.343751,23.851648,-4.377848,85.201294,4.348918,66],[-14.345012,23.842133,-4.376488,85.338825,4.323078,66],[-14.346205,23.832586,-4.37514,85.46908,4.297737,66],[-14.347331,23.823007,-4.373805,85.592149,4.2729,66],[-14.348392,23.813394,-4.372483,85.708142,4.248574,66],[-14.349389,23.803748,-4.371173,85.817186,4.224762,66],[-14.350324,23.794067,-4.369876,85.919424,4.201466,66],[-14.351198,23.784348,-4.368591,86.015017,4.178685,66],[-14.352013,23.774592,-4.367319,86.10414,4.156416,66],[-14.352772,23.764795,-4.366058,86.186983,4.134657,66],[-14.353475,23.754957,-4.364809,86.263749,4.113401,66],[-14.354126,23.745076,-4.363572,86.334655,4.092641,66],[-14.354726,23.735149,-4.362347,86.399924,4.072368,66],[-14.355278,23.725174,-4.361132,86.459792,4.052573,66],[-14.355785,23.71515,-4.359929,86.514501,4.033243,66],[-14.356248,23.705074,-4.358737,86.564297,4.014367,66],[-14.35667,23.694944,-4.357556,86.60943,3.995932,66],[-14.357053,23.684759,-4.356386,86.650154,3.977922,66],[-14.3574,23.674516,-4.355225,86.686722,3.960324,66],[-14.357714,23.664214,-4.354075,86.719384,3.943122,66],[-14.357996,23.65385,-4.352935,86.74839,3.9263,66],[-14.358249,23.643424,-4.351805,86.773983,3.909844,66],[-14.358475,23.632934,-4.350684,86.796403,3.893736,66],[-14.358676,23.622378,-4.349573,86.815878,3.877961,66],[-14.358854,23.611756,-4.34847,86.832634,3.862504,66],[-14.359012,23.601067,-4.347377,86.846883,3.847349,66],[-14.359151,23.590309,-4.346292,86.858828,3.832481,66],[-14.359273,23.579483,-4.345216,86.868664,3.817885,66],[-14.35938,23.568587,-4.344148,86.876572,3.803548,66],[-14.359473,23.557623,-4.343089,86.882722,3.789455,66],[-14.359553,23.54659,-4.342038,86.887275,3.775595,66],[-14.359623,23.535488,-4.340994,86.890376,3.761954,66],[-14.359683,23.524318,-4.339958,86.892163,3.74852,66],[-14.359735,23.513081,-4.33893,86.892761,3.735284,66],[-14.359779,23.501777,-4.337909,86.892282,3.722234,66],[-14.359816,23.490408,-4.336896,86.890832,3.709361,66],[-14.359848,23.478974,-4.33589,86.888502,3.696656,66],[-14.359875,23.467478,-4.33489,86.885377,3.68411,66],[-14.359897,23.455921,-4.333898,86.881532,3.671715,66],[-14.359916,23.444305,-4.332913,86.877033,3.659464,66],[-14.359932,23.43263,-4.331934,86.87194,3.64735,66],[-14.359945,23.4209,-4.330962,86.866304,3.635366,66],[-14.359955,23.409116,-4.329996,86.860171,3.623507,66],[-14.359964,23.397281,-4.329037,86.85358,3.611766,66],[-14.359971,23.385396,-4.328084,86.846566,3.60014,66],[-14.359977,23.373464,-4.327137,86.839159,3.588622,66],[-14.359982,23.361487,-4.326197,86.831384,3.577208,66],[-14.359986,23.349468,-4.325262,86.823262,3.565894,66],[-14.359989,23.337408,-4.324333,86.814814,3.554675,66],[-14.359991,23.325312,-4.323411,86.806053,3.543549,66],[-14.359993,23.313181,-4.322494,86.796994,3.53251,66],[-14.359995,23.301017,-4.321583,86.787648,3.521555,66],[-14.359996,23.288823,-4.320677,86.778023,3.510681,66],[-14.359997,23.276603,-4.319777,86.768128,3.499884,66],[-14.359998,23.264358,-4.318882,86.757968,3.489162,66],[-14.359998,23.252091,-4.317993,86.747549,3.47851,66],[-14.359999,23.239805,-4.317109,86.736874,3.467927,66],[-14.359999,23.227503,-4.31623,86.725947,3.457407,66],[-14.359999,23.215186,-4.315357,86.714769,3.44695,66],[-14.36,23.202859,-4.314489,86.703341,3.436551,66],[-14.36,23.190523,-4.313625,86.691665,3.426208,66],[-14.36,23.178182,-4.312767,86.679738,3.415918,66],[-14.36,23.165837,-4.311913,86.66756,3.405677,66],[-14.36,23.153493,-4.311064,86.655129,3.395483,66],[-14.36,23.14115,-4.31022,86.64244,3.385334,66],[-14.359999,23.128813,-4.309381,86.629488,3.375226,66],[-14.359999,23.116483,-4.308546,86.616268,3.365157,66],[-14.359999,23.104163,-4.307715,86.602771,3.355123,66],[-14.359999,23.091857,-4.306889,86.588988,3.345123,66],[-14.359999,23.079566,-4.306068,86.574905,3.335153,66],[-14.359998,23.067293,-4.30525,86.560509,3.32521,66],[-14.359998,23.05504,-4.304437,86.545781,3.315293,66],[-14.359997,23.042811,-4.303628,86.530699,3.305398,66],[-14.359996,23.030608,-4.302823,86.51524,3.295523,66],[-14.359995,23.018432,-4.302022,86.499373,3.285666,66],[-14.359994,23.006287,-4.301225,86.483064,3.275824,66],[-14.359993,22.994175,-4.300432,86.466273,3.265995,66],[-14.359991,22.982098,-4.299643,86.448953,3.256177,66],[-14.359989,22.970058,-4.298858,86.431052,3.246367,66],[-14.359987,22.958058,-4.298076,86.41251,3.236564,66],[-14.359984,22.946099,-4.297298,86.393258,3.226766,66],[-14.359981,22.934183,-4.296523,86.373219,3.21697,66],[-14.359977,22.922313,-4.295753,86.352305,3.207175,66],[-14.359972,22.910489,-4.294985,86.330421,3.19738,66],[-14.359967,22.898714,-4.294221,86.307459,3.187584,66],[-14.359961,22.886989,-4.293461,86.2833,3.177785,66],[-14.359953,22.875315,-4.292704,86.257814,3.167981,66],[-14.359945,22.863693,-4.291951,86.230859,3.158174,66],[-14.359936,22.852125,-4.291201,86.202281,3.148361,66],[-14.359925,22.840612,-4.290454,86.171913,3.138542,66],[-14.359912,22.829153,-4.289711,86.139575,3.128717,66],[-14.359898,22.81775,-4.288971,86.105077,3.118886,66],[-14.359881,22.806404,-4.288234,86.068215,3.109049,66],[-14.359863,22.795113,-4.287501,86.028774,3.099207,66],[-14.359842,22.783879,-4.286772,85.986528,3.08936,66],[-14.359819,22.772701,-4.286045,85.941242,3.079509,66],[-14.359793,22.761579,-4.285322,85.89267,3.069654,66],[-14.359765,22.750513,-4.284603,85.84056,3.059797,66],[-14.359733,22.739502,-4.283887,85.784652,3.049939,66],[-14.359697,22.728544,-4.283174,85.724679,3.040081,66],[-14.359658,22.71764,-4.282465,85.660375,3.030225,66],[-14.359616,22.706789,-4.281759,85.591467,3.020373,66],[-14.359569,22.695989,-4.281057,85.517684,3.010526,66],[-14.359518,22.685239,-4.280359,85.438755,3.000686,66],[-14.359462,22.674538,-4.279664,85.354413,2.990854,66],[-14.359402,22.663884,-4.278973,85.264396,2.981033,66],[-14.359336,22.653276,-4.278285,85.168448,2.971225,66],[-14.359266,22.642713,-4.277601,85.066321,2.96143,66],[-14.35919,22.632193,-4.276921,84.957778,2.951652,66],[-14.359109,22.621715,-4.276245,84.842594,2.941892,66],[-14.359023,22.611277,-4.275572,84.720554,2.932151,66],[-14.35893,22.600878,-4.274904,84.591461,2.922431,66],[-14.358832,22.590516,-4.274239,84.455131,2.912734,66],[-14.358727,22.58019,-4.273577,84.311397,2.90306,66],[-14.358617,22.569899,-4.27292,84.160109,2.893412,66],[-14.3585,22.55964,-4.272266,84.001135,2.88379,66],[-14.358377,22.549414,-4.271616,83.83436,2.874194,66],[-14.358248,22.539218,-4.27097,83.659688,2.864626,66],[-14.358113,22.529052,-4.270328,83.477042,2.855087,66],[-14.357971,22.518915,-4.269689,83.286362,2.845576,66],[-14.357823,22.508805,-4.269054,83.087607,2.836095,66],[-14.357669,22.498723,-4.268422,82.880751,2.826642,66],[-14.357508,22.488666,-4.267794,82.665787,2.817218,66],[-14.357342,22.478634,-4.26717,82.442725,2.807823,66],[-14.35717,22.468628,-4.266549,82.211589,2.798456,66],[-14.356991,22.458645,-4.265932,81.972417,2.789117,66],[-14.356807,22.448687,-4.265318,81.725263,2.779805,66],[-14.356617,22.438751,-4.264707,81.470193,2.77052,66],[-14.356422,22.428839,-4.264099,81.207283,2.761259,66],[-14.356221,22.418949,-4.263495,80.936623,2.752023,66],[-14.356015,22.409082,-4.262894,80.658312,2.74281,66],[-14.355804,22.399237,-4.262295,80.372457,2.733619,66],[-14.355588,22.389414,-4.2617,80.079175,2.724449,66],[-14.355367,22.379614,-4.261107,79.77859,2.715298,66],[-14.355141,22.369836,-4.260518,79.470832,2.706164,66],[-14.354912,22.360079,-4.25993,79.156037,2.697046,66],[-14.354678,22.350345,-4.259346,78.834347,2.687943,66],[-14.35444,22.340634,-4.258763,78.505909,2.678853,66],[-14.354199,22.330944,-4.258184,78.170871,2.669774,66],[-14.353953,22.321277,-4.257606,77.829389,2.660705,66],[-14.353705,22.311633,-4.257031,77.481618,2.651643,66],[-14.353453,22.302012,-4.256458,77.127718,2.642587,66],[-14.353199,22.292413,-4.255886,76.76785,2.633535,66],[-14.352942,22.282838,-4.255317,76.402177,2.624486,66],[-14.352682,22.273286,-4.254749,76.030864,2.615437,66],[-14.35242,22.263757,-4.254184,75.654077,2.606386,66],[-14.352157,22.254252,-4.253619,75.271982,2.597333,66],[-14.351891,22.244771,-4.253056,74.884749,2.588274,66],[-14.351624,22.235314,-4.252495,74.492545,2.579208,66],[-14.351355,22.225881,-4.251935,74.09554,2.570133,66],[-14.351086,22.216473,-4.251376,73.693904,2.561047,66],[-14.350815,22.20709,-4.250818,73.287807,2.551948,66],[-14.350544,22.197732,-4.250262,72.877419,2.542835,66],[-14.350272,22.188399,-4.249706,72.462911,2.533705,66],[-14.35,22.179092,-4.249151,72.044454,2.524556,66],[-14.349728,22.16981,-4.248597,71.622218,2.515387,66],[-14.349457,22.160554,-4.248043,71.196376,2.506196,66],[-14.349185,22.151325,-4.24749,70.767097,2.496981,66],[-14.348915,22.142121,-4.246937,70.334552,2.487739,66],[-14.348645,22.132945,-4.246384,69.898913,2.478469,66],[-14.348377,22.123795,-4.245832,69.460351,2.469169,66],[-14.34811,22.114673,-4.24528,69.019035,2.459838,66],[-14.347845,22.105577,-4.244728,68.575136,2.450472,66],[-14.347582,22.09651,-4.244175,68.128825,2.441071,66],[-14.347321,22.08747,-4.243623,67.68027,2.431632,66],[-14.347063,22.078458,-4.24307,67.229641,2.422154,66],[-14.346807,22.069474,-4.242517,66.777106,2.412634,66],[-14.346555,22.060519,-4.241963,66.322834,2.40307,66],[-14.346306,22.051593,-4.241409,65.86699,2.393462,66],[-14.346061,22.042695,-4.240854,65.409741,2.383806,66],[-14.34582,22.033827,-4.240298,64.951251,2.374102,66],[-14.345583,22.024988,-4.239742,64.491683,2.364347,66],[-14.345352,22.016178,-4.239184,64.031199,2.354539,66],[-14.345125,22.007399,-4.238625,63.569958,2.344676,66],[-14.344905,21.998649,-4.238066,63.108116,2.334758,66],[-14.344692,21.98993,-4.237504,62.64583,2.324781,66],[-14.344485,21.981241,-4.236942,62.183248,2.314745,66],[-14.344287,21.972582,-4.236378,61.720521,2.304647,66],[-14.344097,21.963955,-4.235812,61.257792,2.294485,66],[-14.343916,21.955358,-4.235245,60.7952,2.284259,66],[-14.343746,21.946792,-4.234676,60.332881,2.273967,66],[-14.343587,21.938258,-4.234105,59.870964,2.263606,66],[-14.343441,21.929755,-4.233532,59.409573,2.253176,66],[-14.343309,21.921283,-4.232957,58.948825,2.242675,66],[-14.343191,21.912843,-4.23238,58.488831,2.232102,66],[-14.343091,21.904435,-4.231801,58.029693,2.221455,66],[-14.343008,21.896058,-4.231219,57.571505,2.210733,66],[-14.342945,21.887713,-4.230636,57.114355,2.199934,66],[-14.342905,21.879401,-4.230049,56.658317,2.189059,66],[-14.342888,21.87112,-4.22946,56.20346,2.178105,66],[-14.342898,21.862871,-4.228868,55.74984,2.167071,66],[-14.342936,21.854653,-4.228274,55.297504,2.155958,66],[-14.343005,21.846468,-4.227677,54.846488,2.144763,66],[-14.343109,21.838314,-4.227077,54.396816,2.133487,66],[-14.343249,21.830192,-4.226474,53.948502,2.122129,66],[-14.343429,21.822101,-4.225868,53.501548,2.110688,66],[-14.343651,21.814042,-4.225259,53.055946,2.099164,66],[-14.34392,21.806014,-4.224647,52.611676,2.087556,66],[-14.344238,21.798017,-4.224031,52.168709,2.075865,66],[-14.34461,21.790051,-4.223413,51.727002,2.06409,66],[-14.345037,21.782116,-4.222791,51.286506,2.052231,66],[-14.345526,21.774211,-4.222166,50.847161,2.040288,66],[-14.346077,21.766336,-4.221538,50.408898,2.028262,66],[-14.346697,21.75849,-4.220906,49.97164,2.016152,66],[-14.347387,21.750674,-4.220271,49.535305,2.003959,66],[-14.348153,21.742888,-4.219632,49.099803,1.991683,66],[-14.348997,21.73513,-4.21899,48.665038,1.979324,66],[-14.349923,21.727401,-4.218345,48.230911,1.966883,66],[-14.350934,21.7197,-4.217696,47.79732,1.954359,66],[-14.352034,21.712026,-4.217044,47.36416,1.941754,66],[-14.353226,21.704381,-4.216389,46.931325,1.929068,66],[-14.354512,21.696762,-4.21573,46.498707,1.916301,66],[-14.355897,21.68917,-4.215068,46.066202,1.903454,66],[-14.357381,21.681604,-4.214402,45.633705,1.890526,66],[-14.358969,21.674065,-4.213733,45.201113,1.877519,66],[-14.360662,21.666551,-4.213061,44.768328,1.864432,66],[-14.362461,21.659063,-4.212386,44.335254,1.851266,66],[-14.364369,21.651599,-4.211707,43.9018,1.838021,66],[-14.366388,21.644161,-4.211026,43.46788,1.824698,66],[-14.368517,21.636746,-4.210341,43.033413,1.811296,66],[-14.370759,21.629356,-4.209653,42.598323,1.797816,66],[-14.373114,21.62199,-4.208963,42.162541,1.784257,66],[-14.375583,21.614647,-4.208269,41.726003,1.77062,66],[-14.378166,21.607328,-4.207572,41.288651,1.756905,66],[-14.380863,21.600032,-4.206873,40.850433,1.743111,66],[-14.383673,21.592758,-4.206171,40.411304,1.729239,66],[-14.386597,21.585507,-4.205467,39.971223,1.715287,66],[-14.389633,21.578278,-4.20476,39.530155,1.701257,66],[-14.392782,21.571072,-4.20405,39.088072,1.687147,66],[-14.396041,21.563887,-4.203338,38.644949,1.672957,66],[-14.399411,21.556724,-4.202624,38.200767,1.658687,66],[-14.402889,21.549583,-4.201907,37.75551,1.644337,66],[-14.406474,21.542463,-4.201189,37.309168,1.629905,66],[-14.410166,21.535364,-4.200468,36.861734,1.615392,66],[-14.413961,21.528286,-4.199745,36.413205,1.600797,66],[-14.41786,21.521229,-4.199021,35.96358,1.58612,66],[-14.421858,21.514193,-4.198294,35.512861,1.571359,66],[-14.425956,21.507178,-4.197566,35.061054,1.556514,66],[-14.43015,21.500183,-4.196837,34.608165,1.541585,66],[-14.434439,21.493208,-4.196105,34.154205,1.526571,66],[-14.438821,21.486254,-4.195373,33.699185,1.511471,66],[-14.443294,21.47932,-4.194639,33.243116,1.496285,66],[-14.447855,21.472405,-4.193903,32.786014,1.481012,66],[-14.452502,21.465511,-4.193167,32.327893,1.465651,66],[-14.457234,21.458636,-4.192429,31.868769,1.450201,66],[-14.462047,21.451781,-4.19169,31.408659,1.434663,66],[-14.46694,21.444945,-4.190951,30.947581,1.419034,66],[-14.47191,21.438129,-4.19021,30.485553,1.403315,66],[-14.476955,21.431332,-4.189469,30.022594,1.387505,66],[-14.482073,21.424554,-4.188727,29.558724,1.371603,66],[-14.487261,21.417795,-4.187985,29.09396,1.355608,66],[-14.492517,21.411055,-4.187242,28.628325,1.339519,66],[-14.497839,21.404334,-4.186499,28.161836,1.323337,66],[-14.503224,21.397632,-4.185755,27.694516,1.307059,66],[-14.50867,21.390948,-4.185012,27.226383,1.290686,66],[-14.514175,21.384283,-4.184268,26.757459,1.274216,66],[-14.519736,21.377636,-4.183524,26.287764,1.257649,66],[-14.525351,21.371007,-4.18278,25.817319,1.240985,66],[-14.531018,21.364397,-4.182037,25.346144,1.224221,66],[-14.536734,21.357804,-4.181293,24.874261,1.207359,66],[-14.542497,21.351229,-4.18055,24.401689,1.190396,66],[-14.548305,21.344673,-4.179808,23.928451,1.173333,66],[-14.554155,21.338134,-4.179066,23.454566,1.156168,66],[-14.560045,21.331612,-4.178324,22.980056,1.1389,66],[-14.565972,21.325108,-4.177584,22.504942,1.12153,66],[-14.571934,21.318622,-4.176844,22.029244,1.104056,66],[-14.577929,21.312152,-4.176105,21.552984,1.086477,66],[-14.583955,21.3057,-4.175366,21.076181,1.068793,66],[-14.590008,21.299265,-4.174629,20.598858,1.051003,66],[-14.596088,21.292847,-4.173894,20.121035,1.033106,66],[-14.60219,21.286446,-4.173159,19.642732,1.015101,66],[-14.608314,21.280061,-4.172426,19.16397,.996989,66],[-14.614457,21.273693,-4.171694,18.684769,.978767,66],[-14.620615,21.267341,-4.170963,18.205151,.960435,66],[-14.626788,21.261006,-4.170235,17.725135,.941993,66],[-14.632973,21.254687,-4.169507,17.244742,.923439,66],[-14.639166,21.248385,-4.168782,16.763992,.904773,66],[-14.645367,21.242098,-4.168059,16.282904,.885994,66],[-14.651572,21.235827,-4.167337,15.801497,.867101,66],[-14.65778,21.229572,-4.166618,15.319791,.848092,66],[-14.663988,21.223333,-4.1659,14.837805,.828968,66],[-14.670193,21.217109,-4.165185,14.355556,.809727,66],[-14.676394,21.210901,-4.164472,13.873063,.790368,66],[-14.682589,21.204708,-4.163762,13.390341,.77089,66],[-14.688774,21.198531,-4.163054,12.907407,.751292,66],[-14.694948,21.192368,-4.162349,12.424276,.731572,66],[-14.701108,21.18622,-4.161646,11.940961,.71173,66],[-14.707253,21.180087,-4.160946,11.457476,.691762,66],[-14.713381,21.173969,-4.160248,10.973831,.671669,66],[-14.719488,21.167865,-4.159553,10.490035,.651448,66],[-14.725574,21.161776,-4.158862,10.006095,.631097,66],[-14.731636,21.155701,-4.158173,9.522017,.610614,66],[-14.737673,21.149639,-4.157487,9.037803,.589996,66],[-14.743682,21.143592,-4.156804,8.553453,.569241,66],[-14.749662,21.137558,-4.156125,8.068963,.548347,66],[-14.755611,21.131538,-4.155448,7.584328,.527308,66],[-14.761527,21.12553,-4.154775,7.099536,.506123,66],[-14.76741,21.119536,-4.154105,6.614573,.484787,66],[-14.773257,21.113555,-4.153438,6.129422,.463296,66],[-14.779068,21.107586,-4.152774,5.644059,.441645,66],[-14.784842,21.101629,-4.152113,5.158456,.419829,66],[-14.790577,21.095684,-4.151456,4.672582,.397843,66],[-14.796272,21.089751,-4.150802,4.186398,.375679,66],[-14.801928,21.083828,-4.15015,3.699861,.353333,66],[-14.807543,21.077917,-4.149502,3.212923,.330797,66],[-14.813118,21.072017,-4.148857,2.72553,.308063,66],[-14.818651,21.066126,-4.148215,2.237623,.285124,66],[-14.824144,21.060246,-4.147575,1.749137,.261971,66],[-14.829596,21.054374,-4.146938,1.260002,.238596,66],[-14.835008,21.048512,-4.146304,.770144,.214988,66],[-14.84038,21.042659,-4.145673,.279482,.191139,66],[-14.845713,21.036813,-4.145043,-.212066,.167038,66],[-14.851008,21.030975,-4.144416,-.704588,.142676,66],[-14.856266,21.025144,-4.143791,-1.198176,.118041,66],[-14.861488,21.019321,-4.143168,-1.692922,.093122,66],[-14.866675,21.013503,-4.142547,-2.188923,.06791,66],[-14.87183,21.007691,-4.141927,-2.686275,.042392,66],[-14.876953,21.001885,-4.141309,-3.185075,.016558,66],[-14.882046,20.996083,-4.140692,-3.685421,-.009603,66],[-14.887111,20.990286,-4.140076,-4.187409,-.036102,66],[-14.892149,20.984493,-4.139461,-4.691133,-.062949,66],[-14.897163,20.978703,-4.138846,-5.196684,-.090154,66],[-14.902155,20.972917,-4.138233,-5.704152,-.117728,66],[-14.907126,20.967134,-4.137619,-6.213619,-.145679,66],[-14.912078,20.961354,-4.137006,-6.725163,-.174017,66],[-14.917014,20.955575,-4.136392,-7.238859,-.20275,66],[-14.921934,20.949799,-4.135779,-7.754772,-.231885,66],[-14.926841,20.944024,-4.135165,-8.272962,-.261429,66],[-14.931737,20.938251,-4.134551,-8.793481,-.291388,66],[-14.936623,20.93248,-4.133937,-9.316373,-.321768,66],[-14.941501,20.926709,-4.133322,-9.841673,-.352573,66],[-14.946372,20.92094,-4.132706,-10.36941,-.383807,66],[-14.951238,20.915172,-4.132089,-10.899602,-.415472,66],[-14.9561,20.909405,-4.131472,-11.43226,-.447571,66],[-14.960959,20.903639,-4.130854,-11.967383,-.480105,66],[-14.965817,20.897874,-4.130235,-12.504966,-.513074,66],[-14.970673,20.892111,-4.129615,-13.044993,-.546477,66],[-14.97553,20.886348,-4.128994,-13.587438,-.580314,66],[-14.980387,20.880588,-4.128372,-14.132271,-.614581,66],[-14.985245,20.874829,-4.127749,-14.679451,-.649277,66],[-14.990106,20.869072,-4.127125,-15.228932,-.684397,66],[-14.994968,20.863317,-4.126501,-15.780659,-.719937,66],[-14.999833,20.857564,-4.125875,-16.334573,-.755893,66],[-15.0047,20.851814,-4.125249,-16.890605,-.792259,66],[-15.009571,20.846068,-4.124622,-17.448686,-.829029,66],[-15.014444,20.840324,-4.123995,-18.008736,-.866196,66],[-15.019319,20.834585,-4.123367,-18.570673,-.903754,66],[-15.024198,20.82885,-4.122739,-19.134413,-.941695,66],[-15.029078,20.823119,-4.12211,-19.699863,-.980012,66],[-15.033961,20.817393,-4.121481,-20.266931,-1.018696,66],[-15.038846,20.811673,-4.120852,-20.83552,-1.05774,66],[-15.043732,20.805958,-4.120224,-21.405529,-1.097134,66],[-15.048619,20.80025,-4.119595,-21.976857,-1.136869,66],[-15.053506,20.794549,-4.118966,-22.549399,-1.176937,66],[-15.058394,20.788854,-4.118338,-23.12305,-1.217328,66],[-15.063282,20.783168,-4.117711,-23.697702,-1.258034,66],[-15.068169,20.777489,-4.117084,-24.273245,-1.299043,66],[-15.073054,20.771819,-4.116458,-24.849569,-1.340348,66],[-15.077938,20.766158,-4.115833,-25.426563,-1.381937,66],[-15.082819,20.760507,-4.115209,-26.004114,-1.423802,66],[-15.087697,20.754866,-4.114586,-26.58211,-1.465932,66],[-15.092571,20.749235,-4.113964,-27.160438,-1.508317,66],[-15.097441,20.743616,-4.113344,-27.738982,-1.550948,66],[-15.102306,20.738008,-4.112726,-28.31763,-1.593814,66],[-15.107166,20.732412,-4.112109,-28.896265,-1.636905,66],[-15.11202,20.726829,-4.111494,-29.474774,-1.680212,66],[-15.116867,20.721258,-4.110882,-30.053039,-1.723724,66],[-15.121707,20.715702,-4.110271,-30.630947,-1.76743,66],[-15.126538,20.710159,-4.109663,-31.208382,-1.811322,66],[-15.131362,20.704631,-4.109058,-31.785227,-1.855388,66],[-15.136176,20.699118,-4.108455,-32.361367,-1.899619,66],[-15.14098,20.69362,-4.107855,-32.936686,-1.944004,66],[-15.145773,20.688139,-4.107257,-33.511068,-1.988533,66],[-15.150556,20.682674,-4.106663,-34.084397,-2.033196,66],[-15.155326,20.677226,-4.106072,-34.656557,-2.077983,66],[-15.160085,20.671795,-4.105485,-35.227432,-2.122884,66],[-15.16483,20.666383,-4.1049,-35.796906,-2.167888,66],[-15.169562,20.660989,-4.10432,-36.364862,-2.212985,66],[-15.174279,20.655614,-4.103743,-36.931184,-2.258165,66],[-15.178982,20.650259,-4.103171,-37.495757,-2.303419,66],[-15.183669,20.644924,-4.102602,-38.058464,-2.348734,66],[-15.188339,20.63961,-4.102038,-38.619188,-2.394103,66],[-15.192993,20.634316,-4.101478,-39.177814,-2.439513,66],[-15.197629,20.629044,-4.100922,-39.734226,-2.484956,66],[-15.202247,20.623794,-4.100371,-40.288307,-2.53042,66],[-15.206847,20.618567,-4.099825,-40.839942,-2.575896,66],[-15.211427,20.613363,-4.099284,-41.389013,-2.621374,66],[-15.215987,20.608182,-4.098748,-41.935405,-2.666842,66],[-15.220526,20.603026,-4.098217,-42.479002,-2.712292,66],[-15.225044,20.597894,-4.097692,-43.019687,-2.757713,66],[-15.22954,20.592787,-4.097172,-43.557345,-2.803095,66],[-15.234014,20.587705,-4.096658,-44.091859,-2.848427,66],[-15.238464,20.58265,-4.096149,-44.623113,-2.893699,66],[-15.24289,20.577621,-4.095647,-45.150991,-2.938902,66],[-15.247292,20.57262,-4.095151,-45.675378,-2.984024,66],[-15.251669,20.567646,-4.094661,-46.196157,-3.029056,66],[-15.25602,20.5627,-4.094177,-46.713212,-3.073988,66],[-15.260344,20.557782,-4.0937,-47.226429,-3.11881,66],[-15.264642,20.552894,-4.09323,-47.73569,-3.163511,66],[-15.268912,20.548035,-4.092766,-48.240882,-3.208081,66],[-15.273153,20.543207,-4.092309,-48.741888,-3.25251,66],[-15.277366,20.538409,-4.09186,-49.238594,-3.296788,66],[-15.281549,20.533642,-4.091418,-49.730886,-3.340905,66],[-15.285702,20.528906,-4.090983,-50.218649,-3.384851,66],[-15.289823,20.524203,-4.090556,-50.701769,-3.428616,66],[-15.293914,20.519532,-4.090136,-51.180133,-3.47219,66],[-15.297972,20.514894,-4.089724,-51.65363,-3.515564,66],[-15.301998,20.51029,-4.089321,-52.122147,-3.558726,66],[-15.305991,20.505719,-4.088925,-52.585574,-3.601669,66],[-15.309949,20.501183,-4.088538,-53.043803,-3.644381,66],[-15.313873,20.496682,-4.088159,-53.496725,-3.686854,66],[-15.317762,20.492216,-4.087788,-53.944234,-3.729079,66],[-15.321616,20.487785,-4.087426,-54.386227,-3.771046,66],[-15.325433,20.483391,-4.087073,-54.822601,-3.812746,66],[-15.329213,20.479034,-4.086729,-55.253259,-3.85417,66],[-15.332956,20.474713,-4.086394,-55.678103,-3.895311,66],[-15.336661,20.47043,-4.086068,-56.097042,-3.936159,66],[-15.340328,20.466184,-4.085752,-56.509988,-3.976708,66],[-15.343956,20.461976,-4.085445,-56.916856,-4.016949,66],[-15.347545,20.457807,-4.085147,-57.317568,-4.056876,66],[-15.351094,20.453676,-4.084859,-57.71205,-4.096482,66],[-15.354603,20.449584,-4.084581,-58.100236,-4.135761,66],[-15.358071,20.44553,-4.084312,-58.482066,-4.174708,66],[-15.361499,20.441516,-4.084054,-58.857486,-4.213318,66],[-15.364885,20.437541,-4.083805,-59.226452,-4.251586,66],[-15.36823,20.433605,-4.083567,-59.588929,-4.28951,66],[-15.371534,20.429708,-4.083338,-59.944889,-4.327087,66],[-15.374796,20.42585,-4.08312,-60.294316,-4.364315,66],[-15.378016,20.422031,-4.082912,-60.637204,-4.401193,66],[-15.381194,20.418251,-4.082714,-60.973557,-4.437721,66],[-15.384331,20.41451,-4.082527,-61.303393,-4.4739,66],[-15.387425,20.410806,-4.08235,-61.626737,-4.509732,66],[-15.390478,20.407141,-4.082183,-61.943632,-4.54522,66],[-15.39349,20.403513,-4.082027,-62.254129,-4.580368,66],[-15.396461,20.399922,-4.081881,-62.558293,-4.615181,66],[-15.39939,20.396367,-4.081745,-62.856201,-4.649664,66],[-15.402279,20.392848,-4.081619,-63.147943,-4.683825,66],[-15.405129,20.389364,-4.081503,-63.43362,-4.717671,66],[-15.407938,20.385915,-4.081398,-63.713344,-4.751211,66],[-15.410709,20.382498,-4.081302,-63.987241,-4.784454,66],[-15.413441,20.379115,-4.081217,-64.255443,-4.817412,66],[-15.416136,20.375762,-4.081141,-64.518096,-4.850095,66],[-15.418794,20.372441,-4.081075,-64.775353,-4.882515,66],[-15.421415,20.369149,-4.081018,-65.027373,-4.914685,66],[-15.424002,20.365886,-4.080971,-65.274325,-4.946616,66],[-15.426553,20.36265,-4.080933,-65.516382,-4.978323,66],[-15.429071,20.359441,-4.080905,-65.753723,-5.009818,66],[-15.431556,20.356257,-4.080885,-65.986527,-5.041116,66],[-15.434009,20.353098,-4.080874,-66.21498,-5.072229,66],[-15.436432,20.349962,-4.080872,-66.439266,-5.103172,66],[-15.438824,20.346848,-4.080878,-66.659568,-5.133958,66],[-15.441187,20.343755,-4.080893,-66.87607,-5.164599,66],[-15.443522,20.340683,-4.080916,-67.088952,-5.195109,66],[-15.445829,20.33763,-4.080947,-67.298391,-5.2255,66],[-15.44811,20.334595,-4.080986,-67.504561,-5.255784,66],[-15.450366,20.331577,-4.081032,-67.707627,-5.285972,66],[-15.452597,20.328576,-4.081087,-67.907751,-5.316075,66],[-15.454804,20.325591,-4.081148,-68.105088,-5.346102,66],[-15.456987,20.322621,-4.081217,-68.299785,-5.376062,66],[-15.459149,20.319665,-4.081292,-68.491981,-5.405964,66],[-15.461289,20.316722,-4.081375,-68.681808,-5.435816,66],[-15.463408,20.313793,-4.081465,-68.86939,-5.465623,66],[-15.465507,20.310876,-4.081561,-69.054841,-5.495392,66],[-15.467586,20.307972,-4.081663,-69.238268,-5.525128,66],[-15.469647,20.305079,-4.081772,-69.419771,-5.554835,66],[-15.471689,20.302197,-4.081888,-69.599439,-5.584516,66],[-15.473713,20.299326,-4.082009,-69.777356,-5.614175,66],[-15.475719,20.296466,-4.082137,-69.953597,-5.643813,66],[-15.477709,20.293617,-4.08227,-70.128231,-5.673431,66],[-15.479682,20.290777,-4.08241,-70.301318,-5.703031,66],[-15.481639,20.287949,-4.082555,-70.472915,-5.732612,66],[-15.48358,20.28513,-4.082706,-70.64307,-5.762174,66],[-15.485506,20.282321,-4.082862,-70.811828,-5.791716,66],[-15.487417,20.279522,-4.083024,-70.979227,-5.821237,66],[-15.489314,20.276734,-4.083191,-71.145302,-5.850734,66],[-15.491195,20.273955,-4.083364,-71.310083,-5.880205,66],[-15.493063,20.271187,-4.083542,-71.473598,-5.909648,66],[-15.494917,20.268429,-4.083725,-71.635868,-5.939059,66],[-15.496757,20.265681,-4.083913,-71.796914,-5.968436,66],[-15.498584,20.262944,-4.084106,-71.956755,-5.997776,66],[-15.500397,20.260217,-4.084304,-72.115405,-6.027073,66],[-15.502198,20.257501,-4.084507,-72.272878,-6.056326,66],[-15.503986,20.254796,-4.084715,-72.429187,-6.085529,66],[-15.505762,20.252102,-4.084927,-72.58434,-6.114678,66],[-15.507525,20.249419,-4.085145,-72.738347,-6.14377,66],[-15.509276,20.246747,-4.085366,-72.891217,-6.1728,66],[-15.511015,20.244087,-4.085593,-73.042956,-6.201763,66],[-15.512742,20.241439,-4.085824,-73.193571,-6.230655,66],[-15.514458,20.238803,-4.086059,-73.343067,-6.259472,66],[-15.516162,20.236178,-4.086299,-73.491449,-6.288208,66],[-15.517856,20.233566,-4.086543,-73.638723,-6.31686,66],[-15.519538,20.230967,-4.086792,-73.784892,-6.345422,66],[-15.521209,20.22838,-4.087044,-73.929961,-6.373889,66],[-15.52287,20.225807,-4.087301,-74.073933,-6.402258,66],[-15.524521,20.223246,-4.087562,-74.216812,-6.430524,66],[-15.526161,20.220699,-4.087827,-74.358602,-6.458681,66],[-15.52779,20.218165,-4.088096,-74.499305,-6.486724,66],[-15.52941,20.215645,-4.088368,-74.638926,-6.51465,66],[-15.531021,20.213139,-4.088645,-74.777467,-6.542453,66],[-15.532621,20.210647,-4.088925,-74.914931,-6.570128,66],[-15.534212,20.20817,-4.089209,-75.051322,-6.597671,66],[-15.535794,20.205707,-4.089497,-75.186643,-6.625077,66],[-15.537367,20.203258,-4.089788,-75.320896,-6.652341,66],[-15.538931,20.200825,-4.090083,-75.454085,-6.679458,66],[-15.540486,20.198407,-4.090382,-75.586212,-6.706424,66],[-15.542032,20.196005,-4.090683,-75.71728,-6.733233,66],[-15.543571,20.193618,-4.090989,-75.847293,-6.759881,66],[-15.545101,20.191246,-4.091297,-75.976253,-6.786364,66],[-15.546623,20.188891,-4.091609,-76.104163,-6.812675,66],[-15.548137,20.186552,-4.091924,-76.231027,-6.838811,66],[-15.549643,20.18423,-4.092242,-76.356846,-6.864766,66],[-15.551142,20.181924,-4.092563,-76.481624,-6.890536,66],[-15.552633,20.179635,-4.092887,-76.605364,-6.916116,66],[-15.554118,20.177363,-4.093214,-76.728069,-6.941501,66],[-15.555595,20.175108,-4.093544,-76.849741,-6.966687,66],[-15.557065,20.172871,-4.093877,-76.970384,-6.991668,66],[-15.558529,20.170652,-4.094212,-77.09,-7.01644,66],[-15.559987,20.16845,-4.09455,-77.208593,-7.040998,66],[-15.561438,20.166266,-4.094891,-77.326165,-7.065337,66],[-15.562882,20.164101,-4.095235,-77.44272,-7.089452,66],[-15.564321,20.161955,-4.095581,-77.55826,-7.113339,66],[-15.565754,20.159827,-4.095929,-77.672787,-7.136992,66],[-15.567182,20.157717,-4.09628,-77.786306,-7.160407,66],[-15.568604,20.155628,-4.096633,-77.898819,-7.18358,66],[-15.570021,20.153557,-4.096989,-78.010328,-7.206504,66],[-15.571432,20.151506,-4.097347,-78.120838,-7.229177,66],[-15.572839,20.149475,-4.097707,-78.23035,-7.251591,66],[-15.574241,20.147463,-4.098069,-78.338868,-7.273744,66],[-15.575639,20.145472,-4.098433,-78.446394,-7.295629,66],[-15.577032,20.143502,-4.098799,-78.552931,-7.317243,66],[-15.57842,20.141552,-4.099167,-78.658484,-7.338581,66],[-15.579805,20.139622,-4.099537,-78.763053,-7.359636,66],[-15.581186,20.137714,-4.099908,-78.866643,-7.380406,66],[-15.582563,20.135827,-4.100282,-78.969256,-7.400885,66],[-15.583936,20.133961,-4.100657,-79.070895,-7.421068,66],[-15.585307,20.132117,-4.101034,-79.171563,-7.44095,66],[-15.586674,20.130295,-4.101412,-79.271264,-7.460528,66],[-15.588038,20.128495,-4.101792,-79.369999,-7.479795,66],[-15.589399,20.126717,-4.102174,-79.467773,-7.498747,66],[-15.590757,20.124961,-4.102556,-79.564588,-7.517379,66],[-15.592113,20.123228,-4.10294,-79.660447,-7.535688,66],[-15.593466,20.121518,-4.103326,-79.755353,-7.553667,66],[-15.594818,20.119831,-4.103712,-79.84931,-7.571312,66],[-15.596167,20.118168,-4.1041,-79.94232,-7.58862,66],[-15.597515,20.116527,-4.104489,-80.034388,-7.605584,66],[-15.59886,20.114911,-4.104879,-80.125515,-7.6222,66],[-15.600205,20.113318,-4.10527,-80.215707,-7.638465,66],[-15.601548,20.111749,-4.105662,-80.304965,-7.654373,66],[-15.60289,20.110204,-4.106055,-80.393294,-7.66992,66],[-15.604231,20.108684,-4.106448,-80.480698,-7.685102,66],[-15.605571,20.107188,-4.106843,-80.56718,-7.699914,66],[-15.60691,20.105717,-4.107238,-80.652745,-7.714353,66],[-15.608249,20.104271,-4.107634,-80.737397,-7.728415,66],[-15.609587,20.10285,-4.10803,-80.821141,-7.742095,66],[-15.610926,20.101453,-4.108427,-80.903982,-7.75539,66],[-15.612264,20.100082,-4.108825,-80.985924,-7.768297,66],[-15.613602,20.098737,-4.109223,-81.066974,-7.780813,66],[-15.61494,20.097416,-4.109621,-81.147138,-7.792934,66],[-15.616279,20.096121,-4.11002,-81.226421,-7.804658,66],[-15.617619,20.094852,-4.11042,-81.304831,-7.815982,66],[-15.618958,20.093608,-4.110819,-81.382376,-7.826905,66],[-15.620299,20.09239,-4.11122,-81.459064,-7.837424,66],[-15.62164,20.091197,-4.11162,-81.534902,-7.847539,66],[-15.622983,20.090029,-4.112021,-81.609901,-7.857248,66],[-15.624326,20.088887,-4.112422,-81.684071,-7.866552,66],[-15.62567,20.08777,-4.112824,-81.757422,-7.875449,66],[-15.627016,20.086678,-4.113226,-81.829967,-7.883942,66],[-15.628362,20.085611,-4.113628,-81.901717,-7.89203,66],[-15.62971,20.084568,-4.114031,-81.972685,-7.899716,66],[-15.63106,20.08355,-4.114434,-82.042886,-7.907001,66],[-15.63241,20.082555,-4.114837,-82.112335,-7.913889,66],[-15.633762,20.081585,-4.115241,-82.181047,-7.920383,66],[-15.635115,20.080637,-4.115646,-82.249038,-7.926486,66],[-15.63647,20.079713,-4.116051,-82.316326,-7.932204,66],[-15.637826,20.078811,-4.116457,-82.382929,-7.937541,66],[-15.639183,20.07793,-4.116863,-82.448865,-7.942503,66],[-15.640541,20.077071,-4.117271,-82.514154,-7.947095,66],[-15.6419,20.076233,-4.117679,-82.578816,-7.951326,66],[-15.643261,20.075415,-4.118088,-82.64287,-7.955202,66],[-15.644622,20.074617,-4.118499,-82.706337,-7.958729,66],[-15.645984,20.073837,-4.11891,-82.769239,-7.961917,66],[-15.647347,20.073076,-4.119323,-82.831596,-7.964774,66],[-15.648711,20.072332,-4.119738,-82.893429,-7.967307,66],[-15.650075,20.071604,-4.120154,-82.95476,-7.969526,66],[-15.65144,20.070893,-4.120571,-83.015609,-7.971439,66],[-15.652805,20.070198,-4.12099,-83.075997,-7.973056,66],[-15.65417,20.069517,-4.121412,-83.135944,-7.974384,66],[-15.655535,20.068849,-4.121835,-83.195469,-7.975434,66],[-15.656901,20.068195,-4.12226,-83.254592,-7.976214,66],[-15.658265,20.067554,-4.122687,-83.313331,-7.976732,66],[-15.65963,20.066924,-4.123117,-83.371704,-7.976997,66],[-15.660994,20.066306,-4.123549,-83.429726,-7.977018,66],[-15.662357,20.065698,-4.123984,-83.487413,-7.976801,66],[-15.66372,20.0651,-4.124421,-83.54478,-7.976355,66],[-15.665082,20.064511,-4.124861,-83.601841,-7.975687,66],[-15.666442,20.063932,-4.125304,-83.658606,-7.974803,66],[-15.667802,20.06336,-4.125749,-83.715088,-7.97371,66],[-15.66916,20.062796,-4.126198,-83.771296,-7.972413,66],[-15.670517,20.062239,-4.126649,-83.827239,-7.970918,66],[-15.671873,20.06169,-4.127104,-83.882925,-7.96923,66],[-15.673227,20.061146,-4.127561,-83.938359,-7.967353,66],[-15.674579,20.060609,-4.128022,-83.993547,-7.965291,66],[-15.67593,20.060078,-4.128487,-84.048493,-7.963047,66],[-15.677278,20.059552,-4.128954,-84.1032,-7.960625,66],[-15.678625,20.059031,-4.129425,-84.15767,-7.958027,66],[-15.67997,20.058516,-4.129898,-84.211904,-7.955255,66],[-15.681313,20.058005,-4.130376,-84.265903,-7.952311,66],[-15.682654,20.057498,-4.130856,-84.319665,-7.949197,66],[-15.683993,20.056997,-4.13134,-84.373189,-7.945913,66],[-15.685329,20.056499,-4.131828,-84.426474,-7.942461,66],[-15.686664,20.056006,-4.132319,-84.479515,-7.93884,66],[-15.687996,20.055516,-4.132813,-84.532311,-7.93505,66],[-15.689326,20.055031,-4.13331,-84.584856,-7.931093,66],[-15.690654,20.05455,-4.133811,-84.637146,-7.926966,66],[-15.69198,20.054073,-4.134316,-84.689177,-7.922671,66],[-15.693303,20.053599,-4.134823,-84.740943,-7.918205,66],[-15.694623,20.05313,-4.135334,-84.792439,-7.913569,66],[-15.695942,20.052664,-4.135849,-84.843659,-7.908761,66],[-15.697258,20.052202,-4.136366,-84.894595,-7.90378,66],[-15.698572,20.051744,-4.136887,-84.945243,-7.898625,66],[-15.699883,20.05129,-4.137411,-84.995596,-7.893295,66],[-15.701192,20.050839,-4.137939,-85.045646,-7.887787,66],[-15.702498,20.050393,-4.13847,-85.095387,-7.882101,66],[-15.703802,20.04995,-4.139004,-85.144812,-7.876236,66],[-15.705104,20.049512,-4.139541,-85.193913,-7.870189,66],[-15.706403,20.049077,-4.140081,-85.242684,-7.863959,66],[-15.7077,20.048647,-4.140625,-85.291117,-7.857544,66],[-15.708994,20.04822,-4.141171,-85.339204,-7.850943,66],[-15.710285,20.047797,-4.141721,-85.386939,-7.844154,66],[-15.711575,20.047379,-4.142274,-85.434315,-7.837175,66],[-15.712861,20.046965,-4.14283,-85.481322,-7.830004,66],[-15.714146,20.046555,-4.143389,-85.527955,-7.82264,66],[-15.715428,20.046149,-4.143951,-85.574205,-7.815081,66],[-15.716707,20.045747,-4.144516,-85.620066,-7.807326,66],[-15.717984,20.04535,-4.145084,-85.665528,-7.799371,66],[-15.719258,20.044957,-4.145655,-85.710586,-7.791217,66],[-15.72053,20.044568,-4.146229,-85.755231,-7.78286,66],[-15.721799,20.044184,-4.146806,-85.799456,-7.774299,66],[-15.723065,20.043804,-4.147385,-85.843253,-7.765532,66],[-15.72433,20.043429,-4.147968,-85.886614,-7.756558,66],[-15.725591,20.043058,-4.148553,-85.929533,-7.747374,66],[-15.72685,20.042692,-4.149141,-85.972001,-7.73798,66],[-15.728107,20.042331,-4.149732,-86.014011,-7.728372,66],[-15.729361,20.041974,-4.150326,-86.055556,-7.71855,66],[-15.730612,20.041622,-4.150923,-86.096627,-7.708511,66],[-15.731861,20.041275,-4.151522,-86.137217,-7.698254,66],[-15.733107,20.040932,-4.152124,-86.177319,-7.687777,66],[-15.734351,20.040595,-4.152729,-86.216924,-7.677077,66],[-15.735592,20.040262,-4.153336,-86.256027,-7.666155,66],[-15.73683,20.039934,-4.153946,-86.294618,-7.655007,66],[-15.738066,20.039611,-4.154558,-86.33269,-7.643632,66],[-15.739299,20.039293,-4.155173,-86.370236,-7.632029,66],[-15.74053,20.03898,-4.155791,-86.407248,-7.620195,66],[-15.741758,20.038673,-4.156411,-86.443718,-7.60813,66],[-15.742983,20.03837,-4.157033,-86.47964,-7.595832,66],[-15.744206,20.038073,-4.157658,-86.515005,-7.583299,66],[-15.745426,20.03778,-4.158286,-86.549806,-7.57053,66],[-15.746643,20.037493,-4.158916,-86.584035,-7.557524,66],[-15.747857,20.037212,-4.159548,-86.617686,-7.54428,66],[-15.749069,20.036935,-4.160182,-86.65075,-7.530797,66],[-15.750278,20.036664,-4.160819,-86.68322,-7.517073,66],[-15.751483,20.036399,-4.161457,-86.715088,-7.50311,66],[-15.752686,20.036139,-4.162098,-86.746349,-7.488907,66],[-15.753886,20.035884,-4.162741,-86.776993,-7.474463,66],[-15.755082,20.035635,-4.163386,-86.807015,-7.459781,66],[-15.756275,20.035392,-4.164033,-86.836406,-7.44486,66],[-15.757465,20.035154,-4.164681,-86.86516,-7.429703,66],[-15.758651,20.034922,-4.165331,-86.893271,-7.414312,66],[-15.759834,20.034696,-4.165982,-86.920731,-7.398689,66],[-15.761012,20.034475,-4.166635,-86.947534,-7.38284,66],[-15.762186,20.03426,-4.167288,-86.973674,-7.36677,66],[-15.763355,20.034051,-4.167943,-86.999145,-7.350483,66],[-15.764519,20.033847,-4.168598,-87.023941,-7.333987,66],[-15.765678,20.03365,-4.169253,-87.048056,-7.317291,66],[-15.766832,20.033458,-4.169908,-87.071486,-7.300404,66],[-15.767979,20.033272,-4.170563,-87.094226,-7.283338,66],[-15.769119,20.033092,-4.171217,-87.116273,-7.266105,66],[-15.770251,20.032918,-4.17187,-87.137621,-7.248721,66],[-15.771376,20.03275,-4.172521,-87.158269,-7.231202,66],[-15.772491,20.032588,-4.17317,-87.178215,-7.213567,66],[-15.773597,20.032431,-4.173815,-87.197456,-7.195834,66],[-15.774692,20.032281,-4.174458,-87.215992,-7.178028,66],[-15.775775,20.032136,-4.175096,-87.233823,-7.160172,66],[-15.776846,20.031998,-4.175729,-87.25095,-7.142291,66],[-15.777903,20.031865,-4.176357,-87.267375,-7.124415,66],[-15.778945,20.031738,-4.176978,-87.283101,-7.106573,66],[-15.779971,20.031616,-4.177592,-87.298133,-7.088797,66],[-15.780979,20.0315,-4.178197,-87.312475,-7.071118,66],[-15.781969,20.03139,-4.178794,-87.326135,-7.053572,66],[-15.78294,20.031286,-4.17938,-87.339119,-7.036193,66],[-15.783889,20.031187,-4.179955,-87.351437,-7.019018,66],[-15.784815,20.031093,-4.180519,-87.3631,-7.002083,66],[-15.785718,20.031004,-4.18107,-87.374119,-6.985423,66],[-15.786596,20.030921,-4.181607,-87.384506,-6.969077,66],[-15.787447,20.030843,-4.182129,-87.394276,-6.953078,66],[-15.788271,20.030769,-4.182636,-87.403444,-6.937461,66],[-15.789067,20.030701,-4.183127,-87.412027,-6.92226,66],[-15.789834,20.030636,-4.1836,-87.420042,-6.907505,66],[-15.79057,20.030577,-4.184057,-87.427508,-6.893227,66],[-15.791275,20.030521,-4.184495,-87.434444,-6.87945,66],[-15.791949,20.03047,-4.184914,-87.440871,-6.8662,66],[-15.792591,20.030423,-4.185314,-87.44681,-6.853497,66],[-15.793201,20.030379,-4.185695,-87.452282,-6.841358,66],[-15.793778,20.030339,-4.186056,-87.457309,-6.829798,66]],P=[["Overview","History, Captured in Light","01   /   \xDCRG\xDCP",0,"Documenting Cappadocia\u2019s Rock-Cut Heritage   \xB7   Hi-Target V700S SLAM RTK",0],["Cliff","The rock face","02   /   EXTERIOR",6.7,"Look below the upper openings for the entrance to the lower chamber.",0],["Entrance","The lower entrance","03   /   THRESHOLD",14.4,"Follow the recess into the cliff. The passage turns to the left.",1],["Passage","The narrow passage","04   /   INTERIOR",20.5,"The camera passes the curved edge of the stone on the right.",2],["Stone door","The circular stone door","05   /   INNER CHAMBER",32,"Look back toward the entrance. Select Inside to see how the door sits beside the passage.",3]],M=[["Cliff","The cliff above the entrance","Drone footage \xB7 DJI 0108","Aerial.jpg","data:image/webp;base64,UklGRi4JAABXRUJQVlA4ICIJAADwLACdASqQAFIAPs1Wo0wnpKMiNDS8APAZiWUAx2TVEGBffc3fDXWhJrdnafLv4VcgPieY7vvoMIm6N+k0hDjqULY8qe64MODw2eL/WhyEqeX/kCZ6gUQJcmDxYmZ2NdBysvUHVff1d4aWcLlVSt7Yhv5bvMcpuXbuapQJqwp/nhGUW+wT+GFw2fEMvBftzFwe4zHyytzGfqdPw3p53XDr3zwdDA5b6uKeQDdMjsKohNPh5VhB01rQkeV05ls4v+eFNbbG9cg0dH71L0DXjAHZkfJ1eFzVV0Ggi7jjhs8HQ3OszHQekkQHA1jFDnrakjdalvGq+hXbMve0TdFYoiaJdRMtWj1Pq9dhVAgU2z7Vnp7ky6p4P13lfk1jnNEbQzGyib4Nv0z5lcGqMn9p0WeQwfUpYGed4cM3EgpimGLGBiVZJyvnEB/TmSYLq8oocmavJ2MMHSSgJbaecyjq0DE7ylagIDCfCjwhOENxoWN2gAD+a+Pl1OFzEap6Ufvgl0I+m/yQiizASF7Nl+/fWwA+v3dFkkVDW49UD7ylY0e2+VpAOomSfX4btgehd/8lizeIP+N4w2eZBGEroIbIk7niE/7TmNEiNyHl9TzstOa+AkUUudCeW826Ogs5xsvZ++Ttv83JUVFnzqb91iVYhTrvdzzj244FIuzLq7tk6OuXsbG7kTnCO+zzsOM+oSOD5pKJSDss+DuJmlYIkrmo3psnjwFPjAEC0nqi15bpfsPAgTi/DwTHuaby3W6r1zMUVx+24DZHn4SEOSvRT1Zo7vsMXT7ZeNrn1hMATjdXuHQ38rcqXj9WyyUlprm/iNrlU9AGf4CzcDe2T+K1czPlOzARDy3FqkKgUewCNzE1cspBaV9Tq087mtp/0KLzlB358UGzfObL5BAOadwJKx2kZDaELMsQz4VFpI5SqfoLgn0Q8FMtAFm8S3HFRrBU0QlkiJFKWS2Ql/aYdY5/jzmGqIQzUiKgkzEpUOovPrasttVgAAZxRf1s8VQ7WeJ1qCyHh/j04BXRt5XtPjuZHSr5aPjtEDYSCgUpB0PN1h4EKz6P+HjUP35OeQGW4wnbBq+cKm2nFTleBEF/V9FtWZmeDtxypzgbk3IM7laBs93ZGG5ALytCFbOlVnhG6a2Dt1RM5dE3VGJLBCY8XAZgdW/nqQRWS5zhhxuHOpXjjtqPI5GtANBE4kepPhpHgLqymJfXWZwBpz22v5owDxsZeI1lgyURDIRySK8Fpje/4chViejzozx9CKVfvgOFXmhgF1QeRUcV2TSaC3PrSu8FD68BTmn6E1Zn/zVLuZ71EYIeUGMbwIrmzp+c6rzJZvtmu7hS7xmlDXYYkZ7N0wumwBRhiCfyIXI8PfT5pPeHART2q+fA9kr/MPMJgiQMxGNqGrr94x1t7TkcO36jPxbJEeOc/LHzopwJrlvn+ro1oYCNDWXOOnibEZqwLhjLnuFA9Libl8tVoECMxFnEeKN8nLiPIIOLvuZs3ZAgxHwAxLDFuzs61ZkBmPB9uDBCh3S5M+B9p8gKONRu2kdFqwKylD84KWh3+4EwCWkLkoLsFZAZuXNphKDiPs4QU5bA6H19aPLN8VWiZmB9udZrWgQJDnDs+Htoy8EEmYv43Arm501YgRtcGuALvkcPjKNnTnebWWG093gOrd3IfEcv3NZLKEL2UWC4ORACb8ZXmx6n8svvD9yQ+BYw0eEFPSzW4uUVHl0EE/cPOOIFq+tynPbRSwkiYPY2jyIfuFrqEyWTzbfN21MUiZKYypelBpGV3LbAOS/vnkegvGIrROklJHQttCl26iczzqfQYNOtfYXuvoaL2VqWwUSh696OfuKduIxmNoJKJSVN3Gb4ENImI9fQuRel3UUBG1cJGlRLqpYGFn1AlKoM2KhninDAiX5y870AlLDGuzQQGgXTXKB4jOYDk6cWeUpXsKkjMZ2pNseUBnpb/Fq0e7gf7nYunMJ24E87TkURDiz3XmXlB3VxTjlK7ZPBRcHy8fymKyyABNuz9InkfL9xosPZj+lAYmu1p1fOcGJIvNdhwwzVSV4E9GR54Wja5Wyri8e1rM2D4cDaGFV9iX7RDQKk4zN7vVpZMf7Ix6l3tOJRdSS3bY6/Ide1RI6iS8P7+AXF4IUXppn2pUBjFgVdE8ahjs7s4s4RK5LQHq6HdWsjqT1C08+gRXqD1bgIaUbew9r7LyTOyduVjXEfyto9xAUUfwsal6oXS1fRvI3UBqZA2ls3U9DlgL8Y06oPs4ieYBRPpMXUIWvNZy36SAwcZkQ7/yj7hRH78Z/1E0cWEcYHdjdgBSa6HP1LUGQSQAm+0WQhuCYtTXpqTGn27nbSDDbCg28Xvxws2JkW+KD9THS9CJiK+AojqshVO4vw6UocBfpyg0Y0ATmSePoY9Pwrm6xlfMNg5ZMVw4sGSB74wzRc6Mx+dnyehWVMR19CyH5+qE6DjinA3uw1th0dELvH6lyYhYI8PScxQwrG8np2ZNeyAn/8W9h6P/UI6flB9H+QCCRP/vULCa9fbtdJnoJ+PrKX50oWXBjViWYEu1RLPKaDUAmTSTTSv3uLq0+rv9xTAvhyH+UhrusWYcBdgwQlPIPYud+tcuitnKzXOCyugFLTXKLUFRNKxI4hIpmYipXTW1YqdS7ju0WT9FZJTM5gbNHInJg368Fd8tjfPDEe5Yw7ZmgL7O+l09qua06hADq251oROxVcZRRVZG2WalRp0rcb7U7zBqtgQth2IsyXD6dhwEYnp9omOl1bkjDixkekWGeHuXzBbRBSZFSBkcZ0XCnSNOXX2Mj+NEm2NQ20S/OVzEJ8BSf7ZxCM0JXR7+hhKA9KOxZWWFNYptSllqJhcPE891QM2wULinQBX6EfjIX+W8dilY8J6+ikfgjPCADrSDGMLHf5fh7AfNWgG/48xRMBU2Vod8PJZbdwfHkoASiz7zyMNrBQieOlsVmDUgoRZEBCiNPewVLFpkI8Rm7u2gr5L62K3FZ7ZM4zbnTUNEJg6IZwE9wF81pLUlQejlLUsyiy2A+E6o84KBK2YOh/MprflcocSJiBOvEl3Psoa0q5+354+Hg9wDJsW27EEJnEb603sS1IdV0TivXBehVJxNIA"],["Recess","A recessed room at the site","Field photograph \xB7 124917","Recess.jpg","data:image/webp;base64,UklGRmoIAABXRUJQVlA4IF4IAADQLgCdASqQAGwAPtVcpEwoJaOiLjLteQAaiWUAyFTqTj2PL6P15/puwWNxdu80UHcy6Vzk8r/9eEX/9hk17jN7x6mJykp+cAWWzAxRl4VA1pNApsf0vok40WuqSaqPFnoytqpMhNPECUz86CtydH1QYBuj0pwqJTEceS9Gq5u7RHfONwXq64vpJSufMDip0lh+1sPFNC6LqH3AyicnmslBi6t5ISukpqHe52icZnoS1xp9cjGf62FhUJ/boBL6YcazG2ZPoxOl0+YuCd8o264PYMZLs0rKJeLEVlBVcU2rI1BI/Fg3TjYvm2EYawT2UFd3l+9MaT7ByGmtUaI8QKlPYpHu6oe3mFYSfzWBUDR8j7JPRF702Zd73mCnffuS/Mp7jBBCRX3Lz4kIU0Ma2Pr0xndrCrb44ISBr33d7UsQRaog9J4sHlCFJ5AhJbOHiVINBwi1ZCO/C8L+ez0oHBn/I86E5jMk11cVUlQYzlejVWx+w2MrDxTqU2g0WzoOoAD+dZWSs/RV7gjV/nsMqiGGzbPZ7eYIwnBpoem1LQukpFBDT73yAsc3mCgU+hkYsmPGIZ+3GGL8mK2JWDF37mqHAUFqEJaa1A4W/ms8QrontaAsnkaPxkOIKX0R/Xwx7ZcG4ogaQKgFmJI0MEcC+tNsj0y8QAFkwmhOs/Gjo4fpkhgSr0CyjQq3+CXX2k+3D7qtMad5zH54YKZLfyuJm5kCkosdY7GR4hb4HFF2JECHcTlxRcKqCW0U3BU2lAqEq1Ld2wr0p1pW4k5hJy+D2EP7mHCD+eMCddrzr0uU5O9RrN8iEK2B6fi8tI1IUZg4KIxOmbJBhLPzpJl7yC2sDSZlRI6GXlEWhSeis3tR/Xibjmn+tIJoEMibpe87qwuFycNK+pQj59alWCWddSE5XKAtmGa/TyqO/OjCLRO0w8PX4KRrQuFncBu/WnPop6UKJp3p+4eIeuqbtqpFoLKgRRPitGecYgWowmQHPU6ZcZSZ9JV65Ch4PzP34y7NhXxLMZ8G63VbFCIhHNtvGi5wgm7NcUCfz+FnJ7p/vH0odMKUJwRmGRMaHdGJ1JF4kb/IVh4biN9twaulMGH7WRGlegNajIi4gpGTRqyJblgJRtczP163GDuSG+ju06+fdrVQGdTTH2d68X3XA3VX1XfX7bEwVHQ5hKlrdM2xFIG/OPX90bsXepTtAWEmJS4Qr/+/QsRl5Gfx4D9Q2SRx29FPlTnPeNhnnB9+fcJgqMKfx0KD0DKCuaAWwrdu7gj1n2zLFL7LXjOR0/vNjBDQBRXhnTykJksQzvDV00W8TqY6/xn5Vw0c31piHK8XD9W6aNvG/MQo99arSZTlcNAg794AGDYuinFg0Kbro8uzVUnf+vum6hoX/Ko9Aj8X5IBLZXw3+r9JIKmkOU8QdsK2XC7QA0BZoTOcuM38ctRkl6ZnYLKQ7YpiEXnMLXMeLf4vU2Iw4QXncDh3JIdcFKILhBzGTZ55XPgPodZtKAGdbLmbgfATybgiYPl/Z7h9dc+Ln2OlPFFmyPYKbWFZWeAa8EvyiDlZZVErqIqaZfPiPLV1ogTPS4iHnURYrLG2OwHIw3yonsXDyO+a7XRJp+V+KPNP1mgScZ7IdzS4bmS0NLN+d1Pf4lFpp8kZHkQgQHaYf5kUM1Fo1WN0JaHmyiaXohNz+5sMxAgf90rt3uExtdDRUvcP6jpEMGKEzShurf9EXTCC/ksEHAzvAZc03nyyOS1iXA76fXZ/lWwv9ICut9eUcHJdxeyAy4cs71ol30J/9cT4GmD5aE8OTubteCLZEViQ/e2yArh8hFRH6PDCGpOtepZ9j3C5v/7PWkfP12KaqFi95NCYkedKge32WqGIjmj1V4gv+4NfCY0x7KhySjjlo2Pa3KY3oPisi67I2mmuSNU3n4OLavPgve6DVsSpUPLjzJWqq3hl87rWYqBvgYJ95Spbnmq0JRlWOduPLSYd9BWQQmfdn9Ysf4E5IQgpdeiqW4olpYkjoLitdZ/2IESemM2AnL/HC7jmD99/Bcrem252y2DHWL0KKhfwIHkJFDkDhBPbSMOhIlC6+EBJL7i3BaER/YTIJpfwkZ9pQkexvuxJx2JA3JFsNVmB0PWnlpsGzM4wSeix6HpNpOTYm22/K7lvXdvOCAtN2arooiKjHy5a1IdxgT9oRrHUsJ3FMpRgFpHNkahlS5Y1ICLczXiBiOhYmJ7kHWSFTq5CMAmoDjyD/kCfQN5DtfUvxitBaLwvQAFOiU9We3ov24TxTT/jfVjd820W3fWxok8lYLe+szsHs4O9cpdhHLH03Dt6sHIfirTxrFyO6TxBbvvW9xpSyaf4S2pKeYTWkFIij4LloXhGEq7fjRjYgXEbX1/rNLAZ8LoC4ugC1P/yVBet3YV5HpUBdoqDJRB+blBrZMfyXqK1iMpL/szmWPw5P8y2HYJsCHtSFyspns63WJYx8IiKU8mPp0mPA3JHDBXtlQ4zr6fE5qUTTQUyIYjrioagNq9R202v46PeOofAneioTKwvRwov7fRZWzycnaX/mt5IqI7K5rESQus1LUsQlPAzv/UAcKT0HB2Qlda/XeLDbGpW7kxs5JAcjC4uN00r9dgyxa4oPJBuoeSE0e10i/3uW2vSwpQtRsTIjSLx6+uuGMBf2wz7sqzf+aQDJe/bNVCTOKtnsqEgHZ7vUapdYxRTMrDE+vQATK22kUx/fak88kYAtwydKA75UGi+hBRUxojY0xn5RrZlGZ6u6ePCyKAwpnhFwCIpCIT8jUtzUG0AyetTCNGwP3MGMpZCMptbo93bzpGoUoBrxnI/53UF9gZBs5iIatucUnMrKoEwHuyXHToAAAA="],["Survey","Scanning beside the opening","Field photograph \xB7 122842","Survey.jpg","data:image/webp;base64,UklGRvoKAABXRUJQVlA4IO4KAADwMgCdASqQAGwAPtVYokyoJSMiL7c8OQAaiWUAx90LfXLiNim+ha6GJHbx7VZf4LPlPSqOdueT/9vOT/AkNCzz8E+AuG+Y8xpF1P7AsqVqy3ezdptzu0oraKz3UTag3E7WmzDlv13Y4zcTJCbQoum3oKaAOjiGCnssxCViZf0bOX4m96oCnKvGkldq4/SlYPrks1oGqDZyxkqs3pHak5142Kh6gZArzG/ECIvNyfw1pOTkBafZQ6B8OUfIgQ1Sur80EdfBTeR1HZL54tYOaV+lG4InMGXr/1jiFdjsivSh3ctdt0xFjSdU6OancfO6OMchQX0CotRR3iDEAL+fyLr4CXFRC0/Bf0MmDrg/5RKeGFWR7UC/mvfV9WQngMszQ3FUUTPhU69GhC1FSkuWBuD1HBNcWPCiQ68nN3woDUnKOLq5Oks//ueXYNoEPigE+Y0wlfhyyDhldRypVl5bvvxuAWAb/UMWH0L2vYCWY/P0FPFGh0THqiaQs5Zehkwb5hK0XpyNj4BahYc9Nt6X4DcswkAtygqpCXzn/NTN5OPpgAD+uTf0Og6CTBLl9zc1NnIuOsk5Tv08zGYzSb8QfhFK2Jrqj+SECGZiCeqRA0hlKa36t2hb9icR2a0lbxq0OiInCfjY3w2q4oIUhxX0tHSWyM3xjEF984X6V49mN89/wZ16IP3or51nQdt5Us/J/YHOhkupfis30UFdKAodeMr/K5eEi3g5Il8tutX4eu2s4wRwrkJr1T14DjqWYBkozdoBaBYXnkd3AXTJVgNxZlcD6KSOCrYSqnfjpmjcTGyX+p5xsc4KZGjU0Syzwx6VlqIN+Nc5UPRlu8RUAfxcLn9JsMm0CqCRmlFDIVrK8wh2vWbHO4gbFiOHorn3jPeHihdaCXwKwyg/LEbwNG8Tj3c9FfoqGdcbdojKESUbNrJOeJkqx67TG6cRTQJqniKHUQBlz0BplRYpyeivF1WB4W3g+yF4wlkl7J6Udz/4KuNPhqs31POpOgoZ8d0/3INNhYZi046J/vtfiQ1hg8JrhXkGbf0h/8S5dJestjvJhhMHoYFDYyFmBibWofXuOEpIYJ/ni3hNjebHkjujHxal2lij+UHLSPiL9g+WnDNk3ENc+10u5hI84gaXcbakRzpVASa/k5LxHMoqV+Ew60afVubGYJww2KjhKvZvimQXke5AQmqppAbf63yKADczJtZBCI9V7p5gZIG1anAAgoqNjra8FBwca9aMPgLo66kK1Nd5+S9U97O2Ii4IwtjtnsLWjFxrd2SFi3iN5mR/g/MOtBwVuCauM4EE+hf9Sl2TzENHvrsArJ/R/gpsFdP4/7SsYGLqj/79Y0mbSo6t4BTESEqH3iErWau5wvtp8/i0rFKiAlhELO7kv/Ipu3F4KBU7INMwJl7sumFUHpyZyMSanp47VN1tUlodt8D1raopP1m34e5aya3zQZp5jVacJmgrKqgiPZKsH/YC1LL2IOAYK1bIaacshcIIFDO35sJwLGrzz/wBs4i10NYPSbE3tlWu2mwzu7QJJ4exWhb3R9Rtbep5roSUAkz41imiY1QLnQx6/v8YKC5aoQvDPCRjecFpT6V93sdkbXwlc2YJ+vOD0BU+g2NudiYmWvq6GXO8bC/IlTi0F3lvqCTxlgiDU1Hz0LC3Pn9/9ar6Q/faFcMh+NNVga0duQiPgcVXe+BuyzGOG9B3V8jWmmRIYcH02QfyIGGZ3LfZljxsZCpbMb+S0zAnj+GmHWWV4UurJZEzVYIQkkgaJRaORhLt4okI5BcpAF369/dgv6fnt4cmGVsRqpljBj2zXQk++j9w0SEJmRACG1ipnn7xRl1UZSHpKsLrgBFmBfuOeBhadqrOe3EpyoJ/ifyH+u5KQsgyeeSxLXAc8qqWCpLOWobd0nL1WANhbhUwsvPU/tpGncyhiWyOQ4HNZGK40iKE2i8fYZhuN2HvhJqCSypQuQsSIAMWqC4w1wJcqVRNa3jS6clcchIifIyofcLqtpEPVDAf0ocPjjF7AsbSao9v69gF54zFXNP3woc4pGog3RX8eG4t3sqUxwB9YTycafp3MQXCqG4opdUX/1Bzgza0RKednuyde13mCzgKt9CvqRYhYDrv1WipvKXgs8jPxj7WV5Il2N0OhTpIOQOOIdAnOTGsssgh56sfKzkiOVAe74D8ZYRC/Sl8ZeA13H4w+LH2gqIhM+f4dHx33EUTRAEHAdF52y0LGgZKW47UVQ+NfEZp5Rea2K0A9zVwDPjNORkEUlnx9VuIoY3YW0SJY+AggEymONIKiO8Z60x1iUQ7VFgXi6mLdGspJNadpTEczJgNcp1URu099FmjeAK8lCuaR1uSRO07T0+4QuyU+vC30VEF5giOMV7E4dxTKDNnlLrwGGIKSGRVCnpSHbKU8skWXsEgSk6LdOM9gaUdRZ7ku8neg6CmJEYTv7q/8eFbk4g1+7ro2OU0cuxuWJ9WPxBWDjy8VCZPb64mlTYjEtNGS1vCdZ+tn2VZnxOSV4ONWeLoxNFnzXNpugp0oKYeFEoI65K4QY6492n6Zx3UT0nTUwy5QNj1BJW7clqbEQ3gLsIgHFRT+RZOaIRGnBcHJKkaWHM6NMg8DJCnoAfElkc052dLhopjche5y5BfDiUrFxPsibCbjdeCGwO8EUwJgtYvmD/gNMrgb5dyd2NAwyOHPZKmQrRvcmltIAsJcJjw68l2C02T7tSUW7fMoN6WwwnW3Bs/cbsn6K47JYNAFb/yfa11WsxPzDBoK9dGIoxMbAyh43EwZs8El5ZD76Yl4O3zwnmjJUQUQoxlrTttCSmqlyk4z6j/8u/94QaxEcvGjDNW4Vr6ZLGVvvY9iUcjQnmuh0vuu5grX4i5xuGIA7kh7Y7hSXDaKiNrtQdonrfYKIyCR2zoPIjeoqjliepzxETfdlje89jFhfmTXMlD/33rgMA8BhRfBHJBkpAFji0vulPjPdv+lUli5Picx34CS1z7USckkspWX4Ssy9Gm7OUKcPuJ+Vv2eY4Ouj1OIfHkgCIqxCHdBsje4zc+icSEO8/StwIKiA93K0jti8wDW5zVNlMwpKNCGZp1yB0s1/Rzfq/tp1NnkxZIgoPbfBJBBwFTormYWTmEYGnKi2zR8aOSE5P1RKjXeINA8O+I7NnOWDr2GpDvlvyDZeOBus4qJ3K3rjpj+b9EPlXa6/3/nMAZi1mIGrTnqWSptJGt3dIR8h7JDPihXviyIIdVxOzj3mhV001IDWp+MhaxT+s1wi/i4cp9mkomOs8no50tR5PaTektzSdrZ/B1YQ8IXdDlILSU0f92/8jERkLi6U8fCRjhGPYfjo4Lb3r0pCGC2cbZJnzfQQVlIPbNtZVGLElBzsyFwLbz51nDAZfVCOscrHzJYXrKZTcruRcNZtbbhf5AbTj7048lP9fuuC1NmyS8OMykhgK4A6RPd1NDeFQ06LJk+YWBbJYVDALDqxf/fuCQBekMaVM4JutiaXQxrTCpDAjHZsqkXx5Mb17S0L565wElk2sk+t53AV3qWRQDYEFXunytWJ1nDfvycL3oEvW7SyO6ZTTofAQAcZOlFTnNMiWlfUWf4LB9cx++6ZSrfgL/YhhwL52oHgnPqFANrFIK3lWXqcCev0wuPmPsJFQyto5PSsZGK2vJ6IOpxuFJRoHwwzuMgPEcpmovEOfwjXnMYcOEyIX4zjw1druUDHBaMhtPCk0+n+pL5VSgAA=="],["Stone door","The face of the stone door","Field footage \xB7 121734","Door.jpg","data:image/webp;base64,UklGRpQIAABXRUJQVlA4IIgIAADwQQCdASqQAAABPtVepk4oJSMpK1RsMSAaiWlsAcgQjDQvdfjGoq//fXxadjczb+Y/5n3u68ywRCG5pjV5+DWF7+Fqy7w8ItfByTSG86kWozbID4k6SD1e8k9FW2TACtH1Wf8FpodY2gIZGRDH7xgSw9H8FZ+X7JaYuiTgpD+NdIHoeu10fi0on5QuwWXHoC3zGEzUXG/nnV35qIY0Trl88ufOoLz8HNb8NOZdTlIJPdLDXOvkrRT4hrlOad2chuiDLxNtYb2NlhxDCvRzSrO7oFll1opgu1NbCmkQiJjNWyBdx3olPo1+vmQP6asa5iNO8FPnxXVuVJG3KPoQuwRnmoF71+mgEWr/HvVPB4F3Lg0L3kY3MZS8TZm3ay2og2lMslxmcQyVNEm9wQxu1bFBJV4E32IKVdSC1hvEXq5596l4rvjYfWkQ8jlQ2YnaB39ZaMC6WiYBsTDvk82V3zT+4wMXK6vlE05Z2ywFv1rrmEBbVQjmxs3ox/MgWUVJ1f/ikPBztrkxpVIrPeU3QGp37jFZEQn9PKYYUEUXuzCludX9oZwZW7kiDXcw3sIsgR37g3zB9TwUM7KCIxG7XyzYUAxgjgO3B1RIU2+x/OBjJbDYFCf+zVV8q6WvLGJcCitW7E60P/NnWlOkAZ9L3RTeMIAg9cZ0fifmD4BraMr9C4Ku5GgS/zpanWTD6UCotMFXoMI8cOwEAAD+8cqU5git6geJH2f6o2iPmpe/ByPtWshn+6eS1iosbBb0rOJmvXKM3FhKYSymBW4+NCU+9FyGEbeiooSpXV9Z5QsW2TFY/5VVPn6xrBNKgpBs7DyT/v/RlkiDn8VYLjUle3DsQ7iN0MJqxWNtzzeOZ5NaRwODxwWOjEVv0KD7c7bR7Tve+bGsjgfdlSploYFOjn2liNNBv94/29h0MRWc0fFHZ5uu2HitQieLCZoCi3UhZSZQiych3IyhkzRJFzhEYVZwRXfHIwdx3aweBsn8/7yuGCMHoeb1lTS/2919gIXToEzGWPhwwEcI8fOElrFr+f46AJmG1g21ijmDnF23Co70+UYC1yZeOjyQno1cQ2koX6+hAZkV2Fr6KTKYbfLfRGJb80HYYnYNbXNDNe3BKWLF/gOKd8w25UWTGdiNhXWxHrJ5tipMc2bsK4KOgN6yfTuFbPkHzaNgB/zXIszeDK6wiN1/visnvwo+sV/Yf/uFDMP05VM32CoX29da+zZTs76kdb7MUZIUrkEGAkcRfrI7hOJ+m77/undA8FqOiE2vh+jUIFA+ARfTNmydYG+KgnsaBq/F167DRIcDAMGhfpmHOeWBh7ZwLvrTCt11m1lDrClkgdfj5nwAPYcO1U66RFwYXDmEsm9fzWtva6pQy5xxtXfBpLVpmPqPaiJ+3LoKHN/VDYCIYZR2D71HEyw8A4J317XGbnIjQCWhBBC4SurSISPhD87k6krmHPwMLCDgfScBUDbiAWof6kRikRWxNPPgANdTMfh6CB2xgS8+dNleAZFaGGy0GOoqEyJPUdAYoZISbMGRgarthg44HOyw3p0vrYrQtgOL/w4L55mddSUPWN8wcGVYuUl5GTiiD3mCJDMfkiV6SbTb6Gw6vYQt6hcnjcFXQR9NC9HaEAEsZVrJepBd0E5L6HNcQWVsWogpP3m4pmSn+LGWJIq5Y1k/s0wI+VlqD54j7BtLir8xairlqGl5VEFSHinVw2z46zElvjFb/brBzbfR2FsvPiStobJhbZARaEV2AgtRrKU2pDIp1CWlDNhUlP0kqHwCPCdyJ4nq+3PeNJTpY9xeNmOcfbieagAE90a42OcJVbz5uQosC9c71mxmjkxTrlBN3ImBx2rARW0iEyYG6wy6rnrUQ2BK4T/K4BpCMHzCM9+u6xvzwyyzau9d8rn0QADgXM7HMQw/o6bPS0qspb+ssk/waor5iF282HYA+mo68+IN40giCeaZdLet94a9/lalKTdfcjRMelGBO4V9oD94PKBfCsKOWD9PdWo1AchZK6aZgJ7ZdoXUcSsGr2Mu9AqzxYZNPFAfD7K5rm92R+GpiEOixMJv486LRuHNfgyKqu9ILNR8YtZTopXPTjK/crjvnko6ekYWviyt4M4nBF2rRFGLyieX0OxUHnIi02MKpVvGbT5t+H3EWJw8GsCJ1jscEU967fwlH5MRryFNkFXBj6+pQL7+uth0c6V/9nSqS7+BztbpgkwLLShha650aB5nixqQarJBNUpqyE2hbcDqI/+PLPgBc6NlsKSl37+BTfs3Y88AdvaL/B+NVXtuCaW1qPi5Bamd+S85uG9LbckxA4A/cf0K6fOFjrP0kYwQ3KMZsK0CXXqlGlIVpcnF1UKCH6Rqt5FBEZkO6SClUuQfG8JgSxjfvpOPnH/9tMG+5JI3m0D412VwpkWZC39l+yhaOfcNyPrnbDvqcWzWVMd3xHk+oiwuUXehAeviqLK+W3iBqL1Y5lqVgY9F6y2Zh6C5vVCrFWESH3XqJD11wa5EtFhBineFiluNk1qoj/Gu7jqXcgZztZwA9qAMzSZ7kfzSGMp9KM+djZkcy5/+DMDaLh3Clmd1BiuBCofIIewjxL3Kx7NNosBmcRAYvlyjerakADjbJ67bhB1LxfN3p/evjozk5+nqZpDlC73iVt1jBTsjJQU8/Fxsb2whuC82Qt0KswqsTpQaQeKzdtS8rKvbGHcOzkfbluBc6/stqb21J6GxXukY6mxYcV0TKrO/xqYHnvgD/x+P4FRPDmuRugTr+QnCKqkxMTfq3dQNC+bpiS3N8PD3omuLqbfdrrMhHz1VJPVPX3PncNcut6MhOYalV/5Jdx3FQA0vS/3+I87b8hdYCgqlkGEIV2ZWxI9O+gKeP1k5QvTuUQsRq0W8mcXnmv3cHhiQM+IgYad6Q4pqAAA="]],v=0,A=y2("BjAGMQYyBjMGNAY1BjYGNwY4BjkGOgY7BjwGPQY+Bj8GQAcsBy0HLgcvBzAHMQcyBzMHNAc4BzkHOgc7BzwHPQc+Bz8HQAdBB0IHQwgpCCoIKwgsCC0IQQhCCEMIRAhFCEYJJwkoCSkJRAlFCUYJRwlICiQKJQomCicKKApGCkcKSApJCkoLIgsjCyQLJQtJC0oLSwtMDCEMIgwjDEwMTQxODE8NIA0hDSINTg1PDVANUQ1SDh8OIA5QDlEOUg5TDx4PHw9SD1MPVA9VEB0QHhAfEFQQVRBWEFcRHBEdER4RHxFVEVYRVxFYEhsSHBIdElcSWBJZEloTGxMcE1kTWhNbFBkUGhQbFFsUXBRdFRgVGRUaFVwVXRVeFV8WFxYYFhkWXhZfFmAXFBcVFxYXFxcYF18XYBdhF2IYExgUGBUYFhgXGGEYYhhjGRIZExkUGRUZFhliGWMZZBllGhAaERoSGhMaFBpjGmQaZRpmGw0bDhsPGxAbERsSG2UbZhtnG2gcDBwNHA4cDxwQHGccaBxpHQsdDB0NHWgdaR1qHgseDB5pHmoeax8KHwsfDB88H2ofax9sH20gCiALIAwgNiA3IDggOSA6IDsgPCA9ID4gayBsIG0gbiELIQwhNCE1ITYhNyE4ITshPCE9IT4hPyFAIW4hbyFwIgoiCyIMIjQiNSI/IkAiQSJuIm8icCJxIwojCyMMIw0jMyM0I0AjQSNwI3EjciQLJAwkDSQzJDQkQCRBJHEkciRzJQslDCUNJTAlMSUyJTMlNCVBJXIlcyV0JgsmDCYNJg4mLyYwJjEmMiYzJjQmQSZyJnMmdCcMJw0nDicPJy0nLicvJzAnMScyJzMnNCdBJ3QndSd2KAwoDSgOKA8oKygsKC0oLigwKDEoMigzKDQoQShCKHUodih3KQwpDSkOKQ8pKikrKTIpMyk0KUEpQil0KXUpdil3Kg0qDioPKhAqKSoqKjIqMyo0KkEqQip3KngrDisPKycrKCspKzIrMys0K0ErQit3K3greSwPLBAsESwmLCcsKCwyLDMsNCxBLEIsdyx4LHksei0PLRAtES0kLSUtJi0xLTItMy00LUEtQi14LXktei17LhAuES4SLiEuIi4jLiQuMS4yLjMuNC5CLnouey8RLxIvEy8fLyAvIS8iLzEvMi8zLzQvQi97L3wwETASMBMwFDAbMBwwHTAeMB8wIDAxMDIwMzA0MEIwfDESMRMxFDEVMRYxFzEYMRkxGjEbMRwxHTEeMTExMjEzMTQxNTFCMXsxfDISMhMyFDIVMhYyFzIYMhkyGjIbMjEyMjIzMjQyNTI2MjcyODI5MjoyOzI8MkIyejJ7MnwzEzMUMxUzFjMXMxgzGTMaMxszMTMyMzMzNDM1MzYzNzM4MzkzOjM7MzwzPTM+Mz8zQDNBM0IzezN8NBM0FDQVNBY0FzQYNBk0GjQxNDI0MzQ0NDU0NjQ3NDg0OTQ6NDs0PDQ9ND40PzRANEE0QjR7NHw1FTUWNRc1GDUxNTM1NjU3NTg1OTU6NTs1PDU9NT41PzVANUE1QjVFNXs1fDYxNjM2OzY8Nj02PjY/NkA2QTZCNkc2ejZ7Nnw3MTczNz43PzdAN0E3Qjd6N3s4MTgzOEE4Qjh5OHo4ezkxOTI5MzlCOXo5ezowOjE6MzpCOnc6eTp6OzA7MTsyOzM7Qjt4O3k7ejwwPDE8MjwzPEE8Qjx4PHk9MD0xPTI9Mz1BPUI9dz14PgE+Aj4DPgQ+BT4GPgc+CD4JPjA+MT4yPjM+QT5CPnY+dz8APwE/Aj8DPwQ/BT8GPwc/CD8JPwo/Cz8MPw0/Dj8wPzE/Mj8zP0E/Qj91P3ZAAEABQAJAA0AEQAVABkAHQAhACUAKQAtADEANQA5AD0AQQC9AMEAxQDJAM0BBQEJAdEB1QQBBAUECQQNBC0EMQQ1BDkEPQRBBEUESQRNBFEEuQS9BMEExQTJBM0FBQUJBdEF1QgBCAUICQgNCEUISQhNCFEIVQhZCF0IsQi1CLkIvQjBCMUIyQjNCQUJCQnJCc0J0QwBDAUMCQxNDFEMVQxZDF0MoQylDKkMrQyxDLUMuQy9DMEMxQzJDM0NBQ3FDckNzRABEFkQXRChEKUQqRCtELEQvRDFEMkQzREBEQURyRRZFF0UoRSlFK0UsRTFFMkUzRUBFQUVwRXFFckYWRhdGJ0YoRilGMUYyRjNGQEZBRnBGcUcURxVHFkcXRydHKEcyRzNHNEdAR0FHb0dwR3FIFUgWSBdIGEgkSCVIJkgnSChINEg1SD9IQEhBSG9IcEhxSRVJFkkXSRhJGUkaSRtJIEkhSSJJI0kkSSVJJkknSTRJNUk2ST9JQElvSXBKF0oaShtKHEodSh5KH0ogSiFKIkojSiZKNUo2SjdKOEo5SjpKO0o8Sj1KPko/SmNKcEpxSzdLOEs5SzpLO0s8Sz1LPktiS2NLcEtxTDtMPEw9THBMcU1xTXJOX05gTmFOcU5yTnNPYE9yT3NPdFBgUHJQc1B0UWBRc1F0UXVSc1J0UnVTX1NhU2ZTdFN1U3ZUX1RgVGFUZlRnVGhUdFR1VWBVZ1VoVXRVdVZoVnNWdVdcV11XZ1doV2lXc1d0V3VYOVhSWFNYVFhcWF1YXlhfWGBYZ1h0WHVZHFkdWR5ZH1kgWSFZIlk4WTlZUFlSWVNZVFlVWVZZWFlfWWBZYVlzWXRZdVoaWhtaHFodWh5aH1ogWiFaIlojWiRaJVomWjdaOFpQWlJaU1pVWlZaWFpcWmBaYVpyWnNadFp1WxhbHFsdWyRbJVsmW1ZbV1tcW2BbYVtzW3RcG1wcXB1cJVwmXCdcU1xVXFhcXFxgXGFccVxyXHNcdF0bXRxdHV0lXSZdJ10oXSldUV1SXVVdVl1cXWFdcV1yXXNeHF4dXiVeJl4nXiheKl5VXlZecV5yXxxfHV8eXx9fIF8hXyZfJ18oXylfKl82XzdfOF9OX1ZfcF9xX3JgHWAeYB9gIGAhYCJgJ2AoYClgKmArYCxgLWAuYC9gNmA3YDhgOWA7YDxgPWBPYFFgVWBvYHBgcWEdYR5hH2EgYSFhImEoYSlhKmErYSxhLWEuYS9hMGExYTNhNGE1YTZhN2E5YTthPGE9YT5hP2FAYUFhS2FMYU5hT2FQYVRhbmFvYXBiHmIfYiBiIWIiYi5iL2IzYjZiOWI8Yj1iPmI/YkBiQWJCYkNiRGJKYktiTGJOYlJiVmJZYm1ibmJvYx5jH2MgYyFjImMuYy9jMGMxYzJjOWM6YzxjPWM+Yz9jQGNBY0JjQ2NEY0VjRmNIY0ljSmNLY0xjTWNOY09jUGNRY1JjU2NUY1VjVmNXY1hjWWNbY1xjXWNfY2tjbGNtY25kH2QgZCFkImQuZC9kMWQyZDhkOWQ9ZD5kP2RAZEFkQmRDZERkRmRHZEhkSWRKZE1kTmRPZFBkUWRSZFNkVGRVZFZkV2RYZFlkWmRbZFxkXWReZF9kYGRnZGpka2RsZR9lIGUhZSJlL2UxZTJlM2U4ZTllOmU7ZT1lPmU/ZUBlQWVCZUNlRGVFZUZlR2VIZVtlXGVdZV5lX2VgZWFlYmVjZWRlZWVmZWdlaGVpZWpla2YfZiBmIWYiZi9mMGYyZjNmNWY2ZjdmOGY7ZjxmPWY+Zj9mQGZBZkJmQ2ZEZkVmRmZHZx9nIGchZyJnL2cwZzFnMmczZzRnNWc3ZzhnOWc6ZztnPGc9Zz5nP2dAZ0FnQmdDZ0RnRWgfaCBoIWgiaDBoMWgyaDNoNGg1aDZoN2g4aDloOmg7aDxoPWg+aD9oQGhBaEJoQ2hEaR9pIGkhaSJpMGkxaTNpNGk1aTZpN2k4aTlpOmk7aTxpPWk+aT9pQGlBaUJqHmofaiBqIWsdax5rH2sgayFsG2wcbB1sHmwfbCBsIW0bbRxtHW0ebR9tIG0hbhtuHG4dbxtvHG9Jb0pvS3AbcBxwSHBJcEpwS3BMcRtxR3FIcUlxSnFLcUxxTXFOchtyRnJHckhySXJMck1yTnJPclBzGnMbc0VzRnNHc0hzTXNOc09zUHNRdBp0G3REdEV0RnRHdE90UHRRdFJ0U3UadRt1Q3VEdUV1RnVRdVJ1U3VUdVV1VnYadht2Q3ZEdkV2U3ZUdlV2VnZXdxp3G3dCd0N3RHdVd1Z3V3dYd1l4GngbeEF4QnhDeFd4WHhZeFp4W3kZeRp5G3lAeUF5QnlDeVh5WXlaeVt5XHldehl6GnobekB6QXpCelp6W3pcel16Xnpfexl7Gnsbez97QHtBe1x7XXtee197YHwZfBp8Pnw/fEB8XnxffGB8YX0ZfRp9PX0+fT99QH1gfWF9Yn1jfhl+Gn4cfj1+Pn4/fmJ+Y35kfmV/GX8afxt/HH88fz1/Pn9jf2R/ZX9mgBmAGoAbgByAO4A8gD2APoBlgGaAZ4EZgRqBG4EcgTuBPIE9gWaBZ4FogWmCGYIagjqCO4I8gmeCaIJpgmqCa4MYgxmDGoM5gzqDO4M8g1KDaYNqg2uDbIQYhBmEGoQ5hDqEO4RRhGqEa4RshG2EboRvhRiFGYUahTiFOYU6hWuFbIVthW6Fb4VwhhiGGYYahjeGOIY5hm6Gb4ZwhnGHGIcZhzaHN4c4h3CHcYdyiBiIGYg1iDaIN4hwiHGIcohziReJGIkZiTSJNYk2iXKJc4l0iXWKF4oYihmKMIoxijKKM4o0ijWKc4p0inWKdosXixiLGYsaiy+LMIsxizKLM4s0i3SLdYt2i3eMF4wYjBmMGowbjByMLIwtjC6ML4wwjDGMdox3jHiNGI0ZjRqNG40cjR2NHo0fjSaNJ40ojSmNKo0rjSyNLY0ujXiNeY16jhiOGY4ajhuOHI4djh6OH44gjiSOJY4mjieOKI4pjiqOK44sjniOeY56jnuPGY8ajxuPHI8djx6PH48gjyGPIo8jjySPJY96j3uPfI99kBmQGpAbkByQHZAekB+QIJAhkCKQe5B8kH2QfpB/kRmRGpEckR2RH5EgkXyRfZF+kX+SfpJ/k36Tf5R/"),z=yt("map").getContext("2d");function G(O,Q,lt){if(yt("locator").hidden=tt||k<13.3,yt("locator").hidden)return;z.clearRect(0,0,400,256),z.fillStyle="#7bd1cc";for(let U=0;U<A.length;U+=2)z.fillRect(A[U]*2,A[U+1]*2,2,2);let T=U=>40*(U+18.5),$=U=>40*(25.15-U);z.lineWidth=2,z.strokeStyle="#ffbd64ab",z.beginPath();for(let U=810;U<C.length;U+=4)z.lineTo(T(C[U][0]),$(C[U][1]));z.stroke(),z.save(),z.translate(T(O),$(Q)),z.rotate(Math.PI-lt*Math.PI/180-ot),z.fillStyle="#ffbd6455",z.beginPath(),z.moveTo(0,0),z.arc(0,0,38,-.53,.53),z.closePath(),z.fill(),z.fillStyle="#ffbd64",z.beginPath(),z.arc(0,0,7,0,2*Math.PI),z.fill(),z.restore()}let Z=yt("dialog");function et(O){j(),yt("tag").textContent="FIELD IMAGES    /    0"+(O+1),yt("heading").textContent=M[O][1],yt("content").innerHTML='<img src="'+M[O][3]+'" alt="'+M[O][1]+'"><p>'+M[O][2]+" \xB7 Field reference only. Camera positions are approximate.</p>",yt("gallery").hidden=!1,Array.from(yt("gallery").children).forEach((Q,lt)=>Q.classList.toggle("on",lt===O)),Z.open||Z.showModal()}M.forEach((O,Q)=>{let lt=document.createElement("button");lt.textContent=O[0],lt.onclick=()=>et(Q),yt("gallery").appendChild(lt)}),yt("evidence").onclick=()=>et(v),yt("info").onclick=()=>{j(),yt("gallery").hidden=!0,yt("tag").textContent="ABOUT THE SURVEY",yt("heading").textContent="History, Captured in Light",yt("content").innerHTML=`
 <p>Step through the lower entrance and follow the passage as it turns left. On your right is the curved edge of a stone door that once guarded the chambers. Here in \xDCrg\xFCp, in T\xFCrkiye\u2019s Cappadocia region, we wanted to document how these rooms connect to the entrances in the cliff face.</p>
 <p>We used the <strong>Hi-Target V700S SLAM RTK</strong> to scan the rock face and follow the passage into the chambers. Inside, beyond the reach of satellite signals, the scanner used LiDAR and SLAM to track its position and map the walls without touching them. We checked the point cloud on a tablet as we went.</p>
 <p>In <strong>Hi-LiDAR</strong>, we extracted a series of cross-sections through the chamber. Each section shows how far apart the walls are and how much headroom the uneven ceiling allows. Conservation teams can use these profiles to plan repairs and compare the same locations in future surveys.</p>
 <p><strong>Explore the entrance</strong><br>Select Stone door, then Inside to see where the door sits beside the passage. RGB Points shows 697,104 original survey samples. Elevation colours the same points by height. While downloading, the preview shows mesh vertices in the selected colours. Section cuts the scene at the selected height.</p>
 <p><strong>About the model</strong><br>The original LAS survey contains 197,601,121 points. Use that file for measurements. Its header does not specify a coordinate reference system. Infill highlights areas of interpolation. Parts of the lower chamber and the door\u2019s central opening are reconstructed. Small openings may be smoothed over, and gaps outside may reflect missing data.</p>
 <p>Surface colours come from the scan, with exposure correction and relief shading. The door texture is aligned using footage 121734. Rock textures from photos 122842 and 124917 repeat across the model, so individual marks are illustrative. In Surface mode, press T to compare with the untextured surface. The plan shows a slice at local Z \u22124.30 and traces the virtual camera route.</p>
 <p><strong>Navigation</strong><br>Drag to look around. Scroll to move along the route. Double-click a surface to focus. In Orbit mode, drag to rotate, scroll to zoom and Shift-drag to pan. Press 1\u20135 for viewpoints, Space to play or pause, and H to hide the controls.</p>`,Z.showModal()},yt("close").onclick=()=>Z.close();let k=0,K=0,W=!1,ot=0,dt=0,vt=1,Pt=null,Yt=0,X=!1,tt=!1,pt=new B,at=1,wt=0,Ct=0,It=null,jt=null,Ot=!1,ee=0,D=!1,me=()=>{let O=yt("state");if(O.hidden=!K||!!It,!O.hidden){let Q=K===1?"RGB":"Elevation";O.textContent=D?"Mesh preview \xB7 Tap "+Q+" to retry":Q+" mesh preview \xB7 Loading points "+ee+"%"}};async function Bt(){if(!(It||Ot)){Ot=!0,ee=0,D=!1,me();try{let O=await s("points.bin",(nt,it)=>{ee=Math.min(99,Math.round(it/i[nt]*100)),me()}),Q=O.byteLength/9;if(Q!==697104)throw Error("Unexpected point record count");let lt=new Int16Array(O,0,Q*3),T=new Uint8Array(O,Q*6),$=new ArrayBuffer(O.byteLength),U=new Int16Array($,0,Q*3),Y=new Uint8Array($,Q*6);for(let nt=0;nt<3;nt++){let it=0;for(let gt=0;gt<Q;gt++)it+=lt[nt*Q+gt],U[3*gt+nt]=it,Y[3*gt+nt]=T[nt*Q+gt]}jt=$,kt(),jt=null}catch(O){console.warn(O),D=!0}finally{Ot=!1,me(),J()}}}function kt(){if(It)return;let O=jt,Q=O.byteLength/9,lt=new Le;lt.setAttribute("position",new he(new Int16Array(O,0,Q*3),3)),lt.setAttribute("color",new he(new Uint8Array(O,Q*6,Q*3),3,!0)),It=Tt(lt,!1)}function Tt(O,Q){let lt=new Ue({vertexColors:!0,uniforms:{meshPreview:{value:Q},heightMode:{value:0},limit:{value:100},size:{value:800}},vertexShader:`uniform bool meshPreview;uniform float heightMode,limit,size;varying vec3 rgb;
 void main(){
 vec3 p=meshPreview?position:position*vec3(.001,.001,.0011);
 vec4 eye=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*eye;
 float h=clamp((p.y+8.4)/16.8,0.,1.);
 vec3 a=mix(vec3(.19,.31,.84),vec3(.035,.82,.87),smoothstep(.0,.43,h));
 a=mix(a,vec3(.73,.92,.45),smoothstep(.4,.72,h));
 a=mix(a,vec3(1.,.49,.13),smoothstep(.68,1.,h));
 vec3 natural=meshPreview?pow(color,vec3(1./2.18)):color;
 rgb=mix(natural,a*(.65+.65*dot(natural,vec3(.299,.587,.114))),heightMode);
 gl_PointSize=clamp(.068*size/max(.01,-eye.z),1.35,13.);
 if(p.y>limit)gl_Position=vec4(2.,2.,2.,1.);
 }`,fragmentShader:"varying vec3 rgb;void main(){vec2 v=gl_PointCoord-.5;if(dot(v,v)>.25)discard;gl_FragColor=vec4(rgb,1.);}"}),T=new ns(O,lt);return T.frustumCulled=!1,h.add(T),T}function Gt(O,Q,lt){return new B(O,lt,-Q)}let At=["real","dots","height"],b=[];function _(){let O=X&&k>=17.5;if(R.visible=K===0,I.visible=R.visible&&!O,yt("inside").classList.toggle("on",O),yt("infill").hidden=K!==0,K&&!It&&!b.length&&(b=[I,R].map(T=>{let $=new Le;for(let U of["position","color"])$.setAttribute(U,T.geometry.getAttribute(U));return Tt($,!0)})),It&&b.length){for(let T of b)h.remove(T),T.geometry.deleteAttribute("position"),T.geometry.deleteAttribute("color"),T.geometry.dispose(),T.material.dispose();b=[]}let Q=p.height*.5/Math.tan(l.fov*Math.PI/360);function lt(T,$){T.visible=$;let U=T.material.uniforms;U.limit.value=X?f.constant:100,U.heightMode.value=K===2?1:0,U.size.value=Q}It&&lt(It,!!K),b.length&&(lt(b[0],!!K&&!O),lt(b[1],!!K))}function F(){me();for(let O of[I,R])O.material.clippingPlanes=X?[f]:[],O.material.needsUpdate=!0;At.forEach((O,Q)=>{yt(O).classList.toggle("on",K===Q),yt(O).setAttribute("aria-pressed",String(Q===K))}),yt("cut").classList.toggle("on",X),yt("free").classList.toggle("on",tt),yt("level").hidden=!X,K&&!It&&Bt(),J()}function J(){let[O,Q,lt,T,$,U]=C[Math.min(C.length-1,Math.round(k*60))],Y=k<4?0:k<10.5?1:k<17.5?2:k<27.8?3:4;if(tt){let it=wt+ot,gt=Di.clamp(Ct+dt,-1.55,1.55),Wt=at*vt;l.position.set(Wt*Math.cos(gt)*Math.cos(it),Wt*Math.sin(gt),-Wt*Math.cos(gt)*Math.sin(it)).add(pt),l.lookAt(pt),U=43}else{let it=T*Math.PI/180+ot,gt=Di.clamp($*Math.PI/180+dt,-1.54,1.54);l.position.copy(Gt(O,Q,lt)),l.lookAt(Gt(O-Math.cos(it)*Math.cos(gt),Q-Math.sin(it)*Math.cos(gt),lt+Math.sin(gt)))}tt&&l.aspect<1.36&&l.position.sub(pt).multiplyScalar(1.36/l.aspect).add(pt),l.aspect<1.45&&k<9&&!tt&&l.position.addScaledVector(l.getWorldDirection(new B),-32*(1.45/l.aspect-1)*Math.pow(1-k/9,2)),l.fov=Math.min(102,U*(l.aspect<1.25?1.28:1)),l.updateProjectionMatrix(),_(),yt("time").value=k*1e3/32;for(let[it,gt]of[...yt("stops").children].entries())gt.classList.toggle("on",Y===it);yt("infill").classList.toggle("on",d&&K===0),yt("cn").textContent=X?Y>=3?"Inside the chamber":"Horizontal section":P[Y][1],yt("en").textContent=X?"SECTION   /   LAS Z "+(1156.43605184+f.constant).toFixed(2):P[Y][2];let nt=K===1?"RGB Points":"Elevation";yt("sub").textContent=K&&!It?D?"Mesh vertices \xB7 Retry the point download":"Mesh vertices \xB7 Loading the survey points\u2026":K?X?nt+" \xB7 Adjust the horizontal cut":K===1?"Original RGB \xB7 697,104 survey samples":"Elevation \xB7 Low in blue, high in amber":X?d?"Amber indicates likely infill. The boundary is approximate.":"Adjust the cut height or select Infill to highlight estimated areas.":P[Y][4],yt("hint").textContent=tt?"Drag to orbit   \xB7   Scroll to zoom   \xB7   Shift-drag to pan":"Drag to look around   \xB7   Scroll to move",!K&&!X&&(yt("hint").textContent+=u.value?"   \xB7   T to compare":"   \xB7   T to restore textures"),yt("timer").textContent="0:"+String(Math.floor(k)).padStart(2,"0")+" / 0:32",(v!==P[Y][5]||!yt("thumb").hasAttribute("src"))&&(v=P[Y][5],yt("thumb").src=M[v][4]),G(O,Q,T),c.render(h,l)}function j(){W=!1,yt("run").textContent="\u25B6 Play tour"}function q(){ot=dt=0,vt=1,d=!1,g.value=0}function xt(){q(),tt=!0,k>=17.5?(pt=Gt(-15,22.35,-4.56),at=13,wt=.87,Ct=1.14):k>=4?(pt=Gt(-13,21,-1.9),at=26,wt=.42,Ct=.42):(pt=Gt(0,0,-.9),at=88,wt=.48,Ct=.51),X&&(Ct=1.34,wt=k>=4?1.45:.34)}function ct(O){f.constant=O,yt("slice").value=Math.round(O*100),yt("value").textContent="Z "+(1156.4360518398985+O).toFixed(2)}function ft(O){j(),k=O,q(),tt=X=!1,F()}for(let O=0;O<5;O++){let Q=document.createElement("button");Q.textContent=P[O][0],Q.onclick=()=>ft(P[O][3]),yt("stops").appendChild(Q)}At.forEach((O,Q)=>yt(O).onclick=()=>{K=Q,F()}),yt("free").onclick=()=>{j(),tt?(tt=X=!1,q()):xt(),F()},yt("cut").onclick=()=>{j(),X=!X,X?(xt(),ct(k>=17.5?-3.94:k>=4?-3.78:.35)):(tt=!1,q()),F()},yt("slice").oninput=O=>{ct(O.target.value/100),J()},yt("time").oninput=O=>ft(O.target.value*.032),yt("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();let zt;function st(O){W&&(k=Math.min(32,k+Math.min(.12,(O-Yt)*.001)),Yt=O,J(),k>=32?j():zt=requestAnimationFrame(st))}yt("run").onclick=()=>{if(cancelAnimationFrame(zt),W)return j();ft(k>=31.9?0:k),W=!0,Yt=performance.now(),yt("run").textContent="\u2161 Pause",zt=requestAnimationFrame(st)};let ut=new Map,Rt=0,Dt=1;p.oncontextmenu=O=>O.preventDefault(),p.onpointerdown=O=>{if(j(),p.setPointerCapture(O.pointerId),ut.set(O.pointerId,[O.clientX,O.clientY]),ut.size===2){tt||xt();let[Q,lt]=[...ut.values()];Rt=Math.hypot(Q[0]-lt[0],Q[1]-lt[1]),Dt=vt,Pt=null,F();return}Pt=[O.clientX,O.clientY,ot,dt,tt&&(O.shiftKey||O.button===2),pt.clone()]},p.onpointermove=O=>{if(!ut.has(O.pointerId))return;if(ut.set(O.pointerId,[O.clientX,O.clientY]),ut.size===2){let[T,$]=[...ut.values()];vt=Di.clamp(Dt*Rt/Math.max(1,Math.hypot(T[0]-$[0],T[1]-$[1])),.025,3),J();return}if(!Pt)return;let Q=O.clientX-Pt[0],lt=O.clientY-Pt[1];if(Pt[4]){let T=at*vt*.79/innerHeight;pt.copy(Pt[5]).addScaledVector(new B().setFromMatrixColumn(l.matrixWorld,0),-Q*T).addScaledVector(new B().setFromMatrixColumn(l.matrixWorld,1),lt*T)}else ot=Pt[2]+Q*.005*(tt?1:-1),dt=Pt[3]+lt*.005;J()},p.onpointerup=p.onpointercancel=p.onlostpointercapture=O=>{ut.delete(O.pointerId),Pt=null},p.ondblclick=O=>{j();let Q=new rs;Q.setFromCamera(new Kt(O.clientX/innerWidth*2-1,1-O.clientY/innerHeight*2),l);let lt=Q.intersectObjects([R,I],!1).find($=>(!X||$.point.y<f.constant)&&($.object.visible||K));if(!lt)return;pt.copy(lt.point);let T=l.position.clone().sub(pt);at=Math.max(.28,T.length()*.67),wt=Math.atan2(-T.z,T.x),Ct=Math.asin(T.y/T.length()),q(),tt=!0,F()},p.onwheel=O=>{O.preventDefault(),tt?(vt=Math.max(.025,Math.min(3,vt*Math.exp(O.deltaY*.001))),J()):ft(Di.clamp(k+O.deltaY*.008,0,32))},yt("inside").onclick=()=>{j(),k=32,X=!0,xt(),wt=1.57,Ct=.935,at=11.55,pt=Gt(-14.83,22.37,-4.5),ct(-3.84),F()},yt("infill").onclick=()=>{d=!d,g.value=+d,K=0,F()},window.onkeydown=O=>{Z.open||(O.code==="ArrowUp"&&ft(Math.min(32,k+.25)),O.code==="ArrowDown"&&ft(Math.max(0,k-.25)),O.code==="Space"&&(O.preventDefault(),yt("run").click()),O.code==="KeyT"&&!O.repeat&&!K&&(K=0,u.value=1-u.value,F()),O.code==="KeyH"&&(yt("ui").hidden=!yt("ui").hidden),+O.key>=1&&+O.key<=5&&yt("stops").children[+O.key-1].click())};function _t(){let O=document.documentElement.clientWidth,Q=document.documentElement.clientHeight||innerHeight;l.aspect=O/Q,c.setSize(O,Q,!1),J()}p.addEventListener("webglcontextlost",O=>{O.preventDefault(),j(),yt("ui").hidden=!0,yt("wait").hidden=!1,window.problem("3D paused. Retry or view the field photos.")}),window.onresize=_t,xt(),at=75,Ct=.35,wt=.49,_t(),F(),yt("wait").hidden=!0,yt("ui").hidden=!1,requestAnimationFrame(()=>{!Ot&&!It&&!D&&Bt()})})().catch(i=>{console.error(i),window.problem(i.message==="webgl"?"3D needs WebGL 2. Try Safari or view the field photos.":"Download interrupted. Retry or view the field photos.")});})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
