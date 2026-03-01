(function(){
	let username = 'harsh';
	let password = 'secretkey';
	console.log('Username', username);
	console.log('Password', password);
})();

// console.log('Username', username);
// console.log('Password', password);

// When trying to access the variables outside IIFE ...
// Username harsh
// Password secretkey
// D:\Personal\javascript\code\counterHof\pass.js:8
// console.log('Username', username);
//                         ^
//
// ReferenceError: username is not defined
//     at Object.<anonymous> (D:\Personal\javascript\code\counterHof\pass.js:8:25)
//     at Module._compile (node:internal/modules/cjs/loader:1811:14)
//     at Object..js (node:internal/modules/cjs/loader:1942:10)
//     at Module.load (node:internal/modules/cjs/loader:1532:32)
//     at Module._load (node:internal/modules/cjs/loader:1334:12)
//     at wrapModuleLoad (node:internal/modules/cjs/loader:255:19)
//     at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
//     at node:internal/main/run_main_module:33:47
//
// Node.js v25.6.1
//

// TRUE RESULT:
// Username harsh
// Password secretkey
