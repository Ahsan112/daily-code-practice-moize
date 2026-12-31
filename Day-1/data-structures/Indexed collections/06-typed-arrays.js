const bytes = new Uint8Array(3);  //holds 0 to 255
bytes[0] = 100;
bytes[1] = 300;   //too big, wraps to 44
bytes[2] = -1;    //wraps to 255
console.log(bytes);
console.log(bytes.length);  //shows the length of array