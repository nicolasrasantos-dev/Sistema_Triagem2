/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./index.js"
/*!******************!*\
  !*** ./index.js ***!
  \******************/
(__unused_webpack_module, __unused_webpack_exports, __webpack_require__) {

eval("{const Paciente = __webpack_require__(/*! ./models/paciente */ \"./models/paciente.js\")\r\n\r\nlet resposta = document.getElementById('resposta')\r\n\r\nlet progPrincipal = document.getElementById('progPrincipal')\r\n\r\nprogPrincipal.addEventListener('click',()=>{\r\n    let nome = document.getElementById('nome').value\r\n    let peso = Number(document.getElementById('peso').value)\r\n    let altura = Number(document.getElementById('altura').value)\r\n    let circCintura = Number(document.getElementById('circCintura').value)\r\n    let circQuadril = Number(document.getElementById('circQuadril').value)\r\n    let genero = document.getElementById('genero').value\r\n\r\n    console.log(`Nome: ${nome}`)\r\n    console.log(`Peso: ${peso}`)\r\n    console.log(`Altura: ${altura}`)\r\n\r\n    let pac1 = new Paciente(nome,peso,altura,circCintura,circQuadril,genero)\r\n\r\n    console.log(pac1)\r\n\r\n    let imc = pac1.calcularIMC()\r\n    let classificarIMC = pac1.classificarIMC()\r\n    let rcq = pac1.calcularRCQ()\r\n    let classificarRQC = pac1.classificarRQC()\r\n\r\n    resposta.innerHTML = ``\r\n    resposta.innerHTML += `O IMC do ${pac1.nome} é ${imc.toFixed(2)} <br>`\r\n    resposta.innerHTML += `A sua classificação do IMC é ${classificarIMC} <br>`\r\n    resposta.innerHTML += `O RQC do ${pac1.nome} é ${rcq.toFixed(2)} <br>`\r\n    resposta.innerHTML += `A sua classificação do RQC é ${classificarRQC} <br>`\r\n\r\n    resposta.style.fontSize = '2.5rem'\r\n})\n\n//# sourceURL=webpack://prog_classe3/./index.js?\n}");

/***/ },

/***/ "./models/paciente.js"
/*!****************************!*\
  !*** ./models/paciente.js ***!
  \****************************/
(module) {

eval("{class Paciente{\r\n    constructor(nome, peso, altura, circCintura, circQuadril, genero){\r\n        this.nome = nome,\r\n        this.peso = peso,\r\n        this.altura = altura,\r\n        this.circCintura = circCintura,\r\n        this.circQuadril = circQuadril,\r\n        this.genero = genero\r\n    }\r\n\r\n    calcularIMC(){\r\n        return this.peso / (this.altura * this.altura)\r\n    }\r\n    calcularRCQ(){\r\n        let rcq = 0.0\r\n        rcq = this.circCintura / this.circQuadril\r\n        return rcq\r\n    }\r\n\r\n    classificarIMC(){\r\n        let imc = this.calcularIMC()\r\n        \r\n        if(imc < 0){\r\n            return 'Valor inválido! Digite novamente'\r\n        }else if(imc >= 0.0 && imc < 18.5){\r\n            return 'Magreza'\r\n        }else if(imc >= 18.5 && imc < 25.0){\r\n            return 'Normal'\r\n        }else if(imc >= 25.0 && imc < 30.0){\r\n            return 'Sobrepeso'\r\n        }else if(imc >= 30.0 && imc < 40.0){\r\n            return 'Obesidade'\r\n        }else if(imc >= 40.0){\r\n            return 'Obesidade Grave'\r\n        }else{\r\n            return 'Dados inválidos! Digite Novamente'\r\n        } \r\n    }\r\n\r\n    classificarRQC(){\r\n        let rqc = this.calcularRCQ()\r\n\r\n        if(this.genero === 'M'){\r\n            if(rqc < 0.90){\r\n                return 'Risco Baixo'\r\n            }else if(rcq >= 0.90 && rcq <= 1.0){\r\n                return 'Risco Moderado'\r\n            }else if(rcq > 1.0){\r\n                return 'Risco Alto'\r\n            }\r\n        }else if(this.genero === 'F'){\r\n            if(rqc < 0.80){\r\n                return 'Risco Baixo'\r\n            }else if(rqc >= 0.80 && rcq <= 0.85){\r\n                return 'Risco Moderado'\r\n            }else if(rqc > 0.85){\r\n                return 'Risco Alto'\r\n            }\r\n        }\r\n    }\r\n}\r\n\r\nmodule.exports = Paciente\n\n//# sourceURL=webpack://prog_classe3/./models/paciente.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./index.js");
/******/ 	
/******/ })()
;