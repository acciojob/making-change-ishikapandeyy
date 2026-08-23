const makeChange = (c) => {
  // your name here
	let obj={
		q:25,
		d:10,
		n:5,
		p:1 
	} 
	let q=Math.floor(c/obj.q)
	   c=c%obj.q;
	let d=Math.floor(c/obj.d)
	   c=c%obj.d;
	let n=Math.floor(c/obj.n)
	   c=c%obj.n;
	let p=Math.floor(c/obj.p)
	return {
		q,
		d,
		n,
		p
	}
};

// Do not the change the code below
const c =Number(prompt("Enter c: "));
alert(JSON.stringify(makeChange(c)));
