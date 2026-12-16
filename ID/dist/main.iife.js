var GameNamePlaceholder = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __commonJS = (cb, mod) => function __require2() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // node_modules/seedrandom/lib/alea.js
  var require_alea = __commonJS({
    "node_modules/seedrandom/lib/alea.js"(exports, module) {
      (function(global, module2, define2) {
        function Alea(seed) {
          var me = this, mash = Mash();
          me.next = function() {
            var t = 2091639 * me.s0 + me.c * 23283064365386963e-26;
            me.s0 = me.s1;
            me.s1 = me.s2;
            return me.s2 = t - (me.c = t | 0);
          };
          me.c = 1;
          me.s0 = mash(" ");
          me.s1 = mash(" ");
          me.s2 = mash(" ");
          me.s0 -= mash(seed);
          if (me.s0 < 0) {
            me.s0 += 1;
          }
          me.s1 -= mash(seed);
          if (me.s1 < 0) {
            me.s1 += 1;
          }
          me.s2 -= mash(seed);
          if (me.s2 < 0) {
            me.s2 += 1;
          }
          mash = null;
        }
        function copy13(f, t) {
          t.c = f.c;
          t.s0 = f.s0;
          t.s1 = f.s1;
          t.s2 = f.s2;
          return t;
        }
        function impl(seed, opts) {
          var xg = new Alea(seed), state = opts && opts.state, prng = xg.next;
          prng.int32 = function() {
            return xg.next() * 4294967296 | 0;
          };
          prng.double = function() {
            return prng() + (prng() * 2097152 | 0) * 11102230246251565e-32;
          };
          prng.quick = prng;
          if (state) {
            if (typeof state == "object") copy13(state, xg);
            prng.state = function() {
              return copy13(xg, {});
            };
          }
          return prng;
        }
        function Mash() {
          var n = 4022871197;
          var mash = function(data) {
            data = String(data);
            for (var i = 0; i < data.length; i++) {
              n += data.charCodeAt(i);
              var h2 = 0.02519603282416938 * n;
              n = h2 >>> 0;
              h2 -= n;
              h2 *= n;
              n = h2 >>> 0;
              h2 -= n;
              n += h2 * 4294967296;
            }
            return (n >>> 0) * 23283064365386963e-26;
          };
          return mash;
        }
        if (module2 && module2.exports) {
          module2.exports = impl;
        } else if (define2 && define2.amd) {
          define2(function() {
            return impl;
          });
        } else {
          this.alea = impl;
        }
      })(
        exports,
        typeof module == "object" && module,
        // present in node.js
        typeof define == "function" && define
        // present with an AMD loader
      );
    }
  });

  // node_modules/seedrandom/lib/xor128.js
  var require_xor128 = __commonJS({
    "node_modules/seedrandom/lib/xor128.js"(exports, module) {
      (function(global, module2, define2) {
        function XorGen(seed) {
          var me = this, strseed = "";
          me.x = 0;
          me.y = 0;
          me.z = 0;
          me.w = 0;
          me.next = function() {
            var t = me.x ^ me.x << 11;
            me.x = me.y;
            me.y = me.z;
            me.z = me.w;
            return me.w ^= me.w >>> 19 ^ t ^ t >>> 8;
          };
          if (seed === (seed | 0)) {
            me.x = seed;
          } else {
            strseed += seed;
          }
          for (var k = 0; k < strseed.length + 64; k++) {
            me.x ^= strseed.charCodeAt(k) | 0;
            me.next();
          }
        }
        function copy13(f, t) {
          t.x = f.x;
          t.y = f.y;
          t.z = f.z;
          t.w = f.w;
          return t;
        }
        function impl(seed, opts) {
          var xg = new XorGen(seed), state = opts && opts.state, prng = function() {
            return (xg.next() >>> 0) / 4294967296;
          };
          prng.double = function() {
            do {
              var top = xg.next() >>> 11, bot = (xg.next() >>> 0) / 4294967296, result = (top + bot) / (1 << 21);
            } while (result === 0);
            return result;
          };
          prng.int32 = xg.next;
          prng.quick = prng;
          if (state) {
            if (typeof state == "object") copy13(state, xg);
            prng.state = function() {
              return copy13(xg, {});
            };
          }
          return prng;
        }
        if (module2 && module2.exports) {
          module2.exports = impl;
        } else if (define2 && define2.amd) {
          define2(function() {
            return impl;
          });
        } else {
          this.xor128 = impl;
        }
      })(
        exports,
        typeof module == "object" && module,
        // present in node.js
        typeof define == "function" && define
        // present with an AMD loader
      );
    }
  });

  // node_modules/seedrandom/lib/xorwow.js
  var require_xorwow = __commonJS({
    "node_modules/seedrandom/lib/xorwow.js"(exports, module) {
      (function(global, module2, define2) {
        function XorGen(seed) {
          var me = this, strseed = "";
          me.next = function() {
            var t = me.x ^ me.x >>> 2;
            me.x = me.y;
            me.y = me.z;
            me.z = me.w;
            me.w = me.v;
            return (me.d = me.d + 362437 | 0) + (me.v = me.v ^ me.v << 4 ^ (t ^ t << 1)) | 0;
          };
          me.x = 0;
          me.y = 0;
          me.z = 0;
          me.w = 0;
          me.v = 0;
          if (seed === (seed | 0)) {
            me.x = seed;
          } else {
            strseed += seed;
          }
          for (var k = 0; k < strseed.length + 64; k++) {
            me.x ^= strseed.charCodeAt(k) | 0;
            if (k == strseed.length) {
              me.d = me.x << 10 ^ me.x >>> 4;
            }
            me.next();
          }
        }
        function copy13(f, t) {
          t.x = f.x;
          t.y = f.y;
          t.z = f.z;
          t.w = f.w;
          t.v = f.v;
          t.d = f.d;
          return t;
        }
        function impl(seed, opts) {
          var xg = new XorGen(seed), state = opts && opts.state, prng = function() {
            return (xg.next() >>> 0) / 4294967296;
          };
          prng.double = function() {
            do {
              var top = xg.next() >>> 11, bot = (xg.next() >>> 0) / 4294967296, result = (top + bot) / (1 << 21);
            } while (result === 0);
            return result;
          };
          prng.int32 = xg.next;
          prng.quick = prng;
          if (state) {
            if (typeof state == "object") copy13(state, xg);
            prng.state = function() {
              return copy13(xg, {});
            };
          }
          return prng;
        }
        if (module2 && module2.exports) {
          module2.exports = impl;
        } else if (define2 && define2.amd) {
          define2(function() {
            return impl;
          });
        } else {
          this.xorwow = impl;
        }
      })(
        exports,
        typeof module == "object" && module,
        // present in node.js
        typeof define == "function" && define
        // present with an AMD loader
      );
    }
  });

  // node_modules/seedrandom/lib/xorshift7.js
  var require_xorshift7 = __commonJS({
    "node_modules/seedrandom/lib/xorshift7.js"(exports, module) {
      (function(global, module2, define2) {
        function XorGen(seed) {
          var me = this;
          me.next = function() {
            var X = me.x, i = me.i, t, v, w;
            t = X[i];
            t ^= t >>> 7;
            v = t ^ t << 24;
            t = X[i + 1 & 7];
            v ^= t ^ t >>> 10;
            t = X[i + 3 & 7];
            v ^= t ^ t >>> 3;
            t = X[i + 4 & 7];
            v ^= t ^ t << 7;
            t = X[i + 7 & 7];
            t = t ^ t << 13;
            v ^= t ^ t << 9;
            X[i] = v;
            me.i = i + 1 & 7;
            return v;
          };
          function init(me2, seed2) {
            var j, w, X = [];
            if (seed2 === (seed2 | 0)) {
              w = X[0] = seed2;
            } else {
              seed2 = "" + seed2;
              for (j = 0; j < seed2.length; ++j) {
                X[j & 7] = X[j & 7] << 15 ^ seed2.charCodeAt(j) + X[j + 1 & 7] << 13;
              }
            }
            while (X.length < 8) X.push(0);
            for (j = 0; j < 8 && X[j] === 0; ++j) ;
            if (j == 8) w = X[7] = -1;
            else w = X[j];
            me2.x = X;
            me2.i = 0;
            for (j = 256; j > 0; --j) {
              me2.next();
            }
          }
          init(me, seed);
        }
        function copy13(f, t) {
          t.x = f.x.slice();
          t.i = f.i;
          return t;
        }
        function impl(seed, opts) {
          if (seed == null) seed = +/* @__PURE__ */ new Date();
          var xg = new XorGen(seed), state = opts && opts.state, prng = function() {
            return (xg.next() >>> 0) / 4294967296;
          };
          prng.double = function() {
            do {
              var top = xg.next() >>> 11, bot = (xg.next() >>> 0) / 4294967296, result = (top + bot) / (1 << 21);
            } while (result === 0);
            return result;
          };
          prng.int32 = xg.next;
          prng.quick = prng;
          if (state) {
            if (state.x) copy13(state, xg);
            prng.state = function() {
              return copy13(xg, {});
            };
          }
          return prng;
        }
        if (module2 && module2.exports) {
          module2.exports = impl;
        } else if (define2 && define2.amd) {
          define2(function() {
            return impl;
          });
        } else {
          this.xorshift7 = impl;
        }
      })(
        exports,
        typeof module == "object" && module,
        // present in node.js
        typeof define == "function" && define
        // present with an AMD loader
      );
    }
  });

  // node_modules/seedrandom/lib/xor4096.js
  var require_xor4096 = __commonJS({
    "node_modules/seedrandom/lib/xor4096.js"(exports, module) {
      (function(global, module2, define2) {
        function XorGen(seed) {
          var me = this;
          me.next = function() {
            var w = me.w, X = me.X, i = me.i, t, v;
            me.w = w = w + 1640531527 | 0;
            v = X[i + 34 & 127];
            t = X[i = i + 1 & 127];
            v ^= v << 13;
            t ^= t << 17;
            v ^= v >>> 15;
            t ^= t >>> 12;
            v = X[i] = v ^ t;
            me.i = i;
            return v + (w ^ w >>> 16) | 0;
          };
          function init(me2, seed2) {
            var t, v, i, j, w, X = [], limit = 128;
            if (seed2 === (seed2 | 0)) {
              v = seed2;
              seed2 = null;
            } else {
              seed2 = seed2 + "\0";
              v = 0;
              limit = Math.max(limit, seed2.length);
            }
            for (i = 0, j = -32; j < limit; ++j) {
              if (seed2) v ^= seed2.charCodeAt((j + 32) % seed2.length);
              if (j === 0) w = v;
              v ^= v << 10;
              v ^= v >>> 15;
              v ^= v << 4;
              v ^= v >>> 13;
              if (j >= 0) {
                w = w + 1640531527 | 0;
                t = X[j & 127] ^= v + w;
                i = 0 == t ? i + 1 : 0;
              }
            }
            if (i >= 128) {
              X[(seed2 && seed2.length || 0) & 127] = -1;
            }
            i = 127;
            for (j = 4 * 128; j > 0; --j) {
              v = X[i + 34 & 127];
              t = X[i = i + 1 & 127];
              v ^= v << 13;
              t ^= t << 17;
              v ^= v >>> 15;
              t ^= t >>> 12;
              X[i] = v ^ t;
            }
            me2.w = w;
            me2.X = X;
            me2.i = i;
          }
          init(me, seed);
        }
        function copy13(f, t) {
          t.i = f.i;
          t.w = f.w;
          t.X = f.X.slice();
          return t;
        }
        ;
        function impl(seed, opts) {
          if (seed == null) seed = +/* @__PURE__ */ new Date();
          var xg = new XorGen(seed), state = opts && opts.state, prng = function() {
            return (xg.next() >>> 0) / 4294967296;
          };
          prng.double = function() {
            do {
              var top = xg.next() >>> 11, bot = (xg.next() >>> 0) / 4294967296, result = (top + bot) / (1 << 21);
            } while (result === 0);
            return result;
          };
          prng.int32 = xg.next;
          prng.quick = prng;
          if (state) {
            if (state.X) copy13(state, xg);
            prng.state = function() {
              return copy13(xg, {});
            };
          }
          return prng;
        }
        if (module2 && module2.exports) {
          module2.exports = impl;
        } else if (define2 && define2.amd) {
          define2(function() {
            return impl;
          });
        } else {
          this.xor4096 = impl;
        }
      })(
        exports,
        // window object or global
        typeof module == "object" && module,
        // present in node.js
        typeof define == "function" && define
        // present with an AMD loader
      );
    }
  });

  // node_modules/seedrandom/lib/tychei.js
  var require_tychei = __commonJS({
    "node_modules/seedrandom/lib/tychei.js"(exports, module) {
      (function(global, module2, define2) {
        function XorGen(seed) {
          var me = this, strseed = "";
          me.next = function() {
            var b = me.b, c2 = me.c, d = me.d, a = me.a;
            b = b << 25 ^ b >>> 7 ^ c2;
            c2 = c2 - d | 0;
            d = d << 24 ^ d >>> 8 ^ a;
            a = a - b | 0;
            me.b = b = b << 20 ^ b >>> 12 ^ c2;
            me.c = c2 = c2 - d | 0;
            me.d = d << 16 ^ c2 >>> 16 ^ a;
            return me.a = a - b | 0;
          };
          me.a = 0;
          me.b = 0;
          me.c = 2654435769 | 0;
          me.d = 1367130551;
          if (seed === Math.floor(seed)) {
            me.a = seed / 4294967296 | 0;
            me.b = seed | 0;
          } else {
            strseed += seed;
          }
          for (var k = 0; k < strseed.length + 20; k++) {
            me.b ^= strseed.charCodeAt(k) | 0;
            me.next();
          }
        }
        function copy13(f, t) {
          t.a = f.a;
          t.b = f.b;
          t.c = f.c;
          t.d = f.d;
          return t;
        }
        ;
        function impl(seed, opts) {
          var xg = new XorGen(seed), state = opts && opts.state, prng = function() {
            return (xg.next() >>> 0) / 4294967296;
          };
          prng.double = function() {
            do {
              var top = xg.next() >>> 11, bot = (xg.next() >>> 0) / 4294967296, result = (top + bot) / (1 << 21);
            } while (result === 0);
            return result;
          };
          prng.int32 = xg.next;
          prng.quick = prng;
          if (state) {
            if (typeof state == "object") copy13(state, xg);
            prng.state = function() {
              return copy13(xg, {});
            };
          }
          return prng;
        }
        if (module2 && module2.exports) {
          module2.exports = impl;
        } else if (define2 && define2.amd) {
          define2(function() {
            return impl;
          });
        } else {
          this.tychei = impl;
        }
      })(
        exports,
        typeof module == "object" && module,
        // present in node.js
        typeof define == "function" && define
        // present with an AMD loader
      );
    }
  });

  // node_modules/seedrandom/seedrandom.js
  var require_seedrandom = __commonJS({
    "node_modules/seedrandom/seedrandom.js"(exports, module) {
      (function(global, pool, math) {
        var width = 256, chunks = 6, digits = 52, rngname = "random", startdenom = math.pow(width, chunks), significance = math.pow(2, digits), overflow = significance * 2, mask = width - 1, nodecrypto;
        function seedrandom5(seed, options, callback) {
          var key = [];
          options = options == true ? { entropy: true } : options || {};
          var shortseed = mixkey(flatten(
            options.entropy ? [seed, tostring(pool)] : seed == null ? autoseed() : seed,
            3
          ), key);
          var arc4 = new ARC4(key);
          var prng = function() {
            var n = arc4.g(chunks), d = startdenom, x = 0;
            while (n < significance) {
              n = (n + x) * width;
              d *= width;
              x = arc4.g(1);
            }
            while (n >= overflow) {
              n /= 2;
              d /= 2;
              x >>>= 1;
            }
            return (n + x) / d;
          };
          prng.int32 = function() {
            return arc4.g(4) | 0;
          };
          prng.quick = function() {
            return arc4.g(4) / 4294967296;
          };
          prng.double = prng;
          mixkey(tostring(arc4.S), pool);
          return (options.pass || callback || function(prng2, seed2, is_math_call, state) {
            if (state) {
              if (state.S) {
                copy13(state, arc4);
              }
              prng2.state = function() {
                return copy13(arc4, {});
              };
            }
            if (is_math_call) {
              math[rngname] = prng2;
              return seed2;
            } else return prng2;
          })(
            prng,
            shortseed,
            "global" in options ? options.global : this == math,
            options.state
          );
        }
        function ARC4(key) {
          var t, keylen = key.length, me = this, i = 0, j = me.i = me.j = 0, s = me.S = [];
          if (!keylen) {
            key = [keylen++];
          }
          while (i < width) {
            s[i] = i++;
          }
          for (i = 0; i < width; i++) {
            s[i] = s[j = mask & j + key[i % keylen] + (t = s[i])];
            s[j] = t;
          }
          (me.g = function(count) {
            var t2, r = 0, i2 = me.i, j2 = me.j, s2 = me.S;
            while (count--) {
              t2 = s2[i2 = mask & i2 + 1];
              r = r * width + s2[mask & (s2[i2] = s2[j2 = mask & j2 + t2]) + (s2[j2] = t2)];
            }
            me.i = i2;
            me.j = j2;
            return r;
          })(width);
        }
        function copy13(f, t) {
          t.i = f.i;
          t.j = f.j;
          t.S = f.S.slice();
          return t;
        }
        ;
        function flatten(obj, depth) {
          var result = [], typ = typeof obj, prop;
          if (depth && typ == "object") {
            for (prop in obj) {
              try {
                result.push(flatten(obj[prop], depth - 1));
              } catch (e) {
              }
            }
          }
          return result.length ? result : typ == "string" ? obj : obj + "\0";
        }
        function mixkey(seed, key) {
          var stringseed = seed + "", smear, j = 0;
          while (j < stringseed.length) {
            key[mask & j] = mask & (smear ^= key[mask & j] * 19) + stringseed.charCodeAt(j++);
          }
          return tostring(key);
        }
        function autoseed() {
          try {
            var out;
            if (nodecrypto && (out = nodecrypto.randomBytes)) {
              out = out(width);
            } else {
              out = new Uint8Array(width);
              (global.crypto || global.msCrypto).getRandomValues(out);
            }
            return tostring(out);
          } catch (e) {
            var browser = global.navigator, plugins = browser && browser.plugins;
            return [+/* @__PURE__ */ new Date(), global, plugins, global.screen, tostring(pool)];
          }
        }
        function tostring(a) {
          return String.fromCharCode.apply(0, a);
        }
        mixkey(math.random(), pool);
        if (typeof module == "object" && module.exports) {
          module.exports = seedrandom5;
          try {
            nodecrypto = __require("crypto");
          } catch (ex) {
          }
        } else if (typeof define == "function" && define.amd) {
          define(function() {
            return seedrandom5;
          });
        } else {
          math["seed" + rngname] = seedrandom5;
        }
      })(
        // global: `self` in browsers (including strict mode and web workers),
        // otherwise `this` in Node and other environments
        typeof self !== "undefined" ? self : exports,
        [],
        // pool: entropy pool starts empty
        Math
        // math: package containing random, pow, and seedrandom
      );
    }
  });

  // node_modules/seedrandom/index.js
  var require_seedrandom2 = __commonJS({
    "node_modules/seedrandom/index.js"(exports, module) {
      var alea = require_alea();
      var xor128 = require_xor128();
      var xorwow = require_xorwow();
      var xorshift7 = require_xorshift7();
      var xor4096 = require_xor4096();
      var tychei = require_tychei();
      var sr = require_seedrandom();
      sr.alea = alea;
      sr.xor128 = xor128;
      sr.xorwow = xorwow;
      sr.xorshift7 = xorshift7;
      sr.xor4096 = xor4096;
      sr.tychei = tychei;
      module.exports = sr;
    }
  });

  // src/main.ts
  var main_exports = {};
  __export(main_exports, {
    gameContext: () => gameContext,
    tickRate: () => tickRate
  });

  // ../dist/Engine.esm.js
  var __defProp2 = Object.defineProperty;
  var __export2 = (target, all) => {
    for (var name in all)
      __defProp2(target, name, { get: all[name], enumerable: true });
  };
  var common_exports = {};
  __export2(common_exports, {
    ARRAY_TYPE: () => ARRAY_TYPE,
    EPSILON: () => EPSILON,
    RANDOM: () => RANDOM,
    equals: () => equals,
    setMatrixArrayType: () => setMatrixArrayType,
    toRadian: () => toRadian
  });
  var EPSILON = 1e-6;
  var ARRAY_TYPE = typeof Float32Array !== "undefined" ? Float32Array : Array;
  var RANDOM = Math.random;
  function setMatrixArrayType(type) {
    ARRAY_TYPE = type;
  }
  var degree = Math.PI / 180;
  function toRadian(a) {
    return a * degree;
  }
  function equals(a, b) {
    return Math.abs(a - b) <= EPSILON * Math.max(1, Math.abs(a), Math.abs(b));
  }
  if (!Math.hypot) Math.hypot = function() {
    var y = 0, i = arguments.length;
    while (i--) {
      y += arguments[i] * arguments[i];
    }
    return Math.sqrt(y);
  };
  var mat2_exports = {};
  __export2(mat2_exports, {
    LDU: () => LDU,
    add: () => add,
    adjoint: () => adjoint,
    clone: () => clone,
    copy: () => copy,
    create: () => create,
    determinant: () => determinant,
    equals: () => equals2,
    exactEquals: () => exactEquals,
    frob: () => frob,
    fromRotation: () => fromRotation,
    fromScaling: () => fromScaling,
    fromValues: () => fromValues,
    identity: () => identity,
    invert: () => invert,
    mul: () => mul,
    multiply: () => multiply,
    multiplyScalar: () => multiplyScalar,
    multiplyScalarAndAdd: () => multiplyScalarAndAdd,
    rotate: () => rotate,
    scale: () => scale,
    set: () => set,
    str: () => str,
    sub: () => sub,
    subtract: () => subtract,
    transpose: () => transpose
  });
  function create() {
    var out = new ARRAY_TYPE(4);
    if (ARRAY_TYPE != Float32Array) {
      out[1] = 0;
      out[2] = 0;
    }
    out[0] = 1;
    out[3] = 1;
    return out;
  }
  function clone(a) {
    var out = new ARRAY_TYPE(4);
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    out[3] = a[3];
    return out;
  }
  function copy(out, a) {
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    out[3] = a[3];
    return out;
  }
  function identity(out) {
    out[0] = 1;
    out[1] = 0;
    out[2] = 0;
    out[3] = 1;
    return out;
  }
  function fromValues(m00, m01, m10, m11) {
    var out = new ARRAY_TYPE(4);
    out[0] = m00;
    out[1] = m01;
    out[2] = m10;
    out[3] = m11;
    return out;
  }
  function set(out, m00, m01, m10, m11) {
    out[0] = m00;
    out[1] = m01;
    out[2] = m10;
    out[3] = m11;
    return out;
  }
  function transpose(out, a) {
    if (out === a) {
      var a1 = a[1];
      out[1] = a[2];
      out[2] = a1;
    } else {
      out[0] = a[0];
      out[1] = a[2];
      out[2] = a[1];
      out[3] = a[3];
    }
    return out;
  }
  function invert(out, a) {
    var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
    var det = a0 * a3 - a2 * a1;
    if (!det) {
      return null;
    }
    det = 1 / det;
    out[0] = a3 * det;
    out[1] = -a1 * det;
    out[2] = -a2 * det;
    out[3] = a0 * det;
    return out;
  }
  function adjoint(out, a) {
    var a0 = a[0];
    out[0] = a[3];
    out[1] = -a[1];
    out[2] = -a[2];
    out[3] = a0;
    return out;
  }
  function determinant(a) {
    return a[0] * a[3] - a[2] * a[1];
  }
  function multiply(out, a, b) {
    var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
    var b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3];
    out[0] = a0 * b0 + a2 * b1;
    out[1] = a1 * b0 + a3 * b1;
    out[2] = a0 * b2 + a2 * b3;
    out[3] = a1 * b2 + a3 * b3;
    return out;
  }
  function rotate(out, a, rad) {
    var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
    var s = Math.sin(rad);
    var c2 = Math.cos(rad);
    out[0] = a0 * c2 + a2 * s;
    out[1] = a1 * c2 + a3 * s;
    out[2] = a0 * -s + a2 * c2;
    out[3] = a1 * -s + a3 * c2;
    return out;
  }
  function scale(out, a, v) {
    var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
    var v0 = v[0], v1 = v[1];
    out[0] = a0 * v0;
    out[1] = a1 * v0;
    out[2] = a2 * v1;
    out[3] = a3 * v1;
    return out;
  }
  function fromRotation(out, rad) {
    var s = Math.sin(rad);
    var c2 = Math.cos(rad);
    out[0] = c2;
    out[1] = s;
    out[2] = -s;
    out[3] = c2;
    return out;
  }
  function fromScaling(out, v) {
    out[0] = v[0];
    out[1] = 0;
    out[2] = 0;
    out[3] = v[1];
    return out;
  }
  function str(a) {
    return "mat2(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ")";
  }
  function frob(a) {
    return Math.hypot(a[0], a[1], a[2], a[3]);
  }
  function LDU(L, D, U, a) {
    L[2] = a[2] / a[0];
    U[0] = a[0];
    U[1] = a[1];
    U[3] = a[3] - L[2] * U[1];
    return [L, D, U];
  }
  function add(out, a, b) {
    out[0] = a[0] + b[0];
    out[1] = a[1] + b[1];
    out[2] = a[2] + b[2];
    out[3] = a[3] + b[3];
    return out;
  }
  function subtract(out, a, b) {
    out[0] = a[0] - b[0];
    out[1] = a[1] - b[1];
    out[2] = a[2] - b[2];
    out[3] = a[3] - b[3];
    return out;
  }
  function exactEquals(a, b) {
    return a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3];
  }
  function equals2(a, b) {
    var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
    var b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3];
    return Math.abs(a0 - b0) <= EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b2) <= EPSILON * Math.max(1, Math.abs(a2), Math.abs(b2)) && Math.abs(a3 - b3) <= EPSILON * Math.max(1, Math.abs(a3), Math.abs(b3));
  }
  function multiplyScalar(out, a, b) {
    out[0] = a[0] * b;
    out[1] = a[1] * b;
    out[2] = a[2] * b;
    out[3] = a[3] * b;
    return out;
  }
  function multiplyScalarAndAdd(out, a, b, scale102) {
    out[0] = a[0] + b[0] * scale102;
    out[1] = a[1] + b[1] * scale102;
    out[2] = a[2] + b[2] * scale102;
    out[3] = a[3] + b[3] * scale102;
    return out;
  }
  var mul = multiply;
  var sub = subtract;
  var mat2d_exports = {};
  __export2(mat2d_exports, {
    add: () => add2,
    clone: () => clone2,
    copy: () => copy2,
    create: () => create2,
    determinant: () => determinant2,
    equals: () => equals3,
    exactEquals: () => exactEquals2,
    frob: () => frob2,
    fromRotation: () => fromRotation2,
    fromScaling: () => fromScaling2,
    fromTranslation: () => fromTranslation,
    fromValues: () => fromValues2,
    identity: () => identity2,
    invert: () => invert2,
    mul: () => mul2,
    multiply: () => multiply2,
    multiplyScalar: () => multiplyScalar2,
    multiplyScalarAndAdd: () => multiplyScalarAndAdd2,
    rotate: () => rotate2,
    scale: () => scale2,
    set: () => set2,
    str: () => str2,
    sub: () => sub2,
    subtract: () => subtract2,
    translate: () => translate
  });
  function create2() {
    var out = new ARRAY_TYPE(6);
    if (ARRAY_TYPE != Float32Array) {
      out[1] = 0;
      out[2] = 0;
      out[4] = 0;
      out[5] = 0;
    }
    out[0] = 1;
    out[3] = 1;
    return out;
  }
  function clone2(a) {
    var out = new ARRAY_TYPE(6);
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    out[3] = a[3];
    out[4] = a[4];
    out[5] = a[5];
    return out;
  }
  function copy2(out, a) {
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    out[3] = a[3];
    out[4] = a[4];
    out[5] = a[5];
    return out;
  }
  function identity2(out) {
    out[0] = 1;
    out[1] = 0;
    out[2] = 0;
    out[3] = 1;
    out[4] = 0;
    out[5] = 0;
    return out;
  }
  function fromValues2(a, b, c2, d, tx, ty) {
    var out = new ARRAY_TYPE(6);
    out[0] = a;
    out[1] = b;
    out[2] = c2;
    out[3] = d;
    out[4] = tx;
    out[5] = ty;
    return out;
  }
  function set2(out, a, b, c2, d, tx, ty) {
    out[0] = a;
    out[1] = b;
    out[2] = c2;
    out[3] = d;
    out[4] = tx;
    out[5] = ty;
    return out;
  }
  function invert2(out, a) {
    var aa = a[0], ab = a[1], ac = a[2], ad = a[3];
    var atx = a[4], aty = a[5];
    var det = aa * ad - ab * ac;
    if (!det) {
      return null;
    }
    det = 1 / det;
    out[0] = ad * det;
    out[1] = -ab * det;
    out[2] = -ac * det;
    out[3] = aa * det;
    out[4] = (ac * aty - ad * atx) * det;
    out[5] = (ab * atx - aa * aty) * det;
    return out;
  }
  function determinant2(a) {
    return a[0] * a[3] - a[1] * a[2];
  }
  function multiply2(out, a, b) {
    var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3], a4 = a[4], a5 = a[5];
    var b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3], b4 = b[4], b5 = b[5];
    out[0] = a0 * b0 + a2 * b1;
    out[1] = a1 * b0 + a3 * b1;
    out[2] = a0 * b2 + a2 * b3;
    out[3] = a1 * b2 + a3 * b3;
    out[4] = a0 * b4 + a2 * b5 + a4;
    out[5] = a1 * b4 + a3 * b5 + a5;
    return out;
  }
  function rotate2(out, a, rad) {
    var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3], a4 = a[4], a5 = a[5];
    var s = Math.sin(rad);
    var c2 = Math.cos(rad);
    out[0] = a0 * c2 + a2 * s;
    out[1] = a1 * c2 + a3 * s;
    out[2] = a0 * -s + a2 * c2;
    out[3] = a1 * -s + a3 * c2;
    out[4] = a4;
    out[5] = a5;
    return out;
  }
  function scale2(out, a, v) {
    var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3], a4 = a[4], a5 = a[5];
    var v0 = v[0], v1 = v[1];
    out[0] = a0 * v0;
    out[1] = a1 * v0;
    out[2] = a2 * v1;
    out[3] = a3 * v1;
    out[4] = a4;
    out[5] = a5;
    return out;
  }
  function translate(out, a, v) {
    var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3], a4 = a[4], a5 = a[5];
    var v0 = v[0], v1 = v[1];
    out[0] = a0;
    out[1] = a1;
    out[2] = a2;
    out[3] = a3;
    out[4] = a0 * v0 + a2 * v1 + a4;
    out[5] = a1 * v0 + a3 * v1 + a5;
    return out;
  }
  function fromRotation2(out, rad) {
    var s = Math.sin(rad), c2 = Math.cos(rad);
    out[0] = c2;
    out[1] = s;
    out[2] = -s;
    out[3] = c2;
    out[4] = 0;
    out[5] = 0;
    return out;
  }
  function fromScaling2(out, v) {
    out[0] = v[0];
    out[1] = 0;
    out[2] = 0;
    out[3] = v[1];
    out[4] = 0;
    out[5] = 0;
    return out;
  }
  function fromTranslation(out, v) {
    out[0] = 1;
    out[1] = 0;
    out[2] = 0;
    out[3] = 1;
    out[4] = v[0];
    out[5] = v[1];
    return out;
  }
  function str2(a) {
    return "mat2d(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ", " + a[4] + ", " + a[5] + ")";
  }
  function frob2(a) {
    return Math.hypot(a[0], a[1], a[2], a[3], a[4], a[5], 1);
  }
  function add2(out, a, b) {
    out[0] = a[0] + b[0];
    out[1] = a[1] + b[1];
    out[2] = a[2] + b[2];
    out[3] = a[3] + b[3];
    out[4] = a[4] + b[4];
    out[5] = a[5] + b[5];
    return out;
  }
  function subtract2(out, a, b) {
    out[0] = a[0] - b[0];
    out[1] = a[1] - b[1];
    out[2] = a[2] - b[2];
    out[3] = a[3] - b[3];
    out[4] = a[4] - b[4];
    out[5] = a[5] - b[5];
    return out;
  }
  function multiplyScalar2(out, a, b) {
    out[0] = a[0] * b;
    out[1] = a[1] * b;
    out[2] = a[2] * b;
    out[3] = a[3] * b;
    out[4] = a[4] * b;
    out[5] = a[5] * b;
    return out;
  }
  function multiplyScalarAndAdd2(out, a, b, scale102) {
    out[0] = a[0] + b[0] * scale102;
    out[1] = a[1] + b[1] * scale102;
    out[2] = a[2] + b[2] * scale102;
    out[3] = a[3] + b[3] * scale102;
    out[4] = a[4] + b[4] * scale102;
    out[5] = a[5] + b[5] * scale102;
    return out;
  }
  function exactEquals2(a, b) {
    return a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3] && a[4] === b[4] && a[5] === b[5];
  }
  function equals3(a, b) {
    var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3], a4 = a[4], a5 = a[5];
    var b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3], b4 = b[4], b5 = b[5];
    return Math.abs(a0 - b0) <= EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b2) <= EPSILON * Math.max(1, Math.abs(a2), Math.abs(b2)) && Math.abs(a3 - b3) <= EPSILON * Math.max(1, Math.abs(a3), Math.abs(b3)) && Math.abs(a4 - b4) <= EPSILON * Math.max(1, Math.abs(a4), Math.abs(b4)) && Math.abs(a5 - b5) <= EPSILON * Math.max(1, Math.abs(a5), Math.abs(b5));
  }
  var mul2 = multiply2;
  var sub2 = subtract2;
  var mat3_exports = {};
  __export2(mat3_exports, {
    add: () => add3,
    adjoint: () => adjoint2,
    clone: () => clone3,
    copy: () => copy3,
    create: () => create3,
    determinant: () => determinant3,
    equals: () => equals4,
    exactEquals: () => exactEquals3,
    frob: () => frob3,
    fromMat2d: () => fromMat2d,
    fromMat4: () => fromMat4,
    fromQuat: () => fromQuat,
    fromRotation: () => fromRotation3,
    fromScaling: () => fromScaling3,
    fromTranslation: () => fromTranslation2,
    fromValues: () => fromValues3,
    identity: () => identity3,
    invert: () => invert3,
    mul: () => mul3,
    multiply: () => multiply3,
    multiplyScalar: () => multiplyScalar3,
    multiplyScalarAndAdd: () => multiplyScalarAndAdd3,
    normalFromMat4: () => normalFromMat4,
    projection: () => projection,
    rotate: () => rotate3,
    scale: () => scale3,
    set: () => set3,
    str: () => str3,
    sub: () => sub3,
    subtract: () => subtract3,
    translate: () => translate2,
    transpose: () => transpose2
  });
  function create3() {
    var out = new ARRAY_TYPE(9);
    if (ARRAY_TYPE != Float32Array) {
      out[1] = 0;
      out[2] = 0;
      out[3] = 0;
      out[5] = 0;
      out[6] = 0;
      out[7] = 0;
    }
    out[0] = 1;
    out[4] = 1;
    out[8] = 1;
    return out;
  }
  function fromMat4(out, a) {
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    out[3] = a[4];
    out[4] = a[5];
    out[5] = a[6];
    out[6] = a[8];
    out[7] = a[9];
    out[8] = a[10];
    return out;
  }
  function clone3(a) {
    var out = new ARRAY_TYPE(9);
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    out[3] = a[3];
    out[4] = a[4];
    out[5] = a[5];
    out[6] = a[6];
    out[7] = a[7];
    out[8] = a[8];
    return out;
  }
  function copy3(out, a) {
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    out[3] = a[3];
    out[4] = a[4];
    out[5] = a[5];
    out[6] = a[6];
    out[7] = a[7];
    out[8] = a[8];
    return out;
  }
  function fromValues3(m00, m01, m02, m10, m11, m12, m20, m21, m22) {
    var out = new ARRAY_TYPE(9);
    out[0] = m00;
    out[1] = m01;
    out[2] = m02;
    out[3] = m10;
    out[4] = m11;
    out[5] = m12;
    out[6] = m20;
    out[7] = m21;
    out[8] = m22;
    return out;
  }
  function set3(out, m00, m01, m02, m10, m11, m12, m20, m21, m22) {
    out[0] = m00;
    out[1] = m01;
    out[2] = m02;
    out[3] = m10;
    out[4] = m11;
    out[5] = m12;
    out[6] = m20;
    out[7] = m21;
    out[8] = m22;
    return out;
  }
  function identity3(out) {
    out[0] = 1;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 1;
    out[5] = 0;
    out[6] = 0;
    out[7] = 0;
    out[8] = 1;
    return out;
  }
  function transpose2(out, a) {
    if (out === a) {
      var a01 = a[1], a02 = a[2], a12 = a[5];
      out[1] = a[3];
      out[2] = a[6];
      out[3] = a01;
      out[5] = a[7];
      out[6] = a02;
      out[7] = a12;
    } else {
      out[0] = a[0];
      out[1] = a[3];
      out[2] = a[6];
      out[3] = a[1];
      out[4] = a[4];
      out[5] = a[7];
      out[6] = a[2];
      out[7] = a[5];
      out[8] = a[8];
    }
    return out;
  }
  function invert3(out, a) {
    var a00 = a[0], a01 = a[1], a02 = a[2];
    var a10 = a[3], a11 = a[4], a12 = a[5];
    var a20 = a[6], a21 = a[7], a22 = a[8];
    var b01 = a22 * a11 - a12 * a21;
    var b11 = -a22 * a10 + a12 * a20;
    var b21 = a21 * a10 - a11 * a20;
    var det = a00 * b01 + a01 * b11 + a02 * b21;
    if (!det) {
      return null;
    }
    det = 1 / det;
    out[0] = b01 * det;
    out[1] = (-a22 * a01 + a02 * a21) * det;
    out[2] = (a12 * a01 - a02 * a11) * det;
    out[3] = b11 * det;
    out[4] = (a22 * a00 - a02 * a20) * det;
    out[5] = (-a12 * a00 + a02 * a10) * det;
    out[6] = b21 * det;
    out[7] = (-a21 * a00 + a01 * a20) * det;
    out[8] = (a11 * a00 - a01 * a10) * det;
    return out;
  }
  function adjoint2(out, a) {
    var a00 = a[0], a01 = a[1], a02 = a[2];
    var a10 = a[3], a11 = a[4], a12 = a[5];
    var a20 = a[6], a21 = a[7], a22 = a[8];
    out[0] = a11 * a22 - a12 * a21;
    out[1] = a02 * a21 - a01 * a22;
    out[2] = a01 * a12 - a02 * a11;
    out[3] = a12 * a20 - a10 * a22;
    out[4] = a00 * a22 - a02 * a20;
    out[5] = a02 * a10 - a00 * a12;
    out[6] = a10 * a21 - a11 * a20;
    out[7] = a01 * a20 - a00 * a21;
    out[8] = a00 * a11 - a01 * a10;
    return out;
  }
  function determinant3(a) {
    var a00 = a[0], a01 = a[1], a02 = a[2];
    var a10 = a[3], a11 = a[4], a12 = a[5];
    var a20 = a[6], a21 = a[7], a22 = a[8];
    return a00 * (a22 * a11 - a12 * a21) + a01 * (-a22 * a10 + a12 * a20) + a02 * (a21 * a10 - a11 * a20);
  }
  function multiply3(out, a, b) {
    var a00 = a[0], a01 = a[1], a02 = a[2];
    var a10 = a[3], a11 = a[4], a12 = a[5];
    var a20 = a[6], a21 = a[7], a22 = a[8];
    var b00 = b[0], b01 = b[1], b02 = b[2];
    var b10 = b[3], b11 = b[4], b12 = b[5];
    var b20 = b[6], b21 = b[7], b22 = b[8];
    out[0] = b00 * a00 + b01 * a10 + b02 * a20;
    out[1] = b00 * a01 + b01 * a11 + b02 * a21;
    out[2] = b00 * a02 + b01 * a12 + b02 * a22;
    out[3] = b10 * a00 + b11 * a10 + b12 * a20;
    out[4] = b10 * a01 + b11 * a11 + b12 * a21;
    out[5] = b10 * a02 + b11 * a12 + b12 * a22;
    out[6] = b20 * a00 + b21 * a10 + b22 * a20;
    out[7] = b20 * a01 + b21 * a11 + b22 * a21;
    out[8] = b20 * a02 + b21 * a12 + b22 * a22;
    return out;
  }
  function translate2(out, a, v) {
    var a00 = a[0], a01 = a[1], a02 = a[2], a10 = a[3], a11 = a[4], a12 = a[5], a20 = a[6], a21 = a[7], a22 = a[8], x = v[0], y = v[1];
    out[0] = a00;
    out[1] = a01;
    out[2] = a02;
    out[3] = a10;
    out[4] = a11;
    out[5] = a12;
    out[6] = x * a00 + y * a10 + a20;
    out[7] = x * a01 + y * a11 + a21;
    out[8] = x * a02 + y * a12 + a22;
    return out;
  }
  function rotate3(out, a, rad) {
    var a00 = a[0], a01 = a[1], a02 = a[2], a10 = a[3], a11 = a[4], a12 = a[5], a20 = a[6], a21 = a[7], a22 = a[8], s = Math.sin(rad), c2 = Math.cos(rad);
    out[0] = c2 * a00 + s * a10;
    out[1] = c2 * a01 + s * a11;
    out[2] = c2 * a02 + s * a12;
    out[3] = c2 * a10 - s * a00;
    out[4] = c2 * a11 - s * a01;
    out[5] = c2 * a12 - s * a02;
    out[6] = a20;
    out[7] = a21;
    out[8] = a22;
    return out;
  }
  function scale3(out, a, v) {
    var x = v[0], y = v[1];
    out[0] = x * a[0];
    out[1] = x * a[1];
    out[2] = x * a[2];
    out[3] = y * a[3];
    out[4] = y * a[4];
    out[5] = y * a[5];
    out[6] = a[6];
    out[7] = a[7];
    out[8] = a[8];
    return out;
  }
  function fromTranslation2(out, v) {
    out[0] = 1;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 1;
    out[5] = 0;
    out[6] = v[0];
    out[7] = v[1];
    out[8] = 1;
    return out;
  }
  function fromRotation3(out, rad) {
    var s = Math.sin(rad), c2 = Math.cos(rad);
    out[0] = c2;
    out[1] = s;
    out[2] = 0;
    out[3] = -s;
    out[4] = c2;
    out[5] = 0;
    out[6] = 0;
    out[7] = 0;
    out[8] = 1;
    return out;
  }
  function fromScaling3(out, v) {
    out[0] = v[0];
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = v[1];
    out[5] = 0;
    out[6] = 0;
    out[7] = 0;
    out[8] = 1;
    return out;
  }
  function fromMat2d(out, a) {
    out[0] = a[0];
    out[1] = a[1];
    out[2] = 0;
    out[3] = a[2];
    out[4] = a[3];
    out[5] = 0;
    out[6] = a[4];
    out[7] = a[5];
    out[8] = 1;
    return out;
  }
  function fromQuat(out, q) {
    var x = q[0], y = q[1], z = q[2], w = q[3];
    var x2 = x + x;
    var y2 = y + y;
    var z2 = z + z;
    var xx = x * x2;
    var yx = y * x2;
    var yy = y * y2;
    var zx = z * x2;
    var zy = z * y2;
    var zz = z * z2;
    var wx = w * x2;
    var wy = w * y2;
    var wz = w * z2;
    out[0] = 1 - yy - zz;
    out[3] = yx - wz;
    out[6] = zx + wy;
    out[1] = yx + wz;
    out[4] = 1 - xx - zz;
    out[7] = zy - wx;
    out[2] = zx - wy;
    out[5] = zy + wx;
    out[8] = 1 - xx - yy;
    return out;
  }
  function normalFromMat4(out, a) {
    var a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
    var a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
    var a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
    var a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
    var b00 = a00 * a11 - a01 * a10;
    var b01 = a00 * a12 - a02 * a10;
    var b02 = a00 * a13 - a03 * a10;
    var b03 = a01 * a12 - a02 * a11;
    var b04 = a01 * a13 - a03 * a11;
    var b05 = a02 * a13 - a03 * a12;
    var b06 = a20 * a31 - a21 * a30;
    var b07 = a20 * a32 - a22 * a30;
    var b08 = a20 * a33 - a23 * a30;
    var b09 = a21 * a32 - a22 * a31;
    var b10 = a21 * a33 - a23 * a31;
    var b11 = a22 * a33 - a23 * a32;
    var det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
    if (!det) {
      return null;
    }
    det = 1 / det;
    out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
    out[1] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
    out[2] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
    out[3] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
    out[4] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
    out[5] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
    out[6] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
    out[7] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
    out[8] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
    return out;
  }
  function projection(out, width, height) {
    out[0] = 2 / width;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = -2 / height;
    out[5] = 0;
    out[6] = -1;
    out[7] = 1;
    out[8] = 1;
    return out;
  }
  function str3(a) {
    return "mat3(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ", " + a[4] + ", " + a[5] + ", " + a[6] + ", " + a[7] + ", " + a[8] + ")";
  }
  function frob3(a) {
    return Math.hypot(a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7], a[8]);
  }
  function add3(out, a, b) {
    out[0] = a[0] + b[0];
    out[1] = a[1] + b[1];
    out[2] = a[2] + b[2];
    out[3] = a[3] + b[3];
    out[4] = a[4] + b[4];
    out[5] = a[5] + b[5];
    out[6] = a[6] + b[6];
    out[7] = a[7] + b[7];
    out[8] = a[8] + b[8];
    return out;
  }
  function subtract3(out, a, b) {
    out[0] = a[0] - b[0];
    out[1] = a[1] - b[1];
    out[2] = a[2] - b[2];
    out[3] = a[3] - b[3];
    out[4] = a[4] - b[4];
    out[5] = a[5] - b[5];
    out[6] = a[6] - b[6];
    out[7] = a[7] - b[7];
    out[8] = a[8] - b[8];
    return out;
  }
  function multiplyScalar3(out, a, b) {
    out[0] = a[0] * b;
    out[1] = a[1] * b;
    out[2] = a[2] * b;
    out[3] = a[3] * b;
    out[4] = a[4] * b;
    out[5] = a[5] * b;
    out[6] = a[6] * b;
    out[7] = a[7] * b;
    out[8] = a[8] * b;
    return out;
  }
  function multiplyScalarAndAdd3(out, a, b, scale102) {
    out[0] = a[0] + b[0] * scale102;
    out[1] = a[1] + b[1] * scale102;
    out[2] = a[2] + b[2] * scale102;
    out[3] = a[3] + b[3] * scale102;
    out[4] = a[4] + b[4] * scale102;
    out[5] = a[5] + b[5] * scale102;
    out[6] = a[6] + b[6] * scale102;
    out[7] = a[7] + b[7] * scale102;
    out[8] = a[8] + b[8] * scale102;
    return out;
  }
  function exactEquals3(a, b) {
    return a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3] && a[4] === b[4] && a[5] === b[5] && a[6] === b[6] && a[7] === b[7] && a[8] === b[8];
  }
  function equals4(a, b) {
    var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3], a4 = a[4], a5 = a[5], a6 = a[6], a7 = a[7], a8 = a[8];
    var b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3], b4 = b[4], b5 = b[5], b6 = b[6], b7 = b[7], b8 = b[8];
    return Math.abs(a0 - b0) <= EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b2) <= EPSILON * Math.max(1, Math.abs(a2), Math.abs(b2)) && Math.abs(a3 - b3) <= EPSILON * Math.max(1, Math.abs(a3), Math.abs(b3)) && Math.abs(a4 - b4) <= EPSILON * Math.max(1, Math.abs(a4), Math.abs(b4)) && Math.abs(a5 - b5) <= EPSILON * Math.max(1, Math.abs(a5), Math.abs(b5)) && Math.abs(a6 - b6) <= EPSILON * Math.max(1, Math.abs(a6), Math.abs(b6)) && Math.abs(a7 - b7) <= EPSILON * Math.max(1, Math.abs(a7), Math.abs(b7)) && Math.abs(a8 - b8) <= EPSILON * Math.max(1, Math.abs(a8), Math.abs(b8));
  }
  var mul3 = multiply3;
  var sub3 = subtract3;
  var mat4_exports = {};
  __export2(mat4_exports, {
    add: () => add4,
    adjoint: () => adjoint3,
    clone: () => clone4,
    copy: () => copy4,
    create: () => create4,
    determinant: () => determinant4,
    equals: () => equals5,
    exactEquals: () => exactEquals4,
    frob: () => frob4,
    fromQuat: () => fromQuat3,
    fromQuat2: () => fromQuat2,
    fromRotation: () => fromRotation4,
    fromRotationTranslation: () => fromRotationTranslation,
    fromRotationTranslationScale: () => fromRotationTranslationScale,
    fromRotationTranslationScaleOrigin: () => fromRotationTranslationScaleOrigin,
    fromScaling: () => fromScaling4,
    fromTranslation: () => fromTranslation3,
    fromValues: () => fromValues4,
    fromXRotation: () => fromXRotation,
    fromYRotation: () => fromYRotation,
    fromZRotation: () => fromZRotation,
    frustum: () => frustum,
    getRotation: () => getRotation,
    getScaling: () => getScaling,
    getTranslation: () => getTranslation,
    identity: () => identity4,
    invert: () => invert4,
    lookAt: () => lookAt,
    mul: () => mul4,
    multiply: () => multiply4,
    multiplyScalar: () => multiplyScalar4,
    multiplyScalarAndAdd: () => multiplyScalarAndAdd4,
    ortho: () => ortho,
    orthoNO: () => orthoNO,
    orthoZO: () => orthoZO,
    perspective: () => perspective,
    perspectiveFromFieldOfView: () => perspectiveFromFieldOfView,
    perspectiveNO: () => perspectiveNO,
    perspectiveZO: () => perspectiveZO,
    rotate: () => rotate4,
    rotateX: () => rotateX,
    rotateY: () => rotateY,
    rotateZ: () => rotateZ,
    scale: () => scale4,
    set: () => set4,
    str: () => str4,
    sub: () => sub4,
    subtract: () => subtract4,
    targetTo: () => targetTo,
    translate: () => translate3,
    transpose: () => transpose3
  });
  function create4() {
    var out = new ARRAY_TYPE(16);
    if (ARRAY_TYPE != Float32Array) {
      out[1] = 0;
      out[2] = 0;
      out[3] = 0;
      out[4] = 0;
      out[6] = 0;
      out[7] = 0;
      out[8] = 0;
      out[9] = 0;
      out[11] = 0;
      out[12] = 0;
      out[13] = 0;
      out[14] = 0;
    }
    out[0] = 1;
    out[5] = 1;
    out[10] = 1;
    out[15] = 1;
    return out;
  }
  function clone4(a) {
    var out = new ARRAY_TYPE(16);
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    out[3] = a[3];
    out[4] = a[4];
    out[5] = a[5];
    out[6] = a[6];
    out[7] = a[7];
    out[8] = a[8];
    out[9] = a[9];
    out[10] = a[10];
    out[11] = a[11];
    out[12] = a[12];
    out[13] = a[13];
    out[14] = a[14];
    out[15] = a[15];
    return out;
  }
  function copy4(out, a) {
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    out[3] = a[3];
    out[4] = a[4];
    out[5] = a[5];
    out[6] = a[6];
    out[7] = a[7];
    out[8] = a[8];
    out[9] = a[9];
    out[10] = a[10];
    out[11] = a[11];
    out[12] = a[12];
    out[13] = a[13];
    out[14] = a[14];
    out[15] = a[15];
    return out;
  }
  function fromValues4(m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33) {
    var out = new ARRAY_TYPE(16);
    out[0] = m00;
    out[1] = m01;
    out[2] = m02;
    out[3] = m03;
    out[4] = m10;
    out[5] = m11;
    out[6] = m12;
    out[7] = m13;
    out[8] = m20;
    out[9] = m21;
    out[10] = m22;
    out[11] = m23;
    out[12] = m30;
    out[13] = m31;
    out[14] = m32;
    out[15] = m33;
    return out;
  }
  function set4(out, m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33) {
    out[0] = m00;
    out[1] = m01;
    out[2] = m02;
    out[3] = m03;
    out[4] = m10;
    out[5] = m11;
    out[6] = m12;
    out[7] = m13;
    out[8] = m20;
    out[9] = m21;
    out[10] = m22;
    out[11] = m23;
    out[12] = m30;
    out[13] = m31;
    out[14] = m32;
    out[15] = m33;
    return out;
  }
  function identity4(out) {
    out[0] = 1;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = 1;
    out[6] = 0;
    out[7] = 0;
    out[8] = 0;
    out[9] = 0;
    out[10] = 1;
    out[11] = 0;
    out[12] = 0;
    out[13] = 0;
    out[14] = 0;
    out[15] = 1;
    return out;
  }
  function transpose3(out, a) {
    if (out === a) {
      var a01 = a[1], a02 = a[2], a03 = a[3];
      var a12 = a[6], a13 = a[7];
      var a23 = a[11];
      out[1] = a[4];
      out[2] = a[8];
      out[3] = a[12];
      out[4] = a01;
      out[6] = a[9];
      out[7] = a[13];
      out[8] = a02;
      out[9] = a12;
      out[11] = a[14];
      out[12] = a03;
      out[13] = a13;
      out[14] = a23;
    } else {
      out[0] = a[0];
      out[1] = a[4];
      out[2] = a[8];
      out[3] = a[12];
      out[4] = a[1];
      out[5] = a[5];
      out[6] = a[9];
      out[7] = a[13];
      out[8] = a[2];
      out[9] = a[6];
      out[10] = a[10];
      out[11] = a[14];
      out[12] = a[3];
      out[13] = a[7];
      out[14] = a[11];
      out[15] = a[15];
    }
    return out;
  }
  function invert4(out, a) {
    var a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
    var a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
    var a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
    var a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
    var b00 = a00 * a11 - a01 * a10;
    var b01 = a00 * a12 - a02 * a10;
    var b02 = a00 * a13 - a03 * a10;
    var b03 = a01 * a12 - a02 * a11;
    var b04 = a01 * a13 - a03 * a11;
    var b05 = a02 * a13 - a03 * a12;
    var b06 = a20 * a31 - a21 * a30;
    var b07 = a20 * a32 - a22 * a30;
    var b08 = a20 * a33 - a23 * a30;
    var b09 = a21 * a32 - a22 * a31;
    var b10 = a21 * a33 - a23 * a31;
    var b11 = a22 * a33 - a23 * a32;
    var det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
    if (!det) {
      return null;
    }
    det = 1 / det;
    out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
    out[1] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
    out[2] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
    out[3] = (a22 * b04 - a21 * b05 - a23 * b03) * det;
    out[4] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
    out[5] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
    out[6] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
    out[7] = (a20 * b05 - a22 * b02 + a23 * b01) * det;
    out[8] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
    out[9] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
    out[10] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
    out[11] = (a21 * b02 - a20 * b04 - a23 * b00) * det;
    out[12] = (a11 * b07 - a10 * b09 - a12 * b06) * det;
    out[13] = (a00 * b09 - a01 * b07 + a02 * b06) * det;
    out[14] = (a31 * b01 - a30 * b03 - a32 * b00) * det;
    out[15] = (a20 * b03 - a21 * b01 + a22 * b00) * det;
    return out;
  }
  function adjoint3(out, a) {
    var a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
    var a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
    var a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
    var a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
    out[0] = a11 * (a22 * a33 - a23 * a32) - a21 * (a12 * a33 - a13 * a32) + a31 * (a12 * a23 - a13 * a22);
    out[1] = -(a01 * (a22 * a33 - a23 * a32) - a21 * (a02 * a33 - a03 * a32) + a31 * (a02 * a23 - a03 * a22));
    out[2] = a01 * (a12 * a33 - a13 * a32) - a11 * (a02 * a33 - a03 * a32) + a31 * (a02 * a13 - a03 * a12);
    out[3] = -(a01 * (a12 * a23 - a13 * a22) - a11 * (a02 * a23 - a03 * a22) + a21 * (a02 * a13 - a03 * a12));
    out[4] = -(a10 * (a22 * a33 - a23 * a32) - a20 * (a12 * a33 - a13 * a32) + a30 * (a12 * a23 - a13 * a22));
    out[5] = a00 * (a22 * a33 - a23 * a32) - a20 * (a02 * a33 - a03 * a32) + a30 * (a02 * a23 - a03 * a22);
    out[6] = -(a00 * (a12 * a33 - a13 * a32) - a10 * (a02 * a33 - a03 * a32) + a30 * (a02 * a13 - a03 * a12));
    out[7] = a00 * (a12 * a23 - a13 * a22) - a10 * (a02 * a23 - a03 * a22) + a20 * (a02 * a13 - a03 * a12);
    out[8] = a10 * (a21 * a33 - a23 * a31) - a20 * (a11 * a33 - a13 * a31) + a30 * (a11 * a23 - a13 * a21);
    out[9] = -(a00 * (a21 * a33 - a23 * a31) - a20 * (a01 * a33 - a03 * a31) + a30 * (a01 * a23 - a03 * a21));
    out[10] = a00 * (a11 * a33 - a13 * a31) - a10 * (a01 * a33 - a03 * a31) + a30 * (a01 * a13 - a03 * a11);
    out[11] = -(a00 * (a11 * a23 - a13 * a21) - a10 * (a01 * a23 - a03 * a21) + a20 * (a01 * a13 - a03 * a11));
    out[12] = -(a10 * (a21 * a32 - a22 * a31) - a20 * (a11 * a32 - a12 * a31) + a30 * (a11 * a22 - a12 * a21));
    out[13] = a00 * (a21 * a32 - a22 * a31) - a20 * (a01 * a32 - a02 * a31) + a30 * (a01 * a22 - a02 * a21);
    out[14] = -(a00 * (a11 * a32 - a12 * a31) - a10 * (a01 * a32 - a02 * a31) + a30 * (a01 * a12 - a02 * a11));
    out[15] = a00 * (a11 * a22 - a12 * a21) - a10 * (a01 * a22 - a02 * a21) + a20 * (a01 * a12 - a02 * a11);
    return out;
  }
  function determinant4(a) {
    var a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
    var a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
    var a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
    var a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
    var b00 = a00 * a11 - a01 * a10;
    var b01 = a00 * a12 - a02 * a10;
    var b02 = a00 * a13 - a03 * a10;
    var b03 = a01 * a12 - a02 * a11;
    var b04 = a01 * a13 - a03 * a11;
    var b05 = a02 * a13 - a03 * a12;
    var b06 = a20 * a31 - a21 * a30;
    var b07 = a20 * a32 - a22 * a30;
    var b08 = a20 * a33 - a23 * a30;
    var b09 = a21 * a32 - a22 * a31;
    var b10 = a21 * a33 - a23 * a31;
    var b11 = a22 * a33 - a23 * a32;
    return b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
  }
  function multiply4(out, a, b) {
    var a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
    var a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
    var a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
    var a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
    var b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3];
    out[0] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
    out[1] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
    out[2] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
    out[3] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
    b0 = b[4];
    b1 = b[5];
    b2 = b[6];
    b3 = b[7];
    out[4] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
    out[5] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
    out[6] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
    out[7] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
    b0 = b[8];
    b1 = b[9];
    b2 = b[10];
    b3 = b[11];
    out[8] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
    out[9] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
    out[10] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
    out[11] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
    b0 = b[12];
    b1 = b[13];
    b2 = b[14];
    b3 = b[15];
    out[12] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
    out[13] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
    out[14] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
    out[15] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
    return out;
  }
  function translate3(out, a, v) {
    var x = v[0], y = v[1], z = v[2];
    var a00, a01, a02, a03;
    var a10, a11, a12, a13;
    var a20, a21, a22, a23;
    if (a === out) {
      out[12] = a[0] * x + a[4] * y + a[8] * z + a[12];
      out[13] = a[1] * x + a[5] * y + a[9] * z + a[13];
      out[14] = a[2] * x + a[6] * y + a[10] * z + a[14];
      out[15] = a[3] * x + a[7] * y + a[11] * z + a[15];
    } else {
      a00 = a[0];
      a01 = a[1];
      a02 = a[2];
      a03 = a[3];
      a10 = a[4];
      a11 = a[5];
      a12 = a[6];
      a13 = a[7];
      a20 = a[8];
      a21 = a[9];
      a22 = a[10];
      a23 = a[11];
      out[0] = a00;
      out[1] = a01;
      out[2] = a02;
      out[3] = a03;
      out[4] = a10;
      out[5] = a11;
      out[6] = a12;
      out[7] = a13;
      out[8] = a20;
      out[9] = a21;
      out[10] = a22;
      out[11] = a23;
      out[12] = a00 * x + a10 * y + a20 * z + a[12];
      out[13] = a01 * x + a11 * y + a21 * z + a[13];
      out[14] = a02 * x + a12 * y + a22 * z + a[14];
      out[15] = a03 * x + a13 * y + a23 * z + a[15];
    }
    return out;
  }
  function scale4(out, a, v) {
    var x = v[0], y = v[1], z = v[2];
    out[0] = a[0] * x;
    out[1] = a[1] * x;
    out[2] = a[2] * x;
    out[3] = a[3] * x;
    out[4] = a[4] * y;
    out[5] = a[5] * y;
    out[6] = a[6] * y;
    out[7] = a[7] * y;
    out[8] = a[8] * z;
    out[9] = a[9] * z;
    out[10] = a[10] * z;
    out[11] = a[11] * z;
    out[12] = a[12];
    out[13] = a[13];
    out[14] = a[14];
    out[15] = a[15];
    return out;
  }
  function rotate4(out, a, rad, axis) {
    var x = axis[0], y = axis[1], z = axis[2];
    var len62 = Math.hypot(x, y, z);
    var s, c2, t;
    var a00, a01, a02, a03;
    var a10, a11, a12, a13;
    var a20, a21, a22, a23;
    var b00, b01, b02;
    var b10, b11, b12;
    var b20, b21, b22;
    if (len62 < EPSILON) {
      return null;
    }
    len62 = 1 / len62;
    x *= len62;
    y *= len62;
    z *= len62;
    s = Math.sin(rad);
    c2 = Math.cos(rad);
    t = 1 - c2;
    a00 = a[0];
    a01 = a[1];
    a02 = a[2];
    a03 = a[3];
    a10 = a[4];
    a11 = a[5];
    a12 = a[6];
    a13 = a[7];
    a20 = a[8];
    a21 = a[9];
    a22 = a[10];
    a23 = a[11];
    b00 = x * x * t + c2;
    b01 = y * x * t + z * s;
    b02 = z * x * t - y * s;
    b10 = x * y * t - z * s;
    b11 = y * y * t + c2;
    b12 = z * y * t + x * s;
    b20 = x * z * t + y * s;
    b21 = y * z * t - x * s;
    b22 = z * z * t + c2;
    out[0] = a00 * b00 + a10 * b01 + a20 * b02;
    out[1] = a01 * b00 + a11 * b01 + a21 * b02;
    out[2] = a02 * b00 + a12 * b01 + a22 * b02;
    out[3] = a03 * b00 + a13 * b01 + a23 * b02;
    out[4] = a00 * b10 + a10 * b11 + a20 * b12;
    out[5] = a01 * b10 + a11 * b11 + a21 * b12;
    out[6] = a02 * b10 + a12 * b11 + a22 * b12;
    out[7] = a03 * b10 + a13 * b11 + a23 * b12;
    out[8] = a00 * b20 + a10 * b21 + a20 * b22;
    out[9] = a01 * b20 + a11 * b21 + a21 * b22;
    out[10] = a02 * b20 + a12 * b21 + a22 * b22;
    out[11] = a03 * b20 + a13 * b21 + a23 * b22;
    if (a !== out) {
      out[12] = a[12];
      out[13] = a[13];
      out[14] = a[14];
      out[15] = a[15];
    }
    return out;
  }
  function rotateX(out, a, rad) {
    var s = Math.sin(rad);
    var c2 = Math.cos(rad);
    var a10 = a[4];
    var a11 = a[5];
    var a12 = a[6];
    var a13 = a[7];
    var a20 = a[8];
    var a21 = a[9];
    var a22 = a[10];
    var a23 = a[11];
    if (a !== out) {
      out[0] = a[0];
      out[1] = a[1];
      out[2] = a[2];
      out[3] = a[3];
      out[12] = a[12];
      out[13] = a[13];
      out[14] = a[14];
      out[15] = a[15];
    }
    out[4] = a10 * c2 + a20 * s;
    out[5] = a11 * c2 + a21 * s;
    out[6] = a12 * c2 + a22 * s;
    out[7] = a13 * c2 + a23 * s;
    out[8] = a20 * c2 - a10 * s;
    out[9] = a21 * c2 - a11 * s;
    out[10] = a22 * c2 - a12 * s;
    out[11] = a23 * c2 - a13 * s;
    return out;
  }
  function rotateY(out, a, rad) {
    var s = Math.sin(rad);
    var c2 = Math.cos(rad);
    var a00 = a[0];
    var a01 = a[1];
    var a02 = a[2];
    var a03 = a[3];
    var a20 = a[8];
    var a21 = a[9];
    var a22 = a[10];
    var a23 = a[11];
    if (a !== out) {
      out[4] = a[4];
      out[5] = a[5];
      out[6] = a[6];
      out[7] = a[7];
      out[12] = a[12];
      out[13] = a[13];
      out[14] = a[14];
      out[15] = a[15];
    }
    out[0] = a00 * c2 - a20 * s;
    out[1] = a01 * c2 - a21 * s;
    out[2] = a02 * c2 - a22 * s;
    out[3] = a03 * c2 - a23 * s;
    out[8] = a00 * s + a20 * c2;
    out[9] = a01 * s + a21 * c2;
    out[10] = a02 * s + a22 * c2;
    out[11] = a03 * s + a23 * c2;
    return out;
  }
  function rotateZ(out, a, rad) {
    var s = Math.sin(rad);
    var c2 = Math.cos(rad);
    var a00 = a[0];
    var a01 = a[1];
    var a02 = a[2];
    var a03 = a[3];
    var a10 = a[4];
    var a11 = a[5];
    var a12 = a[6];
    var a13 = a[7];
    if (a !== out) {
      out[8] = a[8];
      out[9] = a[9];
      out[10] = a[10];
      out[11] = a[11];
      out[12] = a[12];
      out[13] = a[13];
      out[14] = a[14];
      out[15] = a[15];
    }
    out[0] = a00 * c2 + a10 * s;
    out[1] = a01 * c2 + a11 * s;
    out[2] = a02 * c2 + a12 * s;
    out[3] = a03 * c2 + a13 * s;
    out[4] = a10 * c2 - a00 * s;
    out[5] = a11 * c2 - a01 * s;
    out[6] = a12 * c2 - a02 * s;
    out[7] = a13 * c2 - a03 * s;
    return out;
  }
  function fromTranslation3(out, v) {
    out[0] = 1;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = 1;
    out[6] = 0;
    out[7] = 0;
    out[8] = 0;
    out[9] = 0;
    out[10] = 1;
    out[11] = 0;
    out[12] = v[0];
    out[13] = v[1];
    out[14] = v[2];
    out[15] = 1;
    return out;
  }
  function fromScaling4(out, v) {
    out[0] = v[0];
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = v[1];
    out[6] = 0;
    out[7] = 0;
    out[8] = 0;
    out[9] = 0;
    out[10] = v[2];
    out[11] = 0;
    out[12] = 0;
    out[13] = 0;
    out[14] = 0;
    out[15] = 1;
    return out;
  }
  function fromRotation4(out, rad, axis) {
    var x = axis[0], y = axis[1], z = axis[2];
    var len62 = Math.hypot(x, y, z);
    var s, c2, t;
    if (len62 < EPSILON) {
      return null;
    }
    len62 = 1 / len62;
    x *= len62;
    y *= len62;
    z *= len62;
    s = Math.sin(rad);
    c2 = Math.cos(rad);
    t = 1 - c2;
    out[0] = x * x * t + c2;
    out[1] = y * x * t + z * s;
    out[2] = z * x * t - y * s;
    out[3] = 0;
    out[4] = x * y * t - z * s;
    out[5] = y * y * t + c2;
    out[6] = z * y * t + x * s;
    out[7] = 0;
    out[8] = x * z * t + y * s;
    out[9] = y * z * t - x * s;
    out[10] = z * z * t + c2;
    out[11] = 0;
    out[12] = 0;
    out[13] = 0;
    out[14] = 0;
    out[15] = 1;
    return out;
  }
  function fromXRotation(out, rad) {
    var s = Math.sin(rad);
    var c2 = Math.cos(rad);
    out[0] = 1;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = c2;
    out[6] = s;
    out[7] = 0;
    out[8] = 0;
    out[9] = -s;
    out[10] = c2;
    out[11] = 0;
    out[12] = 0;
    out[13] = 0;
    out[14] = 0;
    out[15] = 1;
    return out;
  }
  function fromYRotation(out, rad) {
    var s = Math.sin(rad);
    var c2 = Math.cos(rad);
    out[0] = c2;
    out[1] = 0;
    out[2] = -s;
    out[3] = 0;
    out[4] = 0;
    out[5] = 1;
    out[6] = 0;
    out[7] = 0;
    out[8] = s;
    out[9] = 0;
    out[10] = c2;
    out[11] = 0;
    out[12] = 0;
    out[13] = 0;
    out[14] = 0;
    out[15] = 1;
    return out;
  }
  function fromZRotation(out, rad) {
    var s = Math.sin(rad);
    var c2 = Math.cos(rad);
    out[0] = c2;
    out[1] = s;
    out[2] = 0;
    out[3] = 0;
    out[4] = -s;
    out[5] = c2;
    out[6] = 0;
    out[7] = 0;
    out[8] = 0;
    out[9] = 0;
    out[10] = 1;
    out[11] = 0;
    out[12] = 0;
    out[13] = 0;
    out[14] = 0;
    out[15] = 1;
    return out;
  }
  function fromRotationTranslation(out, q, v) {
    var x = q[0], y = q[1], z = q[2], w = q[3];
    var x2 = x + x;
    var y2 = y + y;
    var z2 = z + z;
    var xx = x * x2;
    var xy = x * y2;
    var xz = x * z2;
    var yy = y * y2;
    var yz = y * z2;
    var zz = z * z2;
    var wx = w * x2;
    var wy = w * y2;
    var wz = w * z2;
    out[0] = 1 - (yy + zz);
    out[1] = xy + wz;
    out[2] = xz - wy;
    out[3] = 0;
    out[4] = xy - wz;
    out[5] = 1 - (xx + zz);
    out[6] = yz + wx;
    out[7] = 0;
    out[8] = xz + wy;
    out[9] = yz - wx;
    out[10] = 1 - (xx + yy);
    out[11] = 0;
    out[12] = v[0];
    out[13] = v[1];
    out[14] = v[2];
    out[15] = 1;
    return out;
  }
  function fromQuat2(out, a) {
    var translation = new ARRAY_TYPE(3);
    var bx = -a[0], by = -a[1], bz = -a[2], bw = a[3], ax = a[4], ay = a[5], az = a[6], aw = a[7];
    var magnitude = bx * bx + by * by + bz * bz + bw * bw;
    if (magnitude > 0) {
      translation[0] = (ax * bw + aw * bx + ay * bz - az * by) * 2 / magnitude;
      translation[1] = (ay * bw + aw * by + az * bx - ax * bz) * 2 / magnitude;
      translation[2] = (az * bw + aw * bz + ax * by - ay * bx) * 2 / magnitude;
    } else {
      translation[0] = (ax * bw + aw * bx + ay * bz - az * by) * 2;
      translation[1] = (ay * bw + aw * by + az * bx - ax * bz) * 2;
      translation[2] = (az * bw + aw * bz + ax * by - ay * bx) * 2;
    }
    fromRotationTranslation(out, a, translation);
    return out;
  }
  function getTranslation(out, mat) {
    out[0] = mat[12];
    out[1] = mat[13];
    out[2] = mat[14];
    return out;
  }
  function getScaling(out, mat) {
    var m11 = mat[0];
    var m12 = mat[1];
    var m13 = mat[2];
    var m21 = mat[4];
    var m22 = mat[5];
    var m23 = mat[6];
    var m31 = mat[8];
    var m32 = mat[9];
    var m33 = mat[10];
    out[0] = Math.hypot(m11, m12, m13);
    out[1] = Math.hypot(m21, m22, m23);
    out[2] = Math.hypot(m31, m32, m33);
    return out;
  }
  function getRotation(out, mat) {
    var scaling = new ARRAY_TYPE(3);
    getScaling(scaling, mat);
    var is1 = 1 / scaling[0];
    var is2 = 1 / scaling[1];
    var is3 = 1 / scaling[2];
    var sm11 = mat[0] * is1;
    var sm12 = mat[1] * is2;
    var sm13 = mat[2] * is3;
    var sm21 = mat[4] * is1;
    var sm22 = mat[5] * is2;
    var sm23 = mat[6] * is3;
    var sm31 = mat[8] * is1;
    var sm32 = mat[9] * is2;
    var sm33 = mat[10] * is3;
    var trace = sm11 + sm22 + sm33;
    var S = 0;
    if (trace > 0) {
      S = Math.sqrt(trace + 1) * 2;
      out[3] = 0.25 * S;
      out[0] = (sm23 - sm32) / S;
      out[1] = (sm31 - sm13) / S;
      out[2] = (sm12 - sm21) / S;
    } else if (sm11 > sm22 && sm11 > sm33) {
      S = Math.sqrt(1 + sm11 - sm22 - sm33) * 2;
      out[3] = (sm23 - sm32) / S;
      out[0] = 0.25 * S;
      out[1] = (sm12 + sm21) / S;
      out[2] = (sm31 + sm13) / S;
    } else if (sm22 > sm33) {
      S = Math.sqrt(1 + sm22 - sm11 - sm33) * 2;
      out[3] = (sm31 - sm13) / S;
      out[0] = (sm12 + sm21) / S;
      out[1] = 0.25 * S;
      out[2] = (sm23 + sm32) / S;
    } else {
      S = Math.sqrt(1 + sm33 - sm11 - sm22) * 2;
      out[3] = (sm12 - sm21) / S;
      out[0] = (sm31 + sm13) / S;
      out[1] = (sm23 + sm32) / S;
      out[2] = 0.25 * S;
    }
    return out;
  }
  function fromRotationTranslationScale(out, q, v, s) {
    var x = q[0], y = q[1], z = q[2], w = q[3];
    var x2 = x + x;
    var y2 = y + y;
    var z2 = z + z;
    var xx = x * x2;
    var xy = x * y2;
    var xz = x * z2;
    var yy = y * y2;
    var yz = y * z2;
    var zz = z * z2;
    var wx = w * x2;
    var wy = w * y2;
    var wz = w * z2;
    var sx = s[0];
    var sy = s[1];
    var sz = s[2];
    out[0] = (1 - (yy + zz)) * sx;
    out[1] = (xy + wz) * sx;
    out[2] = (xz - wy) * sx;
    out[3] = 0;
    out[4] = (xy - wz) * sy;
    out[5] = (1 - (xx + zz)) * sy;
    out[6] = (yz + wx) * sy;
    out[7] = 0;
    out[8] = (xz + wy) * sz;
    out[9] = (yz - wx) * sz;
    out[10] = (1 - (xx + yy)) * sz;
    out[11] = 0;
    out[12] = v[0];
    out[13] = v[1];
    out[14] = v[2];
    out[15] = 1;
    return out;
  }
  function fromRotationTranslationScaleOrigin(out, q, v, s, o) {
    var x = q[0], y = q[1], z = q[2], w = q[3];
    var x2 = x + x;
    var y2 = y + y;
    var z2 = z + z;
    var xx = x * x2;
    var xy = x * y2;
    var xz = x * z2;
    var yy = y * y2;
    var yz = y * z2;
    var zz = z * z2;
    var wx = w * x2;
    var wy = w * y2;
    var wz = w * z2;
    var sx = s[0];
    var sy = s[1];
    var sz = s[2];
    var ox = o[0];
    var oy = o[1];
    var oz = o[2];
    var out0 = (1 - (yy + zz)) * sx;
    var out1 = (xy + wz) * sx;
    var out2 = (xz - wy) * sx;
    var out4 = (xy - wz) * sy;
    var out5 = (1 - (xx + zz)) * sy;
    var out6 = (yz + wx) * sy;
    var out8 = (xz + wy) * sz;
    var out9 = (yz - wx) * sz;
    var out10 = (1 - (xx + yy)) * sz;
    out[0] = out0;
    out[1] = out1;
    out[2] = out2;
    out[3] = 0;
    out[4] = out4;
    out[5] = out5;
    out[6] = out6;
    out[7] = 0;
    out[8] = out8;
    out[9] = out9;
    out[10] = out10;
    out[11] = 0;
    out[12] = v[0] + ox - (out0 * ox + out4 * oy + out8 * oz);
    out[13] = v[1] + oy - (out1 * ox + out5 * oy + out9 * oz);
    out[14] = v[2] + oz - (out2 * ox + out6 * oy + out10 * oz);
    out[15] = 1;
    return out;
  }
  function fromQuat3(out, q) {
    var x = q[0], y = q[1], z = q[2], w = q[3];
    var x2 = x + x;
    var y2 = y + y;
    var z2 = z + z;
    var xx = x * x2;
    var yx = y * x2;
    var yy = y * y2;
    var zx = z * x2;
    var zy = z * y2;
    var zz = z * z2;
    var wx = w * x2;
    var wy = w * y2;
    var wz = w * z2;
    out[0] = 1 - yy - zz;
    out[1] = yx + wz;
    out[2] = zx - wy;
    out[3] = 0;
    out[4] = yx - wz;
    out[5] = 1 - xx - zz;
    out[6] = zy + wx;
    out[7] = 0;
    out[8] = zx + wy;
    out[9] = zy - wx;
    out[10] = 1 - xx - yy;
    out[11] = 0;
    out[12] = 0;
    out[13] = 0;
    out[14] = 0;
    out[15] = 1;
    return out;
  }
  function frustum(out, left, right, bottom, top, near, far) {
    var rl = 1 / (right - left);
    var tb = 1 / (top - bottom);
    var nf = 1 / (near - far);
    out[0] = near * 2 * rl;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = near * 2 * tb;
    out[6] = 0;
    out[7] = 0;
    out[8] = (right + left) * rl;
    out[9] = (top + bottom) * tb;
    out[10] = (far + near) * nf;
    out[11] = -1;
    out[12] = 0;
    out[13] = 0;
    out[14] = far * near * 2 * nf;
    out[15] = 0;
    return out;
  }
  function perspectiveNO(out, fovy, aspect, near, far) {
    var f = 1 / Math.tan(fovy / 2), nf;
    out[0] = f / aspect;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = f;
    out[6] = 0;
    out[7] = 0;
    out[8] = 0;
    out[9] = 0;
    out[11] = -1;
    out[12] = 0;
    out[13] = 0;
    out[15] = 0;
    if (far != null && far !== Infinity) {
      nf = 1 / (near - far);
      out[10] = (far + near) * nf;
      out[14] = 2 * far * near * nf;
    } else {
      out[10] = -1;
      out[14] = -2 * near;
    }
    return out;
  }
  var perspective = perspectiveNO;
  function perspectiveZO(out, fovy, aspect, near, far) {
    var f = 1 / Math.tan(fovy / 2), nf;
    out[0] = f / aspect;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = f;
    out[6] = 0;
    out[7] = 0;
    out[8] = 0;
    out[9] = 0;
    out[11] = -1;
    out[12] = 0;
    out[13] = 0;
    out[15] = 0;
    if (far != null && far !== Infinity) {
      nf = 1 / (near - far);
      out[10] = far * nf;
      out[14] = far * near * nf;
    } else {
      out[10] = -1;
      out[14] = -near;
    }
    return out;
  }
  function perspectiveFromFieldOfView(out, fov, near, far) {
    var upTan = Math.tan(fov.upDegrees * Math.PI / 180);
    var downTan = Math.tan(fov.downDegrees * Math.PI / 180);
    var leftTan = Math.tan(fov.leftDegrees * Math.PI / 180);
    var rightTan = Math.tan(fov.rightDegrees * Math.PI / 180);
    var xScale = 2 / (leftTan + rightTan);
    var yScale = 2 / (upTan + downTan);
    out[0] = xScale;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = yScale;
    out[6] = 0;
    out[7] = 0;
    out[8] = -((leftTan - rightTan) * xScale * 0.5);
    out[9] = (upTan - downTan) * yScale * 0.5;
    out[10] = far / (near - far);
    out[11] = -1;
    out[12] = 0;
    out[13] = 0;
    out[14] = far * near / (near - far);
    out[15] = 0;
    return out;
  }
  function orthoNO(out, left, right, bottom, top, near, far) {
    var lr = 1 / (left - right);
    var bt = 1 / (bottom - top);
    var nf = 1 / (near - far);
    out[0] = -2 * lr;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = -2 * bt;
    out[6] = 0;
    out[7] = 0;
    out[8] = 0;
    out[9] = 0;
    out[10] = 2 * nf;
    out[11] = 0;
    out[12] = (left + right) * lr;
    out[13] = (top + bottom) * bt;
    out[14] = (far + near) * nf;
    out[15] = 1;
    return out;
  }
  var ortho = orthoNO;
  function orthoZO(out, left, right, bottom, top, near, far) {
    var lr = 1 / (left - right);
    var bt = 1 / (bottom - top);
    var nf = 1 / (near - far);
    out[0] = -2 * lr;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = -2 * bt;
    out[6] = 0;
    out[7] = 0;
    out[8] = 0;
    out[9] = 0;
    out[10] = nf;
    out[11] = 0;
    out[12] = (left + right) * lr;
    out[13] = (top + bottom) * bt;
    out[14] = near * nf;
    out[15] = 1;
    return out;
  }
  function lookAt(out, eye, center, up) {
    var x0, x1, x2, y0, y1, y2, z0, z1, z2, len62;
    var eyex = eye[0];
    var eyey = eye[1];
    var eyez = eye[2];
    var upx = up[0];
    var upy = up[1];
    var upz = up[2];
    var centerx = center[0];
    var centery = center[1];
    var centerz = center[2];
    if (Math.abs(eyex - centerx) < EPSILON && Math.abs(eyey - centery) < EPSILON && Math.abs(eyez - centerz) < EPSILON) {
      return identity4(out);
    }
    z0 = eyex - centerx;
    z1 = eyey - centery;
    z2 = eyez - centerz;
    len62 = 1 / Math.hypot(z0, z1, z2);
    z0 *= len62;
    z1 *= len62;
    z2 *= len62;
    x0 = upy * z2 - upz * z1;
    x1 = upz * z0 - upx * z2;
    x2 = upx * z1 - upy * z0;
    len62 = Math.hypot(x0, x1, x2);
    if (!len62) {
      x0 = 0;
      x1 = 0;
      x2 = 0;
    } else {
      len62 = 1 / len62;
      x0 *= len62;
      x1 *= len62;
      x2 *= len62;
    }
    y0 = z1 * x2 - z2 * x1;
    y1 = z2 * x0 - z0 * x2;
    y2 = z0 * x1 - z1 * x0;
    len62 = Math.hypot(y0, y1, y2);
    if (!len62) {
      y0 = 0;
      y1 = 0;
      y2 = 0;
    } else {
      len62 = 1 / len62;
      y0 *= len62;
      y1 *= len62;
      y2 *= len62;
    }
    out[0] = x0;
    out[1] = y0;
    out[2] = z0;
    out[3] = 0;
    out[4] = x1;
    out[5] = y1;
    out[6] = z1;
    out[7] = 0;
    out[8] = x2;
    out[9] = y2;
    out[10] = z2;
    out[11] = 0;
    out[12] = -(x0 * eyex + x1 * eyey + x2 * eyez);
    out[13] = -(y0 * eyex + y1 * eyey + y2 * eyez);
    out[14] = -(z0 * eyex + z1 * eyey + z2 * eyez);
    out[15] = 1;
    return out;
  }
  function targetTo(out, eye, target, up) {
    var eyex = eye[0], eyey = eye[1], eyez = eye[2], upx = up[0], upy = up[1], upz = up[2];
    var z0 = eyex - target[0], z1 = eyey - target[1], z2 = eyez - target[2];
    var len62 = z0 * z0 + z1 * z1 + z2 * z2;
    if (len62 > 0) {
      len62 = 1 / Math.sqrt(len62);
      z0 *= len62;
      z1 *= len62;
      z2 *= len62;
    }
    var x0 = upy * z2 - upz * z1, x1 = upz * z0 - upx * z2, x2 = upx * z1 - upy * z0;
    len62 = x0 * x0 + x1 * x1 + x2 * x2;
    if (len62 > 0) {
      len62 = 1 / Math.sqrt(len62);
      x0 *= len62;
      x1 *= len62;
      x2 *= len62;
    }
    out[0] = x0;
    out[1] = x1;
    out[2] = x2;
    out[3] = 0;
    out[4] = z1 * x2 - z2 * x1;
    out[5] = z2 * x0 - z0 * x2;
    out[6] = z0 * x1 - z1 * x0;
    out[7] = 0;
    out[8] = z0;
    out[9] = z1;
    out[10] = z2;
    out[11] = 0;
    out[12] = eyex;
    out[13] = eyey;
    out[14] = eyez;
    out[15] = 1;
    return out;
  }
  function str4(a) {
    return "mat4(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ", " + a[4] + ", " + a[5] + ", " + a[6] + ", " + a[7] + ", " + a[8] + ", " + a[9] + ", " + a[10] + ", " + a[11] + ", " + a[12] + ", " + a[13] + ", " + a[14] + ", " + a[15] + ")";
  }
  function frob4(a) {
    return Math.hypot(a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7], a[8], a[9], a[10], a[11], a[12], a[13], a[14], a[15]);
  }
  function add4(out, a, b) {
    out[0] = a[0] + b[0];
    out[1] = a[1] + b[1];
    out[2] = a[2] + b[2];
    out[3] = a[3] + b[3];
    out[4] = a[4] + b[4];
    out[5] = a[5] + b[5];
    out[6] = a[6] + b[6];
    out[7] = a[7] + b[7];
    out[8] = a[8] + b[8];
    out[9] = a[9] + b[9];
    out[10] = a[10] + b[10];
    out[11] = a[11] + b[11];
    out[12] = a[12] + b[12];
    out[13] = a[13] + b[13];
    out[14] = a[14] + b[14];
    out[15] = a[15] + b[15];
    return out;
  }
  function subtract4(out, a, b) {
    out[0] = a[0] - b[0];
    out[1] = a[1] - b[1];
    out[2] = a[2] - b[2];
    out[3] = a[3] - b[3];
    out[4] = a[4] - b[4];
    out[5] = a[5] - b[5];
    out[6] = a[6] - b[6];
    out[7] = a[7] - b[7];
    out[8] = a[8] - b[8];
    out[9] = a[9] - b[9];
    out[10] = a[10] - b[10];
    out[11] = a[11] - b[11];
    out[12] = a[12] - b[12];
    out[13] = a[13] - b[13];
    out[14] = a[14] - b[14];
    out[15] = a[15] - b[15];
    return out;
  }
  function multiplyScalar4(out, a, b) {
    out[0] = a[0] * b;
    out[1] = a[1] * b;
    out[2] = a[2] * b;
    out[3] = a[3] * b;
    out[4] = a[4] * b;
    out[5] = a[5] * b;
    out[6] = a[6] * b;
    out[7] = a[7] * b;
    out[8] = a[8] * b;
    out[9] = a[9] * b;
    out[10] = a[10] * b;
    out[11] = a[11] * b;
    out[12] = a[12] * b;
    out[13] = a[13] * b;
    out[14] = a[14] * b;
    out[15] = a[15] * b;
    return out;
  }
  function multiplyScalarAndAdd4(out, a, b, scale102) {
    out[0] = a[0] + b[0] * scale102;
    out[1] = a[1] + b[1] * scale102;
    out[2] = a[2] + b[2] * scale102;
    out[3] = a[3] + b[3] * scale102;
    out[4] = a[4] + b[4] * scale102;
    out[5] = a[5] + b[5] * scale102;
    out[6] = a[6] + b[6] * scale102;
    out[7] = a[7] + b[7] * scale102;
    out[8] = a[8] + b[8] * scale102;
    out[9] = a[9] + b[9] * scale102;
    out[10] = a[10] + b[10] * scale102;
    out[11] = a[11] + b[11] * scale102;
    out[12] = a[12] + b[12] * scale102;
    out[13] = a[13] + b[13] * scale102;
    out[14] = a[14] + b[14] * scale102;
    out[15] = a[15] + b[15] * scale102;
    return out;
  }
  function exactEquals4(a, b) {
    return a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3] && a[4] === b[4] && a[5] === b[5] && a[6] === b[6] && a[7] === b[7] && a[8] === b[8] && a[9] === b[9] && a[10] === b[10] && a[11] === b[11] && a[12] === b[12] && a[13] === b[13] && a[14] === b[14] && a[15] === b[15];
  }
  function equals5(a, b) {
    var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
    var a4 = a[4], a5 = a[5], a6 = a[6], a7 = a[7];
    var a8 = a[8], a9 = a[9], a10 = a[10], a11 = a[11];
    var a12 = a[12], a13 = a[13], a14 = a[14], a15 = a[15];
    var b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3];
    var b4 = b[4], b5 = b[5], b6 = b[6], b7 = b[7];
    var b8 = b[8], b9 = b[9], b10 = b[10], b11 = b[11];
    var b12 = b[12], b13 = b[13], b14 = b[14], b15 = b[15];
    return Math.abs(a0 - b0) <= EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b2) <= EPSILON * Math.max(1, Math.abs(a2), Math.abs(b2)) && Math.abs(a3 - b3) <= EPSILON * Math.max(1, Math.abs(a3), Math.abs(b3)) && Math.abs(a4 - b4) <= EPSILON * Math.max(1, Math.abs(a4), Math.abs(b4)) && Math.abs(a5 - b5) <= EPSILON * Math.max(1, Math.abs(a5), Math.abs(b5)) && Math.abs(a6 - b6) <= EPSILON * Math.max(1, Math.abs(a6), Math.abs(b6)) && Math.abs(a7 - b7) <= EPSILON * Math.max(1, Math.abs(a7), Math.abs(b7)) && Math.abs(a8 - b8) <= EPSILON * Math.max(1, Math.abs(a8), Math.abs(b8)) && Math.abs(a9 - b9) <= EPSILON * Math.max(1, Math.abs(a9), Math.abs(b9)) && Math.abs(a10 - b10) <= EPSILON * Math.max(1, Math.abs(a10), Math.abs(b10)) && Math.abs(a11 - b11) <= EPSILON * Math.max(1, Math.abs(a11), Math.abs(b11)) && Math.abs(a12 - b12) <= EPSILON * Math.max(1, Math.abs(a12), Math.abs(b12)) && Math.abs(a13 - b13) <= EPSILON * Math.max(1, Math.abs(a13), Math.abs(b13)) && Math.abs(a14 - b14) <= EPSILON * Math.max(1, Math.abs(a14), Math.abs(b14)) && Math.abs(a15 - b15) <= EPSILON * Math.max(1, Math.abs(a15), Math.abs(b15));
  }
  var mul4 = multiply4;
  var sub4 = subtract4;
  var quat_exports = {};
  __export2(quat_exports, {
    add: () => add7,
    calculateW: () => calculateW,
    clone: () => clone7,
    conjugate: () => conjugate,
    copy: () => copy7,
    create: () => create7,
    dot: () => dot3,
    equals: () => equals8,
    exactEquals: () => exactEquals7,
    exp: () => exp,
    fromEuler: () => fromEuler,
    fromMat3: () => fromMat3,
    fromValues: () => fromValues7,
    getAngle: () => getAngle,
    getAxisAngle: () => getAxisAngle,
    identity: () => identity5,
    invert: () => invert5,
    len: () => len3,
    length: () => length3,
    lerp: () => lerp3,
    ln: () => ln,
    mul: () => mul7,
    multiply: () => multiply7,
    normalize: () => normalize3,
    pow: () => pow,
    random: () => random3,
    rotateX: () => rotateX3,
    rotateY: () => rotateY3,
    rotateZ: () => rotateZ3,
    rotationTo: () => rotationTo,
    scale: () => scale7,
    set: () => set7,
    setAxes: () => setAxes,
    setAxisAngle: () => setAxisAngle,
    slerp: () => slerp,
    sqlerp: () => sqlerp,
    sqrLen: () => sqrLen3,
    squaredLength: () => squaredLength3,
    str: () => str7
  });
  var vec3_exports = {};
  __export2(vec3_exports, {
    add: () => add5,
    angle: () => angle,
    bezier: () => bezier,
    ceil: () => ceil,
    clone: () => clone5,
    copy: () => copy5,
    create: () => create5,
    cross: () => cross,
    dist: () => dist,
    distance: () => distance,
    div: () => div,
    divide: () => divide,
    dot: () => dot,
    equals: () => equals6,
    exactEquals: () => exactEquals5,
    floor: () => floor,
    forEach: () => forEach,
    fromValues: () => fromValues5,
    hermite: () => hermite,
    inverse: () => inverse,
    len: () => len,
    length: () => length,
    lerp: () => lerp,
    max: () => max,
    min: () => min,
    mul: () => mul5,
    multiply: () => multiply5,
    negate: () => negate,
    normalize: () => normalize,
    random: () => random,
    rotateX: () => rotateX2,
    rotateY: () => rotateY2,
    rotateZ: () => rotateZ2,
    round: () => round,
    scale: () => scale5,
    scaleAndAdd: () => scaleAndAdd,
    set: () => set5,
    sqrDist: () => sqrDist,
    sqrLen: () => sqrLen,
    squaredDistance: () => squaredDistance,
    squaredLength: () => squaredLength,
    str: () => str5,
    sub: () => sub5,
    subtract: () => subtract5,
    transformMat3: () => transformMat3,
    transformMat4: () => transformMat4,
    transformQuat: () => transformQuat,
    zero: () => zero
  });
  function create5() {
    var out = new ARRAY_TYPE(3);
    if (ARRAY_TYPE != Float32Array) {
      out[0] = 0;
      out[1] = 0;
      out[2] = 0;
    }
    return out;
  }
  function clone5(a) {
    var out = new ARRAY_TYPE(3);
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    return out;
  }
  function length(a) {
    var x = a[0];
    var y = a[1];
    var z = a[2];
    return Math.hypot(x, y, z);
  }
  function fromValues5(x, y, z) {
    var out = new ARRAY_TYPE(3);
    out[0] = x;
    out[1] = y;
    out[2] = z;
    return out;
  }
  function copy5(out, a) {
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    return out;
  }
  function set5(out, x, y, z) {
    out[0] = x;
    out[1] = y;
    out[2] = z;
    return out;
  }
  function add5(out, a, b) {
    out[0] = a[0] + b[0];
    out[1] = a[1] + b[1];
    out[2] = a[2] + b[2];
    return out;
  }
  function subtract5(out, a, b) {
    out[0] = a[0] - b[0];
    out[1] = a[1] - b[1];
    out[2] = a[2] - b[2];
    return out;
  }
  function multiply5(out, a, b) {
    out[0] = a[0] * b[0];
    out[1] = a[1] * b[1];
    out[2] = a[2] * b[2];
    return out;
  }
  function divide(out, a, b) {
    out[0] = a[0] / b[0];
    out[1] = a[1] / b[1];
    out[2] = a[2] / b[2];
    return out;
  }
  function ceil(out, a) {
    out[0] = Math.ceil(a[0]);
    out[1] = Math.ceil(a[1]);
    out[2] = Math.ceil(a[2]);
    return out;
  }
  function floor(out, a) {
    out[0] = Math.floor(a[0]);
    out[1] = Math.floor(a[1]);
    out[2] = Math.floor(a[2]);
    return out;
  }
  function min(out, a, b) {
    out[0] = Math.min(a[0], b[0]);
    out[1] = Math.min(a[1], b[1]);
    out[2] = Math.min(a[2], b[2]);
    return out;
  }
  function max(out, a, b) {
    out[0] = Math.max(a[0], b[0]);
    out[1] = Math.max(a[1], b[1]);
    out[2] = Math.max(a[2], b[2]);
    return out;
  }
  function round(out, a) {
    out[0] = Math.round(a[0]);
    out[1] = Math.round(a[1]);
    out[2] = Math.round(a[2]);
    return out;
  }
  function scale5(out, a, b) {
    out[0] = a[0] * b;
    out[1] = a[1] * b;
    out[2] = a[2] * b;
    return out;
  }
  function scaleAndAdd(out, a, b, scale102) {
    out[0] = a[0] + b[0] * scale102;
    out[1] = a[1] + b[1] * scale102;
    out[2] = a[2] + b[2] * scale102;
    return out;
  }
  function distance(a, b) {
    var x = b[0] - a[0];
    var y = b[1] - a[1];
    var z = b[2] - a[2];
    return Math.hypot(x, y, z);
  }
  function squaredDistance(a, b) {
    var x = b[0] - a[0];
    var y = b[1] - a[1];
    var z = b[2] - a[2];
    return x * x + y * y + z * z;
  }
  function squaredLength(a) {
    var x = a[0];
    var y = a[1];
    var z = a[2];
    return x * x + y * y + z * z;
  }
  function negate(out, a) {
    out[0] = -a[0];
    out[1] = -a[1];
    out[2] = -a[2];
    return out;
  }
  function inverse(out, a) {
    out[0] = 1 / a[0];
    out[1] = 1 / a[1];
    out[2] = 1 / a[2];
    return out;
  }
  function normalize(out, a) {
    var x = a[0];
    var y = a[1];
    var z = a[2];
    var len62 = x * x + y * y + z * z;
    if (len62 > 0) {
      len62 = 1 / Math.sqrt(len62);
    }
    out[0] = a[0] * len62;
    out[1] = a[1] * len62;
    out[2] = a[2] * len62;
    return out;
  }
  function dot(a, b) {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  }
  function cross(out, a, b) {
    var ax = a[0], ay = a[1], az = a[2];
    var bx = b[0], by = b[1], bz = b[2];
    out[0] = ay * bz - az * by;
    out[1] = az * bx - ax * bz;
    out[2] = ax * by - ay * bx;
    return out;
  }
  function lerp(out, a, b, t) {
    var ax = a[0];
    var ay = a[1];
    var az = a[2];
    out[0] = ax + t * (b[0] - ax);
    out[1] = ay + t * (b[1] - ay);
    out[2] = az + t * (b[2] - az);
    return out;
  }
  function hermite(out, a, b, c2, d, t) {
    var factorTimes2 = t * t;
    var factor1 = factorTimes2 * (2 * t - 3) + 1;
    var factor2 = factorTimes2 * (t - 2) + t;
    var factor3 = factorTimes2 * (t - 1);
    var factor4 = factorTimes2 * (3 - 2 * t);
    out[0] = a[0] * factor1 + b[0] * factor2 + c2[0] * factor3 + d[0] * factor4;
    out[1] = a[1] * factor1 + b[1] * factor2 + c2[1] * factor3 + d[1] * factor4;
    out[2] = a[2] * factor1 + b[2] * factor2 + c2[2] * factor3 + d[2] * factor4;
    return out;
  }
  function bezier(out, a, b, c2, d, t) {
    var inverseFactor = 1 - t;
    var inverseFactorTimesTwo = inverseFactor * inverseFactor;
    var factorTimes2 = t * t;
    var factor1 = inverseFactorTimesTwo * inverseFactor;
    var factor2 = 3 * t * inverseFactorTimesTwo;
    var factor3 = 3 * factorTimes2 * inverseFactor;
    var factor4 = factorTimes2 * t;
    out[0] = a[0] * factor1 + b[0] * factor2 + c2[0] * factor3 + d[0] * factor4;
    out[1] = a[1] * factor1 + b[1] * factor2 + c2[1] * factor3 + d[1] * factor4;
    out[2] = a[2] * factor1 + b[2] * factor2 + c2[2] * factor3 + d[2] * factor4;
    return out;
  }
  function random(out, scale102) {
    scale102 = scale102 || 1;
    var r = RANDOM() * 2 * Math.PI;
    var z = RANDOM() * 2 - 1;
    var zScale = Math.sqrt(1 - z * z) * scale102;
    out[0] = Math.cos(r) * zScale;
    out[1] = Math.sin(r) * zScale;
    out[2] = z * scale102;
    return out;
  }
  function transformMat4(out, a, m) {
    var x = a[0], y = a[1], z = a[2];
    var w = m[3] * x + m[7] * y + m[11] * z + m[15];
    w = w || 1;
    out[0] = (m[0] * x + m[4] * y + m[8] * z + m[12]) / w;
    out[1] = (m[1] * x + m[5] * y + m[9] * z + m[13]) / w;
    out[2] = (m[2] * x + m[6] * y + m[10] * z + m[14]) / w;
    return out;
  }
  function transformMat3(out, a, m) {
    var x = a[0], y = a[1], z = a[2];
    out[0] = x * m[0] + y * m[3] + z * m[6];
    out[1] = x * m[1] + y * m[4] + z * m[7];
    out[2] = x * m[2] + y * m[5] + z * m[8];
    return out;
  }
  function transformQuat(out, a, q) {
    var qx = q[0], qy = q[1], qz = q[2], qw = q[3];
    var x = a[0], y = a[1], z = a[2];
    var uvx = qy * z - qz * y, uvy = qz * x - qx * z, uvz = qx * y - qy * x;
    var uuvx = qy * uvz - qz * uvy, uuvy = qz * uvx - qx * uvz, uuvz = qx * uvy - qy * uvx;
    var w2 = qw * 2;
    uvx *= w2;
    uvy *= w2;
    uvz *= w2;
    uuvx *= 2;
    uuvy *= 2;
    uuvz *= 2;
    out[0] = x + uvx + uuvx;
    out[1] = y + uvy + uuvy;
    out[2] = z + uvz + uuvz;
    return out;
  }
  function rotateX2(out, a, b, rad) {
    var p = [], r = [];
    p[0] = a[0] - b[0];
    p[1] = a[1] - b[1];
    p[2] = a[2] - b[2];
    r[0] = p[0];
    r[1] = p[1] * Math.cos(rad) - p[2] * Math.sin(rad);
    r[2] = p[1] * Math.sin(rad) + p[2] * Math.cos(rad);
    out[0] = r[0] + b[0];
    out[1] = r[1] + b[1];
    out[2] = r[2] + b[2];
    return out;
  }
  function rotateY2(out, a, b, rad) {
    var p = [], r = [];
    p[0] = a[0] - b[0];
    p[1] = a[1] - b[1];
    p[2] = a[2] - b[2];
    r[0] = p[2] * Math.sin(rad) + p[0] * Math.cos(rad);
    r[1] = p[1];
    r[2] = p[2] * Math.cos(rad) - p[0] * Math.sin(rad);
    out[0] = r[0] + b[0];
    out[1] = r[1] + b[1];
    out[2] = r[2] + b[2];
    return out;
  }
  function rotateZ2(out, a, b, rad) {
    var p = [], r = [];
    p[0] = a[0] - b[0];
    p[1] = a[1] - b[1];
    p[2] = a[2] - b[2];
    r[0] = p[0] * Math.cos(rad) - p[1] * Math.sin(rad);
    r[1] = p[0] * Math.sin(rad) + p[1] * Math.cos(rad);
    r[2] = p[2];
    out[0] = r[0] + b[0];
    out[1] = r[1] + b[1];
    out[2] = r[2] + b[2];
    return out;
  }
  function angle(a, b) {
    var ax = a[0], ay = a[1], az = a[2], bx = b[0], by = b[1], bz = b[2], mag1 = Math.sqrt(ax * ax + ay * ay + az * az), mag2 = Math.sqrt(bx * bx + by * by + bz * bz), mag = mag1 * mag2, cosine = mag && dot(a, b) / mag;
    return Math.acos(Math.min(Math.max(cosine, -1), 1));
  }
  function zero(out) {
    out[0] = 0;
    out[1] = 0;
    out[2] = 0;
    return out;
  }
  function str5(a) {
    return "vec3(" + a[0] + ", " + a[1] + ", " + a[2] + ")";
  }
  function exactEquals5(a, b) {
    return a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
  }
  function equals6(a, b) {
    var a0 = a[0], a1 = a[1], a2 = a[2];
    var b0 = b[0], b1 = b[1], b2 = b[2];
    return Math.abs(a0 - b0) <= EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b2) <= EPSILON * Math.max(1, Math.abs(a2), Math.abs(b2));
  }
  var sub5 = subtract5;
  var mul5 = multiply5;
  var div = divide;
  var dist = distance;
  var sqrDist = squaredDistance;
  var len = length;
  var sqrLen = squaredLength;
  var forEach = (function() {
    var vec = create5();
    return function(a, stride, offset, count, fn, arg) {
      var i, l;
      if (!stride) {
        stride = 3;
      }
      if (!offset) {
        offset = 0;
      }
      if (count) {
        l = Math.min(count * stride + offset, a.length);
      } else {
        l = a.length;
      }
      for (i = offset; i < l; i += stride) {
        vec[0] = a[i];
        vec[1] = a[i + 1];
        vec[2] = a[i + 2];
        fn(vec, vec, arg);
        a[i] = vec[0];
        a[i + 1] = vec[1];
        a[i + 2] = vec[2];
      }
      return a;
    };
  })();
  var vec4_exports = {};
  __export2(vec4_exports, {
    add: () => add6,
    ceil: () => ceil2,
    clone: () => clone6,
    copy: () => copy6,
    create: () => create6,
    cross: () => cross2,
    dist: () => dist2,
    distance: () => distance2,
    div: () => div2,
    divide: () => divide2,
    dot: () => dot2,
    equals: () => equals7,
    exactEquals: () => exactEquals6,
    floor: () => floor2,
    forEach: () => forEach2,
    fromValues: () => fromValues6,
    inverse: () => inverse2,
    len: () => len2,
    length: () => length2,
    lerp: () => lerp2,
    max: () => max2,
    min: () => min2,
    mul: () => mul6,
    multiply: () => multiply6,
    negate: () => negate2,
    normalize: () => normalize2,
    random: () => random2,
    round: () => round2,
    scale: () => scale6,
    scaleAndAdd: () => scaleAndAdd2,
    set: () => set6,
    sqrDist: () => sqrDist2,
    sqrLen: () => sqrLen2,
    squaredDistance: () => squaredDistance2,
    squaredLength: () => squaredLength2,
    str: () => str6,
    sub: () => sub6,
    subtract: () => subtract6,
    transformMat4: () => transformMat42,
    transformQuat: () => transformQuat2,
    zero: () => zero2
  });
  function create6() {
    var out = new ARRAY_TYPE(4);
    if (ARRAY_TYPE != Float32Array) {
      out[0] = 0;
      out[1] = 0;
      out[2] = 0;
      out[3] = 0;
    }
    return out;
  }
  function clone6(a) {
    var out = new ARRAY_TYPE(4);
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    out[3] = a[3];
    return out;
  }
  function fromValues6(x, y, z, w) {
    var out = new ARRAY_TYPE(4);
    out[0] = x;
    out[1] = y;
    out[2] = z;
    out[3] = w;
    return out;
  }
  function copy6(out, a) {
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    out[3] = a[3];
    return out;
  }
  function set6(out, x, y, z, w) {
    out[0] = x;
    out[1] = y;
    out[2] = z;
    out[3] = w;
    return out;
  }
  function add6(out, a, b) {
    out[0] = a[0] + b[0];
    out[1] = a[1] + b[1];
    out[2] = a[2] + b[2];
    out[3] = a[3] + b[3];
    return out;
  }
  function subtract6(out, a, b) {
    out[0] = a[0] - b[0];
    out[1] = a[1] - b[1];
    out[2] = a[2] - b[2];
    out[3] = a[3] - b[3];
    return out;
  }
  function multiply6(out, a, b) {
    out[0] = a[0] * b[0];
    out[1] = a[1] * b[1];
    out[2] = a[2] * b[2];
    out[3] = a[3] * b[3];
    return out;
  }
  function divide2(out, a, b) {
    out[0] = a[0] / b[0];
    out[1] = a[1] / b[1];
    out[2] = a[2] / b[2];
    out[3] = a[3] / b[3];
    return out;
  }
  function ceil2(out, a) {
    out[0] = Math.ceil(a[0]);
    out[1] = Math.ceil(a[1]);
    out[2] = Math.ceil(a[2]);
    out[3] = Math.ceil(a[3]);
    return out;
  }
  function floor2(out, a) {
    out[0] = Math.floor(a[0]);
    out[1] = Math.floor(a[1]);
    out[2] = Math.floor(a[2]);
    out[3] = Math.floor(a[3]);
    return out;
  }
  function min2(out, a, b) {
    out[0] = Math.min(a[0], b[0]);
    out[1] = Math.min(a[1], b[1]);
    out[2] = Math.min(a[2], b[2]);
    out[3] = Math.min(a[3], b[3]);
    return out;
  }
  function max2(out, a, b) {
    out[0] = Math.max(a[0], b[0]);
    out[1] = Math.max(a[1], b[1]);
    out[2] = Math.max(a[2], b[2]);
    out[3] = Math.max(a[3], b[3]);
    return out;
  }
  function round2(out, a) {
    out[0] = Math.round(a[0]);
    out[1] = Math.round(a[1]);
    out[2] = Math.round(a[2]);
    out[3] = Math.round(a[3]);
    return out;
  }
  function scale6(out, a, b) {
    out[0] = a[0] * b;
    out[1] = a[1] * b;
    out[2] = a[2] * b;
    out[3] = a[3] * b;
    return out;
  }
  function scaleAndAdd2(out, a, b, scale102) {
    out[0] = a[0] + b[0] * scale102;
    out[1] = a[1] + b[1] * scale102;
    out[2] = a[2] + b[2] * scale102;
    out[3] = a[3] + b[3] * scale102;
    return out;
  }
  function distance2(a, b) {
    var x = b[0] - a[0];
    var y = b[1] - a[1];
    var z = b[2] - a[2];
    var w = b[3] - a[3];
    return Math.hypot(x, y, z, w);
  }
  function squaredDistance2(a, b) {
    var x = b[0] - a[0];
    var y = b[1] - a[1];
    var z = b[2] - a[2];
    var w = b[3] - a[3];
    return x * x + y * y + z * z + w * w;
  }
  function length2(a) {
    var x = a[0];
    var y = a[1];
    var z = a[2];
    var w = a[3];
    return Math.hypot(x, y, z, w);
  }
  function squaredLength2(a) {
    var x = a[0];
    var y = a[1];
    var z = a[2];
    var w = a[3];
    return x * x + y * y + z * z + w * w;
  }
  function negate2(out, a) {
    out[0] = -a[0];
    out[1] = -a[1];
    out[2] = -a[2];
    out[3] = -a[3];
    return out;
  }
  function inverse2(out, a) {
    out[0] = 1 / a[0];
    out[1] = 1 / a[1];
    out[2] = 1 / a[2];
    out[3] = 1 / a[3];
    return out;
  }
  function normalize2(out, a) {
    var x = a[0];
    var y = a[1];
    var z = a[2];
    var w = a[3];
    var len62 = x * x + y * y + z * z + w * w;
    if (len62 > 0) {
      len62 = 1 / Math.sqrt(len62);
    }
    out[0] = x * len62;
    out[1] = y * len62;
    out[2] = z * len62;
    out[3] = w * len62;
    return out;
  }
  function dot2(a, b) {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
  }
  function cross2(out, u, v, w) {
    var A = v[0] * w[1] - v[1] * w[0], B = v[0] * w[2] - v[2] * w[0], C = v[0] * w[3] - v[3] * w[0], D = v[1] * w[2] - v[2] * w[1], E = v[1] * w[3] - v[3] * w[1], F = v[2] * w[3] - v[3] * w[2];
    var G = u[0];
    var H = u[1];
    var I = u[2];
    var J = u[3];
    out[0] = H * F - I * E + J * D;
    out[1] = -(G * F) + I * C - J * B;
    out[2] = G * E - H * C + J * A;
    out[3] = -(G * D) + H * B - I * A;
    return out;
  }
  function lerp2(out, a, b, t) {
    var ax = a[0];
    var ay = a[1];
    var az = a[2];
    var aw = a[3];
    out[0] = ax + t * (b[0] - ax);
    out[1] = ay + t * (b[1] - ay);
    out[2] = az + t * (b[2] - az);
    out[3] = aw + t * (b[3] - aw);
    return out;
  }
  function random2(out, scale102) {
    scale102 = scale102 || 1;
    var v1, v2, v3, v4;
    var s1, s2;
    do {
      v1 = RANDOM() * 2 - 1;
      v2 = RANDOM() * 2 - 1;
      s1 = v1 * v1 + v2 * v2;
    } while (s1 >= 1);
    do {
      v3 = RANDOM() * 2 - 1;
      v4 = RANDOM() * 2 - 1;
      s2 = v3 * v3 + v4 * v4;
    } while (s2 >= 1);
    var d = Math.sqrt((1 - s1) / s2);
    out[0] = scale102 * v1;
    out[1] = scale102 * v2;
    out[2] = scale102 * v3 * d;
    out[3] = scale102 * v4 * d;
    return out;
  }
  function transformMat42(out, a, m) {
    var x = a[0], y = a[1], z = a[2], w = a[3];
    out[0] = m[0] * x + m[4] * y + m[8] * z + m[12] * w;
    out[1] = m[1] * x + m[5] * y + m[9] * z + m[13] * w;
    out[2] = m[2] * x + m[6] * y + m[10] * z + m[14] * w;
    out[3] = m[3] * x + m[7] * y + m[11] * z + m[15] * w;
    return out;
  }
  function transformQuat2(out, a, q) {
    var x = a[0], y = a[1], z = a[2];
    var qx = q[0], qy = q[1], qz = q[2], qw = q[3];
    var ix = qw * x + qy * z - qz * y;
    var iy = qw * y + qz * x - qx * z;
    var iz = qw * z + qx * y - qy * x;
    var iw = -qx * x - qy * y - qz * z;
    out[0] = ix * qw + iw * -qx + iy * -qz - iz * -qy;
    out[1] = iy * qw + iw * -qy + iz * -qx - ix * -qz;
    out[2] = iz * qw + iw * -qz + ix * -qy - iy * -qx;
    out[3] = a[3];
    return out;
  }
  function zero2(out) {
    out[0] = 0;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    return out;
  }
  function str6(a) {
    return "vec4(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ")";
  }
  function exactEquals6(a, b) {
    return a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3];
  }
  function equals7(a, b) {
    var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
    var b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3];
    return Math.abs(a0 - b0) <= EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b2) <= EPSILON * Math.max(1, Math.abs(a2), Math.abs(b2)) && Math.abs(a3 - b3) <= EPSILON * Math.max(1, Math.abs(a3), Math.abs(b3));
  }
  var sub6 = subtract6;
  var mul6 = multiply6;
  var div2 = divide2;
  var dist2 = distance2;
  var sqrDist2 = squaredDistance2;
  var len2 = length2;
  var sqrLen2 = squaredLength2;
  var forEach2 = (function() {
    var vec = create6();
    return function(a, stride, offset, count, fn, arg) {
      var i, l;
      if (!stride) {
        stride = 4;
      }
      if (!offset) {
        offset = 0;
      }
      if (count) {
        l = Math.min(count * stride + offset, a.length);
      } else {
        l = a.length;
      }
      for (i = offset; i < l; i += stride) {
        vec[0] = a[i];
        vec[1] = a[i + 1];
        vec[2] = a[i + 2];
        vec[3] = a[i + 3];
        fn(vec, vec, arg);
        a[i] = vec[0];
        a[i + 1] = vec[1];
        a[i + 2] = vec[2];
        a[i + 3] = vec[3];
      }
      return a;
    };
  })();
  function create7() {
    var out = new ARRAY_TYPE(4);
    if (ARRAY_TYPE != Float32Array) {
      out[0] = 0;
      out[1] = 0;
      out[2] = 0;
    }
    out[3] = 1;
    return out;
  }
  function identity5(out) {
    out[0] = 0;
    out[1] = 0;
    out[2] = 0;
    out[3] = 1;
    return out;
  }
  function setAxisAngle(out, axis, rad) {
    rad = rad * 0.5;
    var s = Math.sin(rad);
    out[0] = s * axis[0];
    out[1] = s * axis[1];
    out[2] = s * axis[2];
    out[3] = Math.cos(rad);
    return out;
  }
  function getAxisAngle(out_axis, q) {
    var rad = Math.acos(q[3]) * 2;
    var s = Math.sin(rad / 2);
    if (s > EPSILON) {
      out_axis[0] = q[0] / s;
      out_axis[1] = q[1] / s;
      out_axis[2] = q[2] / s;
    } else {
      out_axis[0] = 1;
      out_axis[1] = 0;
      out_axis[2] = 0;
    }
    return rad;
  }
  function getAngle(a, b) {
    var dotproduct = dot3(a, b);
    return Math.acos(2 * dotproduct * dotproduct - 1);
  }
  function multiply7(out, a, b) {
    var ax = a[0], ay = a[1], az = a[2], aw = a[3];
    var bx = b[0], by = b[1], bz = b[2], bw = b[3];
    out[0] = ax * bw + aw * bx + ay * bz - az * by;
    out[1] = ay * bw + aw * by + az * bx - ax * bz;
    out[2] = az * bw + aw * bz + ax * by - ay * bx;
    out[3] = aw * bw - ax * bx - ay * by - az * bz;
    return out;
  }
  function rotateX3(out, a, rad) {
    rad *= 0.5;
    var ax = a[0], ay = a[1], az = a[2], aw = a[3];
    var bx = Math.sin(rad), bw = Math.cos(rad);
    out[0] = ax * bw + aw * bx;
    out[1] = ay * bw + az * bx;
    out[2] = az * bw - ay * bx;
    out[3] = aw * bw - ax * bx;
    return out;
  }
  function rotateY3(out, a, rad) {
    rad *= 0.5;
    var ax = a[0], ay = a[1], az = a[2], aw = a[3];
    var by = Math.sin(rad), bw = Math.cos(rad);
    out[0] = ax * bw - az * by;
    out[1] = ay * bw + aw * by;
    out[2] = az * bw + ax * by;
    out[3] = aw * bw - ay * by;
    return out;
  }
  function rotateZ3(out, a, rad) {
    rad *= 0.5;
    var ax = a[0], ay = a[1], az = a[2], aw = a[3];
    var bz = Math.sin(rad), bw = Math.cos(rad);
    out[0] = ax * bw + ay * bz;
    out[1] = ay * bw - ax * bz;
    out[2] = az * bw + aw * bz;
    out[3] = aw * bw - az * bz;
    return out;
  }
  function calculateW(out, a) {
    var x = a[0], y = a[1], z = a[2];
    out[0] = x;
    out[1] = y;
    out[2] = z;
    out[3] = Math.sqrt(Math.abs(1 - x * x - y * y - z * z));
    return out;
  }
  function exp(out, a) {
    var x = a[0], y = a[1], z = a[2], w = a[3];
    var r = Math.sqrt(x * x + y * y + z * z);
    var et = Math.exp(w);
    var s = r > 0 ? et * Math.sin(r) / r : 0;
    out[0] = x * s;
    out[1] = y * s;
    out[2] = z * s;
    out[3] = et * Math.cos(r);
    return out;
  }
  function ln(out, a) {
    var x = a[0], y = a[1], z = a[2], w = a[3];
    var r = Math.sqrt(x * x + y * y + z * z);
    var t = r > 0 ? Math.atan2(r, w) / r : 0;
    out[0] = x * t;
    out[1] = y * t;
    out[2] = z * t;
    out[3] = 0.5 * Math.log(x * x + y * y + z * z + w * w);
    return out;
  }
  function pow(out, a, b) {
    ln(out, a);
    scale7(out, out, b);
    exp(out, out);
    return out;
  }
  function slerp(out, a, b, t) {
    var ax = a[0], ay = a[1], az = a[2], aw = a[3];
    var bx = b[0], by = b[1], bz = b[2], bw = b[3];
    var omega, cosom, sinom, scale0, scale1;
    cosom = ax * bx + ay * by + az * bz + aw * bw;
    if (cosom < 0) {
      cosom = -cosom;
      bx = -bx;
      by = -by;
      bz = -bz;
      bw = -bw;
    }
    if (1 - cosom > EPSILON) {
      omega = Math.acos(cosom);
      sinom = Math.sin(omega);
      scale0 = Math.sin((1 - t) * omega) / sinom;
      scale1 = Math.sin(t * omega) / sinom;
    } else {
      scale0 = 1 - t;
      scale1 = t;
    }
    out[0] = scale0 * ax + scale1 * bx;
    out[1] = scale0 * ay + scale1 * by;
    out[2] = scale0 * az + scale1 * bz;
    out[3] = scale0 * aw + scale1 * bw;
    return out;
  }
  function random3(out) {
    var u1 = RANDOM();
    var u2 = RANDOM();
    var u3 = RANDOM();
    var sqrt1MinusU1 = Math.sqrt(1 - u1);
    var sqrtU1 = Math.sqrt(u1);
    out[0] = sqrt1MinusU1 * Math.sin(2 * Math.PI * u2);
    out[1] = sqrt1MinusU1 * Math.cos(2 * Math.PI * u2);
    out[2] = sqrtU1 * Math.sin(2 * Math.PI * u3);
    out[3] = sqrtU1 * Math.cos(2 * Math.PI * u3);
    return out;
  }
  function invert5(out, a) {
    var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
    var dot62 = a0 * a0 + a1 * a1 + a2 * a2 + a3 * a3;
    var invDot = dot62 ? 1 / dot62 : 0;
    out[0] = -a0 * invDot;
    out[1] = -a1 * invDot;
    out[2] = -a2 * invDot;
    out[3] = a3 * invDot;
    return out;
  }
  function conjugate(out, a) {
    out[0] = -a[0];
    out[1] = -a[1];
    out[2] = -a[2];
    out[3] = a[3];
    return out;
  }
  function fromMat3(out, m) {
    var fTrace = m[0] + m[4] + m[8];
    var fRoot;
    if (fTrace > 0) {
      fRoot = Math.sqrt(fTrace + 1);
      out[3] = 0.5 * fRoot;
      fRoot = 0.5 / fRoot;
      out[0] = (m[5] - m[7]) * fRoot;
      out[1] = (m[6] - m[2]) * fRoot;
      out[2] = (m[1] - m[3]) * fRoot;
    } else {
      var i = 0;
      if (m[4] > m[0]) i = 1;
      if (m[8] > m[i * 3 + i]) i = 2;
      var j = (i + 1) % 3;
      var k = (i + 2) % 3;
      fRoot = Math.sqrt(m[i * 3 + i] - m[j * 3 + j] - m[k * 3 + k] + 1);
      out[i] = 0.5 * fRoot;
      fRoot = 0.5 / fRoot;
      out[3] = (m[j * 3 + k] - m[k * 3 + j]) * fRoot;
      out[j] = (m[j * 3 + i] + m[i * 3 + j]) * fRoot;
      out[k] = (m[k * 3 + i] + m[i * 3 + k]) * fRoot;
    }
    return out;
  }
  function fromEuler(out, x, y, z) {
    var halfToRad = 0.5 * Math.PI / 180;
    x *= halfToRad;
    y *= halfToRad;
    z *= halfToRad;
    var sx = Math.sin(x);
    var cx = Math.cos(x);
    var sy = Math.sin(y);
    var cy = Math.cos(y);
    var sz = Math.sin(z);
    var cz = Math.cos(z);
    out[0] = sx * cy * cz - cx * sy * sz;
    out[1] = cx * sy * cz + sx * cy * sz;
    out[2] = cx * cy * sz - sx * sy * cz;
    out[3] = cx * cy * cz + sx * sy * sz;
    return out;
  }
  function str7(a) {
    return "quat(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ")";
  }
  var clone7 = clone6;
  var fromValues7 = fromValues6;
  var copy7 = copy6;
  var set7 = set6;
  var add7 = add6;
  var mul7 = multiply7;
  var scale7 = scale6;
  var dot3 = dot2;
  var lerp3 = lerp2;
  var length3 = length2;
  var len3 = length3;
  var squaredLength3 = squaredLength2;
  var sqrLen3 = squaredLength3;
  var normalize3 = normalize2;
  var exactEquals7 = exactEquals6;
  var equals8 = equals7;
  var rotationTo = (function() {
    var tmpvec3 = create5();
    var xUnitVec3 = fromValues5(1, 0, 0);
    var yUnitVec3 = fromValues5(0, 1, 0);
    return function(out, a, b) {
      var dot62 = dot(a, b);
      if (dot62 < -0.999999) {
        cross(tmpvec3, xUnitVec3, a);
        if (len(tmpvec3) < 1e-6) cross(tmpvec3, yUnitVec3, a);
        normalize(tmpvec3, tmpvec3);
        setAxisAngle(out, tmpvec3, Math.PI);
        return out;
      } else if (dot62 > 0.999999) {
        out[0] = 0;
        out[1] = 0;
        out[2] = 0;
        out[3] = 1;
        return out;
      } else {
        cross(tmpvec3, a, b);
        out[0] = tmpvec3[0];
        out[1] = tmpvec3[1];
        out[2] = tmpvec3[2];
        out[3] = 1 + dot62;
        return normalize3(out, out);
      }
    };
  })();
  var sqlerp = (function() {
    var temp1 = create7();
    var temp2 = create7();
    return function(out, a, b, c2, d, t) {
      slerp(temp1, a, d, t);
      slerp(temp2, b, c2, t);
      slerp(out, temp1, temp2, 2 * t * (1 - t));
      return out;
    };
  })();
  var setAxes = (function() {
    var matr = create3();
    return function(out, view, right, up) {
      matr[0] = right[0];
      matr[3] = right[1];
      matr[6] = right[2];
      matr[1] = up[0];
      matr[4] = up[1];
      matr[7] = up[2];
      matr[2] = -view[0];
      matr[5] = -view[1];
      matr[8] = -view[2];
      return normalize3(out, fromMat3(out, matr));
    };
  })();
  var quat2_exports = {};
  __export2(quat2_exports, {
    add: () => add8,
    clone: () => clone8,
    conjugate: () => conjugate2,
    copy: () => copy8,
    create: () => create8,
    dot: () => dot4,
    equals: () => equals9,
    exactEquals: () => exactEquals8,
    fromMat4: () => fromMat42,
    fromRotation: () => fromRotation5,
    fromRotationTranslation: () => fromRotationTranslation2,
    fromRotationTranslationValues: () => fromRotationTranslationValues,
    fromTranslation: () => fromTranslation4,
    fromValues: () => fromValues8,
    getDual: () => getDual,
    getReal: () => getReal,
    getTranslation: () => getTranslation2,
    identity: () => identity6,
    invert: () => invert6,
    len: () => len4,
    length: () => length4,
    lerp: () => lerp4,
    mul: () => mul8,
    multiply: () => multiply8,
    normalize: () => normalize4,
    rotateAroundAxis: () => rotateAroundAxis,
    rotateByQuatAppend: () => rotateByQuatAppend,
    rotateByQuatPrepend: () => rotateByQuatPrepend,
    rotateX: () => rotateX4,
    rotateY: () => rotateY4,
    rotateZ: () => rotateZ4,
    scale: () => scale8,
    set: () => set8,
    setDual: () => setDual,
    setReal: () => setReal,
    sqrLen: () => sqrLen4,
    squaredLength: () => squaredLength4,
    str: () => str8,
    translate: () => translate4
  });
  function create8() {
    var dq = new ARRAY_TYPE(8);
    if (ARRAY_TYPE != Float32Array) {
      dq[0] = 0;
      dq[1] = 0;
      dq[2] = 0;
      dq[4] = 0;
      dq[5] = 0;
      dq[6] = 0;
      dq[7] = 0;
    }
    dq[3] = 1;
    return dq;
  }
  function clone8(a) {
    var dq = new ARRAY_TYPE(8);
    dq[0] = a[0];
    dq[1] = a[1];
    dq[2] = a[2];
    dq[3] = a[3];
    dq[4] = a[4];
    dq[5] = a[5];
    dq[6] = a[6];
    dq[7] = a[7];
    return dq;
  }
  function fromValues8(x1, y1, z1, w1, x2, y2, z2, w2) {
    var dq = new ARRAY_TYPE(8);
    dq[0] = x1;
    dq[1] = y1;
    dq[2] = z1;
    dq[3] = w1;
    dq[4] = x2;
    dq[5] = y2;
    dq[6] = z2;
    dq[7] = w2;
    return dq;
  }
  function fromRotationTranslationValues(x1, y1, z1, w1, x2, y2, z2) {
    var dq = new ARRAY_TYPE(8);
    dq[0] = x1;
    dq[1] = y1;
    dq[2] = z1;
    dq[3] = w1;
    var ax = x2 * 0.5, ay = y2 * 0.5, az = z2 * 0.5;
    dq[4] = ax * w1 + ay * z1 - az * y1;
    dq[5] = ay * w1 + az * x1 - ax * z1;
    dq[6] = az * w1 + ax * y1 - ay * x1;
    dq[7] = -ax * x1 - ay * y1 - az * z1;
    return dq;
  }
  function fromRotationTranslation2(out, q, t) {
    var ax = t[0] * 0.5, ay = t[1] * 0.5, az = t[2] * 0.5, bx = q[0], by = q[1], bz = q[2], bw = q[3];
    out[0] = bx;
    out[1] = by;
    out[2] = bz;
    out[3] = bw;
    out[4] = ax * bw + ay * bz - az * by;
    out[5] = ay * bw + az * bx - ax * bz;
    out[6] = az * bw + ax * by - ay * bx;
    out[7] = -ax * bx - ay * by - az * bz;
    return out;
  }
  function fromTranslation4(out, t) {
    out[0] = 0;
    out[1] = 0;
    out[2] = 0;
    out[3] = 1;
    out[4] = t[0] * 0.5;
    out[5] = t[1] * 0.5;
    out[6] = t[2] * 0.5;
    out[7] = 0;
    return out;
  }
  function fromRotation5(out, q) {
    out[0] = q[0];
    out[1] = q[1];
    out[2] = q[2];
    out[3] = q[3];
    out[4] = 0;
    out[5] = 0;
    out[6] = 0;
    out[7] = 0;
    return out;
  }
  function fromMat42(out, a) {
    var outer = create7();
    getRotation(outer, a);
    var t = new ARRAY_TYPE(3);
    getTranslation(t, a);
    fromRotationTranslation2(out, outer, t);
    return out;
  }
  function copy8(out, a) {
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    out[3] = a[3];
    out[4] = a[4];
    out[5] = a[5];
    out[6] = a[6];
    out[7] = a[7];
    return out;
  }
  function identity6(out) {
    out[0] = 0;
    out[1] = 0;
    out[2] = 0;
    out[3] = 1;
    out[4] = 0;
    out[5] = 0;
    out[6] = 0;
    out[7] = 0;
    return out;
  }
  function set8(out, x1, y1, z1, w1, x2, y2, z2, w2) {
    out[0] = x1;
    out[1] = y1;
    out[2] = z1;
    out[3] = w1;
    out[4] = x2;
    out[5] = y2;
    out[6] = z2;
    out[7] = w2;
    return out;
  }
  var getReal = copy7;
  function getDual(out, a) {
    out[0] = a[4];
    out[1] = a[5];
    out[2] = a[6];
    out[3] = a[7];
    return out;
  }
  var setReal = copy7;
  function setDual(out, q) {
    out[4] = q[0];
    out[5] = q[1];
    out[6] = q[2];
    out[7] = q[3];
    return out;
  }
  function getTranslation2(out, a) {
    var ax = a[4], ay = a[5], az = a[6], aw = a[7], bx = -a[0], by = -a[1], bz = -a[2], bw = a[3];
    out[0] = (ax * bw + aw * bx + ay * bz - az * by) * 2;
    out[1] = (ay * bw + aw * by + az * bx - ax * bz) * 2;
    out[2] = (az * bw + aw * bz + ax * by - ay * bx) * 2;
    return out;
  }
  function translate4(out, a, v) {
    var ax1 = a[0], ay1 = a[1], az1 = a[2], aw1 = a[3], bx1 = v[0] * 0.5, by1 = v[1] * 0.5, bz1 = v[2] * 0.5, ax2 = a[4], ay2 = a[5], az2 = a[6], aw2 = a[7];
    out[0] = ax1;
    out[1] = ay1;
    out[2] = az1;
    out[3] = aw1;
    out[4] = aw1 * bx1 + ay1 * bz1 - az1 * by1 + ax2;
    out[5] = aw1 * by1 + az1 * bx1 - ax1 * bz1 + ay2;
    out[6] = aw1 * bz1 + ax1 * by1 - ay1 * bx1 + az2;
    out[7] = -ax1 * bx1 - ay1 * by1 - az1 * bz1 + aw2;
    return out;
  }
  function rotateX4(out, a, rad) {
    var bx = -a[0], by = -a[1], bz = -a[2], bw = a[3], ax = a[4], ay = a[5], az = a[6], aw = a[7], ax1 = ax * bw + aw * bx + ay * bz - az * by, ay1 = ay * bw + aw * by + az * bx - ax * bz, az1 = az * bw + aw * bz + ax * by - ay * bx, aw1 = aw * bw - ax * bx - ay * by - az * bz;
    rotateX3(out, a, rad);
    bx = out[0];
    by = out[1];
    bz = out[2];
    bw = out[3];
    out[4] = ax1 * bw + aw1 * bx + ay1 * bz - az1 * by;
    out[5] = ay1 * bw + aw1 * by + az1 * bx - ax1 * bz;
    out[6] = az1 * bw + aw1 * bz + ax1 * by - ay1 * bx;
    out[7] = aw1 * bw - ax1 * bx - ay1 * by - az1 * bz;
    return out;
  }
  function rotateY4(out, a, rad) {
    var bx = -a[0], by = -a[1], bz = -a[2], bw = a[3], ax = a[4], ay = a[5], az = a[6], aw = a[7], ax1 = ax * bw + aw * bx + ay * bz - az * by, ay1 = ay * bw + aw * by + az * bx - ax * bz, az1 = az * bw + aw * bz + ax * by - ay * bx, aw1 = aw * bw - ax * bx - ay * by - az * bz;
    rotateY3(out, a, rad);
    bx = out[0];
    by = out[1];
    bz = out[2];
    bw = out[3];
    out[4] = ax1 * bw + aw1 * bx + ay1 * bz - az1 * by;
    out[5] = ay1 * bw + aw1 * by + az1 * bx - ax1 * bz;
    out[6] = az1 * bw + aw1 * bz + ax1 * by - ay1 * bx;
    out[7] = aw1 * bw - ax1 * bx - ay1 * by - az1 * bz;
    return out;
  }
  function rotateZ4(out, a, rad) {
    var bx = -a[0], by = -a[1], bz = -a[2], bw = a[3], ax = a[4], ay = a[5], az = a[6], aw = a[7], ax1 = ax * bw + aw * bx + ay * bz - az * by, ay1 = ay * bw + aw * by + az * bx - ax * bz, az1 = az * bw + aw * bz + ax * by - ay * bx, aw1 = aw * bw - ax * bx - ay * by - az * bz;
    rotateZ3(out, a, rad);
    bx = out[0];
    by = out[1];
    bz = out[2];
    bw = out[3];
    out[4] = ax1 * bw + aw1 * bx + ay1 * bz - az1 * by;
    out[5] = ay1 * bw + aw1 * by + az1 * bx - ax1 * bz;
    out[6] = az1 * bw + aw1 * bz + ax1 * by - ay1 * bx;
    out[7] = aw1 * bw - ax1 * bx - ay1 * by - az1 * bz;
    return out;
  }
  function rotateByQuatAppend(out, a, q) {
    var qx = q[0], qy = q[1], qz = q[2], qw = q[3], ax = a[0], ay = a[1], az = a[2], aw = a[3];
    out[0] = ax * qw + aw * qx + ay * qz - az * qy;
    out[1] = ay * qw + aw * qy + az * qx - ax * qz;
    out[2] = az * qw + aw * qz + ax * qy - ay * qx;
    out[3] = aw * qw - ax * qx - ay * qy - az * qz;
    ax = a[4];
    ay = a[5];
    az = a[6];
    aw = a[7];
    out[4] = ax * qw + aw * qx + ay * qz - az * qy;
    out[5] = ay * qw + aw * qy + az * qx - ax * qz;
    out[6] = az * qw + aw * qz + ax * qy - ay * qx;
    out[7] = aw * qw - ax * qx - ay * qy - az * qz;
    return out;
  }
  function rotateByQuatPrepend(out, q, a) {
    var qx = q[0], qy = q[1], qz = q[2], qw = q[3], bx = a[0], by = a[1], bz = a[2], bw = a[3];
    out[0] = qx * bw + qw * bx + qy * bz - qz * by;
    out[1] = qy * bw + qw * by + qz * bx - qx * bz;
    out[2] = qz * bw + qw * bz + qx * by - qy * bx;
    out[3] = qw * bw - qx * bx - qy * by - qz * bz;
    bx = a[4];
    by = a[5];
    bz = a[6];
    bw = a[7];
    out[4] = qx * bw + qw * bx + qy * bz - qz * by;
    out[5] = qy * bw + qw * by + qz * bx - qx * bz;
    out[6] = qz * bw + qw * bz + qx * by - qy * bx;
    out[7] = qw * bw - qx * bx - qy * by - qz * bz;
    return out;
  }
  function rotateAroundAxis(out, a, axis, rad) {
    if (Math.abs(rad) < EPSILON) {
      return copy8(out, a);
    }
    var axisLength = Math.hypot(axis[0], axis[1], axis[2]);
    rad = rad * 0.5;
    var s = Math.sin(rad);
    var bx = s * axis[0] / axisLength;
    var by = s * axis[1] / axisLength;
    var bz = s * axis[2] / axisLength;
    var bw = Math.cos(rad);
    var ax1 = a[0], ay1 = a[1], az1 = a[2], aw1 = a[3];
    out[0] = ax1 * bw + aw1 * bx + ay1 * bz - az1 * by;
    out[1] = ay1 * bw + aw1 * by + az1 * bx - ax1 * bz;
    out[2] = az1 * bw + aw1 * bz + ax1 * by - ay1 * bx;
    out[3] = aw1 * bw - ax1 * bx - ay1 * by - az1 * bz;
    var ax = a[4], ay = a[5], az = a[6], aw = a[7];
    out[4] = ax * bw + aw * bx + ay * bz - az * by;
    out[5] = ay * bw + aw * by + az * bx - ax * bz;
    out[6] = az * bw + aw * bz + ax * by - ay * bx;
    out[7] = aw * bw - ax * bx - ay * by - az * bz;
    return out;
  }
  function add8(out, a, b) {
    out[0] = a[0] + b[0];
    out[1] = a[1] + b[1];
    out[2] = a[2] + b[2];
    out[3] = a[3] + b[3];
    out[4] = a[4] + b[4];
    out[5] = a[5] + b[5];
    out[6] = a[6] + b[6];
    out[7] = a[7] + b[7];
    return out;
  }
  function multiply8(out, a, b) {
    var ax0 = a[0], ay0 = a[1], az0 = a[2], aw0 = a[3], bx1 = b[4], by1 = b[5], bz1 = b[6], bw1 = b[7], ax1 = a[4], ay1 = a[5], az1 = a[6], aw1 = a[7], bx0 = b[0], by0 = b[1], bz0 = b[2], bw0 = b[3];
    out[0] = ax0 * bw0 + aw0 * bx0 + ay0 * bz0 - az0 * by0;
    out[1] = ay0 * bw0 + aw0 * by0 + az0 * bx0 - ax0 * bz0;
    out[2] = az0 * bw0 + aw0 * bz0 + ax0 * by0 - ay0 * bx0;
    out[3] = aw0 * bw0 - ax0 * bx0 - ay0 * by0 - az0 * bz0;
    out[4] = ax0 * bw1 + aw0 * bx1 + ay0 * bz1 - az0 * by1 + ax1 * bw0 + aw1 * bx0 + ay1 * bz0 - az1 * by0;
    out[5] = ay0 * bw1 + aw0 * by1 + az0 * bx1 - ax0 * bz1 + ay1 * bw0 + aw1 * by0 + az1 * bx0 - ax1 * bz0;
    out[6] = az0 * bw1 + aw0 * bz1 + ax0 * by1 - ay0 * bx1 + az1 * bw0 + aw1 * bz0 + ax1 * by0 - ay1 * bx0;
    out[7] = aw0 * bw1 - ax0 * bx1 - ay0 * by1 - az0 * bz1 + aw1 * bw0 - ax1 * bx0 - ay1 * by0 - az1 * bz0;
    return out;
  }
  var mul8 = multiply8;
  function scale8(out, a, b) {
    out[0] = a[0] * b;
    out[1] = a[1] * b;
    out[2] = a[2] * b;
    out[3] = a[3] * b;
    out[4] = a[4] * b;
    out[5] = a[5] * b;
    out[6] = a[6] * b;
    out[7] = a[7] * b;
    return out;
  }
  var dot4 = dot3;
  function lerp4(out, a, b, t) {
    var mt = 1 - t;
    if (dot4(a, b) < 0) t = -t;
    out[0] = a[0] * mt + b[0] * t;
    out[1] = a[1] * mt + b[1] * t;
    out[2] = a[2] * mt + b[2] * t;
    out[3] = a[3] * mt + b[3] * t;
    out[4] = a[4] * mt + b[4] * t;
    out[5] = a[5] * mt + b[5] * t;
    out[6] = a[6] * mt + b[6] * t;
    out[7] = a[7] * mt + b[7] * t;
    return out;
  }
  function invert6(out, a) {
    var sqlen = squaredLength4(a);
    out[0] = -a[0] / sqlen;
    out[1] = -a[1] / sqlen;
    out[2] = -a[2] / sqlen;
    out[3] = a[3] / sqlen;
    out[4] = -a[4] / sqlen;
    out[5] = -a[5] / sqlen;
    out[6] = -a[6] / sqlen;
    out[7] = a[7] / sqlen;
    return out;
  }
  function conjugate2(out, a) {
    out[0] = -a[0];
    out[1] = -a[1];
    out[2] = -a[2];
    out[3] = a[3];
    out[4] = -a[4];
    out[5] = -a[5];
    out[6] = -a[6];
    out[7] = a[7];
    return out;
  }
  var length4 = length3;
  var len4 = length4;
  var squaredLength4 = squaredLength3;
  var sqrLen4 = squaredLength4;
  function normalize4(out, a) {
    var magnitude = squaredLength4(a);
    if (magnitude > 0) {
      magnitude = Math.sqrt(magnitude);
      var a0 = a[0] / magnitude;
      var a1 = a[1] / magnitude;
      var a2 = a[2] / magnitude;
      var a3 = a[3] / magnitude;
      var b0 = a[4];
      var b1 = a[5];
      var b2 = a[6];
      var b3 = a[7];
      var a_dot_b = a0 * b0 + a1 * b1 + a2 * b2 + a3 * b3;
      out[0] = a0;
      out[1] = a1;
      out[2] = a2;
      out[3] = a3;
      out[4] = (b0 - a0 * a_dot_b) / magnitude;
      out[5] = (b1 - a1 * a_dot_b) / magnitude;
      out[6] = (b2 - a2 * a_dot_b) / magnitude;
      out[7] = (b3 - a3 * a_dot_b) / magnitude;
    }
    return out;
  }
  function str8(a) {
    return "quat2(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ", " + a[4] + ", " + a[5] + ", " + a[6] + ", " + a[7] + ")";
  }
  function exactEquals8(a, b) {
    return a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3] && a[4] === b[4] && a[5] === b[5] && a[6] === b[6] && a[7] === b[7];
  }
  function equals9(a, b) {
    var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3], a4 = a[4], a5 = a[5], a6 = a[6], a7 = a[7];
    var b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3], b4 = b[4], b5 = b[5], b6 = b[6], b7 = b[7];
    return Math.abs(a0 - b0) <= EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b2) <= EPSILON * Math.max(1, Math.abs(a2), Math.abs(b2)) && Math.abs(a3 - b3) <= EPSILON * Math.max(1, Math.abs(a3), Math.abs(b3)) && Math.abs(a4 - b4) <= EPSILON * Math.max(1, Math.abs(a4), Math.abs(b4)) && Math.abs(a5 - b5) <= EPSILON * Math.max(1, Math.abs(a5), Math.abs(b5)) && Math.abs(a6 - b6) <= EPSILON * Math.max(1, Math.abs(a6), Math.abs(b6)) && Math.abs(a7 - b7) <= EPSILON * Math.max(1, Math.abs(a7), Math.abs(b7));
  }
  var vec2_exports = {};
  __export2(vec2_exports, {
    add: () => add9,
    angle: () => angle2,
    ceil: () => ceil3,
    clone: () => clone9,
    copy: () => copy9,
    create: () => create9,
    cross: () => cross3,
    dist: () => dist3,
    distance: () => distance3,
    div: () => div3,
    divide: () => divide3,
    dot: () => dot5,
    equals: () => equals10,
    exactEquals: () => exactEquals9,
    floor: () => floor3,
    forEach: () => forEach3,
    fromValues: () => fromValues9,
    inverse: () => inverse3,
    len: () => len5,
    length: () => length5,
    lerp: () => lerp5,
    max: () => max3,
    min: () => min3,
    mul: () => mul9,
    multiply: () => multiply9,
    negate: () => negate3,
    normalize: () => normalize5,
    random: () => random4,
    rotate: () => rotate5,
    round: () => round3,
    scale: () => scale9,
    scaleAndAdd: () => scaleAndAdd3,
    set: () => set9,
    sqrDist: () => sqrDist3,
    sqrLen: () => sqrLen5,
    squaredDistance: () => squaredDistance3,
    squaredLength: () => squaredLength5,
    str: () => str9,
    sub: () => sub7,
    subtract: () => subtract7,
    transformMat2: () => transformMat2,
    transformMat2d: () => transformMat2d,
    transformMat3: () => transformMat32,
    transformMat4: () => transformMat43,
    zero: () => zero3
  });
  function create9() {
    var out = new ARRAY_TYPE(2);
    if (ARRAY_TYPE != Float32Array) {
      out[0] = 0;
      out[1] = 0;
    }
    return out;
  }
  function clone9(a) {
    var out = new ARRAY_TYPE(2);
    out[0] = a[0];
    out[1] = a[1];
    return out;
  }
  function fromValues9(x, y) {
    var out = new ARRAY_TYPE(2);
    out[0] = x;
    out[1] = y;
    return out;
  }
  function copy9(out, a) {
    out[0] = a[0];
    out[1] = a[1];
    return out;
  }
  function set9(out, x, y) {
    out[0] = x;
    out[1] = y;
    return out;
  }
  function add9(out, a, b) {
    out[0] = a[0] + b[0];
    out[1] = a[1] + b[1];
    return out;
  }
  function subtract7(out, a, b) {
    out[0] = a[0] - b[0];
    out[1] = a[1] - b[1];
    return out;
  }
  function multiply9(out, a, b) {
    out[0] = a[0] * b[0];
    out[1] = a[1] * b[1];
    return out;
  }
  function divide3(out, a, b) {
    out[0] = a[0] / b[0];
    out[1] = a[1] / b[1];
    return out;
  }
  function ceil3(out, a) {
    out[0] = Math.ceil(a[0]);
    out[1] = Math.ceil(a[1]);
    return out;
  }
  function floor3(out, a) {
    out[0] = Math.floor(a[0]);
    out[1] = Math.floor(a[1]);
    return out;
  }
  function min3(out, a, b) {
    out[0] = Math.min(a[0], b[0]);
    out[1] = Math.min(a[1], b[1]);
    return out;
  }
  function max3(out, a, b) {
    out[0] = Math.max(a[0], b[0]);
    out[1] = Math.max(a[1], b[1]);
    return out;
  }
  function round3(out, a) {
    out[0] = Math.round(a[0]);
    out[1] = Math.round(a[1]);
    return out;
  }
  function scale9(out, a, b) {
    out[0] = a[0] * b;
    out[1] = a[1] * b;
    return out;
  }
  function scaleAndAdd3(out, a, b, scale102) {
    out[0] = a[0] + b[0] * scale102;
    out[1] = a[1] + b[1] * scale102;
    return out;
  }
  function distance3(a, b) {
    var x = b[0] - a[0], y = b[1] - a[1];
    return Math.hypot(x, y);
  }
  function squaredDistance3(a, b) {
    var x = b[0] - a[0], y = b[1] - a[1];
    return x * x + y * y;
  }
  function length5(a) {
    var x = a[0], y = a[1];
    return Math.hypot(x, y);
  }
  function squaredLength5(a) {
    var x = a[0], y = a[1];
    return x * x + y * y;
  }
  function negate3(out, a) {
    out[0] = -a[0];
    out[1] = -a[1];
    return out;
  }
  function inverse3(out, a) {
    out[0] = 1 / a[0];
    out[1] = 1 / a[1];
    return out;
  }
  function normalize5(out, a) {
    var x = a[0], y = a[1];
    var len62 = x * x + y * y;
    if (len62 > 0) {
      len62 = 1 / Math.sqrt(len62);
    }
    out[0] = a[0] * len62;
    out[1] = a[1] * len62;
    return out;
  }
  function dot5(a, b) {
    return a[0] * b[0] + a[1] * b[1];
  }
  function cross3(out, a, b) {
    var z = a[0] * b[1] - a[1] * b[0];
    out[0] = out[1] = 0;
    out[2] = z;
    return out;
  }
  function lerp5(out, a, b, t) {
    var ax = a[0], ay = a[1];
    out[0] = ax + t * (b[0] - ax);
    out[1] = ay + t * (b[1] - ay);
    return out;
  }
  function random4(out, scale102) {
    scale102 = scale102 || 1;
    var r = RANDOM() * 2 * Math.PI;
    out[0] = Math.cos(r) * scale102;
    out[1] = Math.sin(r) * scale102;
    return out;
  }
  function transformMat2(out, a, m) {
    var x = a[0], y = a[1];
    out[0] = m[0] * x + m[2] * y;
    out[1] = m[1] * x + m[3] * y;
    return out;
  }
  function transformMat2d(out, a, m) {
    var x = a[0], y = a[1];
    out[0] = m[0] * x + m[2] * y + m[4];
    out[1] = m[1] * x + m[3] * y + m[5];
    return out;
  }
  function transformMat32(out, a, m) {
    var x = a[0], y = a[1];
    out[0] = m[0] * x + m[3] * y + m[6];
    out[1] = m[1] * x + m[4] * y + m[7];
    return out;
  }
  function transformMat43(out, a, m) {
    var x = a[0];
    var y = a[1];
    out[0] = m[0] * x + m[4] * y + m[12];
    out[1] = m[1] * x + m[5] * y + m[13];
    return out;
  }
  function rotate5(out, a, b, rad) {
    var p0 = a[0] - b[0], p1 = a[1] - b[1], sinC = Math.sin(rad), cosC = Math.cos(rad);
    out[0] = p0 * cosC - p1 * sinC + b[0];
    out[1] = p0 * sinC + p1 * cosC + b[1];
    return out;
  }
  function angle2(a, b) {
    var x1 = a[0], y1 = a[1], x2 = b[0], y2 = b[1], mag = Math.sqrt(x1 * x1 + y1 * y1) * Math.sqrt(x2 * x2 + y2 * y2), cosine = mag && (x1 * x2 + y1 * y2) / mag;
    return Math.acos(Math.min(Math.max(cosine, -1), 1));
  }
  function zero3(out) {
    out[0] = 0;
    out[1] = 0;
    return out;
  }
  function str9(a) {
    return "vec2(" + a[0] + ", " + a[1] + ")";
  }
  function exactEquals9(a, b) {
    return a[0] === b[0] && a[1] === b[1];
  }
  function equals10(a, b) {
    var a0 = a[0], a1 = a[1];
    var b0 = b[0], b1 = b[1];
    return Math.abs(a0 - b0) <= EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1));
  }
  var len5 = length5;
  var sub7 = subtract7;
  var mul9 = multiply9;
  var div3 = divide3;
  var dist3 = distance3;
  var sqrDist3 = squaredDistance3;
  var sqrLen5 = squaredLength5;
  var forEach3 = (function() {
    var vec = create9();
    return function(a, stride, offset, count, fn, arg) {
      var i, l;
      if (!stride) {
        stride = 2;
      }
      if (!offset) {
        offset = 0;
      }
      if (count) {
        l = Math.min(count * stride + offset, a.length);
      } else {
        l = a.length;
      }
      for (i = offset; i < l; i += stride) {
        vec[0] = a[i];
        vec[1] = a[i + 1];
        fn(vec, vec, arg);
        a[i] = vec[0];
        a[i + 1] = vec[1];
      }
      return a;
    };
  })();
  var Framebuffer = class {
    // Public
    textures;
    depthTexture;
    // Protected
    rbo;
    fbo;
    width;
    height;
    gl;
    /**
     * @param width - width of framebuffer textures
     * @param height - height of framebuffer textures
     * @param textures - colour attachment textures, send empty array if no colour attachments should be used
     * @param depthTexture - depth attachment texture, send null if no depth attachment (an rbo will be created instead)
     */
    constructor(gl, width, height, textures, depthTexture) {
      this.gl = gl;
      this.width = width;
      this.height = height;
      this.textures = textures;
      this.depthTexture = depthTexture;
      this.fbo = this.gl.createFramebuffer();
      this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this.fbo);
      this.setupAttachments();
      if (this.gl.checkFramebufferStatus(this.gl.FRAMEBUFFER) != this.gl.FRAMEBUFFER_COMPLETE) {
        console.warn("ERROR::FRAMEBUFFER:: Framebuffer is not complete!");
      }
      this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
    }
    setupAttachments() {
      let attachments = new Array();
      for (let i = 0; i < this.textures.length; i++) {
        this.textures[i].setTextureData(null, this.width, this.height);
        if (this.textures[i].textureTarget == this.gl.TEXTURE_CUBE_MAP) {
          this.gl.framebufferTexture2D(
            this.gl.FRAMEBUFFER,
            this.gl.COLOR_ATTACHMENT0 + i,
            this.gl.TEXTURE_CUBE_MAP_POSITIVE_X,
            this.textures[i].texture,
            0
          );
          attachments.push(this.gl.COLOR_ATTACHMENT0 + i);
        } else {
          this.textures[i].setTexParameterI(
            this.gl.TEXTURE_MIN_FILTER,
            this.gl.NEAREST
          );
          this.textures[i].setTexParameterI(
            this.gl.TEXTURE_MAG_FILTER,
            this.gl.NEAREST
          );
          this.textures[i].setTexParameterI(
            this.gl.TEXTURE_WRAP_S,
            this.gl.CLAMP_TO_EDGE
          );
          this.textures[i].setTexParameterI(
            this.gl.TEXTURE_WRAP_T,
            this.gl.CLAMP_TO_EDGE
          );
          this.gl.framebufferTexture2D(
            this.gl.FRAMEBUFFER,
            this.gl.COLOR_ATTACHMENT0 + i,
            this.gl.TEXTURE_2D,
            this.textures[i].texture,
            0
          );
          attachments.push(this.gl.COLOR_ATTACHMENT0 + i);
        }
      }
      this.gl.drawBuffers(attachments);
      if (this.depthTexture != void 0) {
        this.depthTexture.setTextureData(null, this.width, this.height);
        if (this.depthTexture.textureTarget == this.gl.TEXTURE_CUBE_MAP) {
          this.gl.framebufferTexture2D(
            this.gl.FRAMEBUFFER,
            this.gl.DEPTH_ATTACHMENT,
            this.gl.TEXTURE_CUBE_MAP_POSITIVE_X,
            this.depthTexture.texture,
            0
          );
        } else {
          this.gl.framebufferTexture2D(
            this.gl.FRAMEBUFFER,
            this.gl.DEPTH_ATTACHMENT,
            this.gl.TEXTURE_2D,
            this.depthTexture.texture,
            0
          );
        }
      } else {
        this.rbo = this.gl.createRenderbuffer();
        this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, this.rbo);
        this.gl.renderbufferStorage(
          this.gl.RENDERBUFFER,
          this.gl.DEPTH_STENCIL,
          this.width,
          this.height
        );
        this.gl.framebufferRenderbuffer(
          this.gl.FRAMEBUFFER,
          this.gl.DEPTH_STENCIL_ATTACHMENT,
          this.gl.RENDERBUFFER,
          this.rbo
        );
      }
    }
    /**
     * Will setup the framebuffer to the given width and height, including resizing (and clearing) all textures (both normal render textures and depth texture)
     * For cubemaps all sides will be cleared and resized
     * @param width New width of the framebuffer
     * @param height New height of the framebuffer
     */
    setProportions(width, height) {
      this.width = Math.max(1, Math.round(width));
      this.height = Math.max(1, Math.round(height));
      for (let texture of this.textures) {
        texture.setTextureData(null, this.width, this.height);
      }
      if (this.depthTexture) {
        this.depthTexture.setTextureData(null, this.width, this.height);
      }
      if (this.rbo) {
        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this.fbo);
        this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, this.rbo);
        this.gl.renderbufferStorage(
          this.gl.RENDERBUFFER,
          this.gl.DEPTH24_STENCIL8,
          this.width,
          this.height
        );
        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
      }
    }
    getWidth() {
      return this.width;
    }
    getHeight() {
      return this.height;
    }
    /**
     * Bind this framebuffer to the sent in target
     * @param target framebuffer target (for example this.gl.FRAMEBUFFER, this.gl.DRAW_FRAMEBUFFER, this.gl.READ_FRAMEBUFFER)
     */
    bind(target) {
      this.gl.bindFramebuffer(target, this.fbo);
    }
  };
  var Texture = class {
    // Public
    width;
    height;
    texture;
    loadedFromFile;
    gl;
    useMipMap;
    internalFormat;
    format;
    dataStorageType;
    textureTarget;
    constructor(gl, useMipMap = true, internalFormat = gl.RGBA, format = gl.RGBA, dataStorageType = gl.UNSIGNED_BYTE, textureTarget = gl.TEXTURE_2D) {
      this.gl = gl;
      this.useMipMap = useMipMap;
      this.internalFormat = internalFormat;
      this.format = format;
      this.dataStorageType = dataStorageType;
      this.textureTarget = textureTarget;
      switch (this.internalFormat) {
        case this.gl.R32F:
        case this.gl.RG32F:
        case this.gl.RGB32F:
        case this.gl.RGBA32F:
        case this.gl.DEPTH_COMPONENT32F: {
          if (this.useMipMap) {
            console.warn("Tried to enable mip map for 32 bit float texture. Not allowed for moboile compatibility, reverting to no mip map.");
          }
          this.useMipMap = false;
          break;
        }
      }
      this.texture = this.gl.createTexture();
      this.gl.bindTexture(this.textureTarget, this.texture);
      this.gl.texParameteri(
        this.textureTarget,
        this.gl.TEXTURE_WRAP_S,
        this.gl.REPEAT
      );
      this.gl.texParameteri(
        this.textureTarget,
        this.gl.TEXTURE_WRAP_T,
        this.gl.REPEAT
      );
      this.gl.texParameteri(
        this.textureTarget,
        this.gl.TEXTURE_MIN_FILTER,
        this.gl.NEAREST
      );
      this.gl.texParameteri(
        this.textureTarget,
        this.gl.TEXTURE_MAG_FILTER,
        this.gl.NEAREST
      );
      this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL, true);
      this.setTextureData(null, 1, 1);
      this.gl.bindTexture(this.textureTarget, null);
    }
    setTextureData(data, width, height) {
      this.width = width;
      this.height = height;
      this.gl.bindTexture(this.textureTarget, this.texture);
      this.gl.texImage2D(
        this.textureTarget,
        0,
        this.internalFormat,
        width,
        height,
        0,
        this.format,
        this.dataStorageType,
        data
      );
      if (this.useMipMap) {
        this.gl.generateMipmap(this.textureTarget);
        this.gl.texParameteri(
          this.textureTarget,
          this.gl.TEXTURE_MIN_FILTER,
          this.gl.LINEAR_MIPMAP_LINEAR
        );
      }
      this.gl.bindTexture(this.textureTarget, null);
      this.loadedFromFile = false;
    }
    bind(textureIndex = 0) {
      if (textureIndex < 0) {
        return;
      }
      this.gl.activeTexture(this.gl.TEXTURE0 + textureIndex);
      this.gl.bindTexture(this.textureTarget, this.texture);
    }
    loadFromFileContent(mimeType, content) {
      try {
        let uintArray = new Uint8Array(content);
        let contentString = "";
        for (let character of uintArray) {
          contentString += String.fromCharCode(character);
        }
        let base64 = btoa(contentString);
        this.loadFromFile("data:" + mimeType + ";base64," + base64);
      } catch (e) {
        console.warn(e.message);
      }
    }
    loadFromFile(URL2) {
      let image = new Image();
      image.crossOrigin = "";
      image.src = URL2;
      let self2 = this;
      image.addEventListener("load", function() {
        self2.width = image.width;
        self2.height = image.height;
        self2.gl.bindTexture(self2.textureTarget, self2.texture);
        self2.gl.texImage2D(
          self2.textureTarget,
          0,
          self2.internalFormat,
          self2.format,
          self2.dataStorageType,
          image
        );
        if (self2.useMipMap) {
          self2.gl.generateMipmap(self2.textureTarget);
          self2.gl.texParameteri(
            self2.textureTarget,
            self2.gl.TEXTURE_MIN_FILTER,
            self2.gl.LINEAR_MIPMAP_LINEAR
          );
        }
        self2.loadedFromFile = true;
      });
    }
    createFromCSSColorValue(colorValue) {
      let r = 0;
      let g = 0;
      let b = 0;
      let a = 255;
      if (colorValue.startsWith("#")) {
        if (colorValue.length >= 7) {
          r = parseInt(colorValue.slice(1, 3), 16);
          g = parseInt(colorValue.slice(3, 5), 16);
          b = parseInt(colorValue.slice(5, 7), 16);
          if (colorValue.length == 9) {
            a = parseInt(colorValue.slice(7, 9), 16);
          }
        }
      } else if (colorValue.startsWith("rgba(")) {
        let rfindResult = colorValue.lastIndexOf(")");
        let values = colorValue.substring("rgba(".length, rfindResult).split(",").map((value) => {
          return parseFloat(value);
        });
        r = values[0];
        g = values[1];
        b = values[2];
        a = values[3] * 255;
      } else if (colorValue.startsWith("rgb(")) {
        let rfindResult = colorValue.lastIndexOf(")");
        let values = colorValue.substring("rgb(".length, rfindResult).split(",").map((value) => {
          if (value.includes(".")) {
            return parseFloat(value) * 255;
          }
          return parseInt(value);
        });
        r = values[0];
        g = values[1];
        b = values[2];
      }
      this.setTextureData(new Uint8Array([r, g, b, a]), 1, 1);
    }
    setTexParameterI(a, b) {
      if (a == this.gl.TEXTURE_MIN_FILTER || a == this.gl.TEXTURE_MAG_FILTER) {
        let forceNearest = false;
        switch (this.internalFormat) {
          case this.gl.R32F:
          case this.gl.RG32F:
          case this.gl.RGB32F:
          case this.gl.RGBA32F:
          case this.gl.DEPTH_COMPONENT32F: {
            forceNearest = true;
            break;
          }
        }
        if (forceNearest && b != this.gl.NEAREST) {
          console.warn("Tried to use non nearest filtering on 32 bit float texture. Not allowed for mobile compatibility, reverting back to nearest.");
          b = this.gl.NEAREST;
        }
      }
      this.gl.bindTexture(this.textureTarget, this.texture);
      this.gl.texParameteri(this.textureTarget, a, b);
      this.gl.bindTexture(this.textureTarget, null);
    }
  };
  var GraphicsObject = class {
    // Private
    VAO;
    VBO;
    EBO;
    // Protected
    gl;
    mode;
    constructor(gl) {
      this.gl = gl;
      this.VAO = null;
      this.VBO = null;
      this.EBO = null;
      this.init();
      this.mode = gl.TRIANGLES;
    }
    init() {
      this.VAO = this.gl.createVertexArray();
      this.VBO = this.gl.createBuffer();
      this.EBO = this.gl.createBuffer();
      this.gl.bindVertexArray(this.VAO);
      this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.VBO);
      this.setupVertexAttributePointers();
      this.gl.bindVertexArray(null);
    }
    bindVAO() {
      this.gl.bindVertexArray(this.VAO);
    }
    unbindVAO() {
      this.gl.bindVertexArray(null);
    }
    setVertexData(data) {
      if (data == void 0 || data.length == 0) {
        return;
      }
      this.gl.bindVertexArray(this.VAO);
      this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.VBO);
      this.gl.bufferData(this.gl.ARRAY_BUFFER, data, this.gl.STATIC_DRAW);
      this.gl.bindVertexArray(null);
    }
    setIndexData(data) {
      this.gl.bindVertexArray(this.VAO);
      this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER, this.EBO);
      this.gl.bufferData(this.gl.ELEMENT_ARRAY_BUFFER, data, this.gl.STATIC_DRAW);
      this.gl.bindVertexArray(null);
    }
    setupVertexAttributePointers() {
    }
    setupInstancedVertexAttributePointers() {
    }
    getVertexPositions() {
      return null;
    }
    getNumVertices() {
      return null;
    }
    draw(shaderProgram) {
    }
  };
  var ScreenQuad = class extends GraphicsObject {
    textures;
    // Private
    vertices;
    indices;
    constructor(gl, textures) {
      super(gl);
      this.vertices = new Float32Array([
        // positions        // uv
        -1,
        1,
        0,
        1,
        -1,
        -1,
        0,
        0,
        1,
        -1,
        1,
        0,
        1,
        1,
        1,
        1
      ]);
      this.indices = new Int32Array([
        0,
        1,
        2,
        0,
        2,
        3
      ]);
      this.setVertexData(this.vertices);
      this.setIndexData(this.indices);
      this.textures = textures;
    }
    setupVertexAttributePointers() {
      const stride = 4 * 4;
      this.gl.vertexAttribPointer(0, 2, this.gl.FLOAT, false, stride, 0);
      this.gl.enableVertexAttribArray(0);
      this.gl.vertexAttribPointer(1, 2, this.gl.FLOAT, false, stride, 2 * 4);
      this.gl.enableVertexAttribArray(1);
    }
    getNumVertices() {
      return this.indices.length;
    }
    draw(shaderProgram, bindTextures = true) {
      this.bindVAO();
      if (bindTextures) {
        for (let i = 0; i < this.textures.length; i++) {
          this.textures[i].bind(i);
        }
      }
      this.gl.drawElements(this.gl.TRIANGLES, 6, this.gl.UNSIGNED_INT, 0);
    }
  };
  var ScreenQuadPass = class {
    gl;
    screenQuad;
    screenQuadShaderProgram;
    outputFramebuffer;
    constructor(gl, screenQuadShaderProgram, inputTextures) {
      this.gl = gl;
      this.screenQuad = new ScreenQuad(gl, inputTextures);
      this.screenQuadShaderProgram = screenQuadShaderProgram;
      this.outputFramebuffer = null;
    }
    bindOutput() {
      if (this.outputFramebuffer == void 0) {
        this.gl.bindFramebuffer(this.gl.DRAW_FRAMEBUFFER, null);
      } else {
        this.outputFramebuffer.bind(this.gl.DRAW_FRAMEBUFFER);
      }
    }
    draw() {
      this.bindOutput();
      this.gl.disable(this.gl.DEPTH_TEST);
      this.screenQuadShaderProgram.use();
      this.screenQuad.draw(this.screenQuadShaderProgram, true);
      this.gl.enable(this.gl.DEPTH_TEST);
    }
  };
  var Skybox = class extends GraphicsObject {
    // Public
    texture;
    // Private
    vertices;
    indices;
    constructor(gl, texture) {
      super(gl);
      this.vertices = new Float32Array([
        // positions
        -0.5,
        0.5,
        -0.5,
        /*0*/
        -0.5,
        -0.5,
        -0.5,
        /*1*/
        0.5,
        -0.5,
        -0.5,
        /*2*/
        0.5,
        0.5,
        -0.5,
        /*3*/
        -0.5,
        0.5,
        0.5,
        /*4*/
        -0.5,
        -0.5,
        0.5,
        /*5*/
        0.5,
        -0.5,
        0.5,
        /*6*/
        0.5,
        0.5,
        0.5
        /*7*/
      ]);
      this.indices = new Int32Array([
        0,
        1,
        2,
        0,
        2,
        3,
        3,
        2,
        6,
        3,
        6,
        7,
        7,
        6,
        5,
        7,
        5,
        4,
        4,
        5,
        1,
        4,
        1,
        0,
        4,
        0,
        3,
        4,
        3,
        7,
        1,
        5,
        6,
        1,
        6,
        2
      ]);
      this.setVertexData(this.vertices);
      this.setIndexData(this.indices);
      this.texture = texture;
    }
    setupVertexAttributePointers() {
      const stride = 3 * 4;
      this.gl.vertexAttribPointer(0, 3, this.gl.FLOAT, false, stride, 0);
      this.gl.enableVertexAttribArray(0);
    }
    getNumVertices() {
      return this.indices.length;
    }
    draw(shaderProgram) {
      this.bindVAO();
      this.texture.bind();
      this.gl.drawElements(
        this.gl.TRIANGLES,
        this.indices.length,
        this.gl.UNSIGNED_INT,
        0
      );
    }
  };
  var SkyboxRenderPass = class {
    gl;
    skyboxShaderProgram;
    skybox;
    constructor(gl, skyboxShaderProgram) {
      this.gl = gl;
      this.skyboxShaderProgram = skyboxShaderProgram;
      this.skybox = null;
    }
    setSkybox(cubemap) {
      this.skybox = new Skybox(this.gl, cubemap);
    }
    draw(camera) {
      if (this.skybox != void 0) {
        this.gl.enable(this.gl.DEPTH_TEST);
        this.skyboxShaderProgram.use();
        const viewProjMatrixUL = this.skyboxShaderProgram.getUniformLocation("viewProjMatrix");
        if (viewProjMatrixUL[1]) {
          camera.bindViewProjMatrix(this.gl, viewProjMatrixUL[0], true);
        }
        this.gl.depthFunc(this.gl.LEQUAL);
        this.skybox.draw(this.skyboxShaderProgram);
        this.gl.depthFunc(this.gl.LESS);
      }
    }
  };
  var GeometryRenderPass = class {
    gl;
    geometryPassShaderProgram;
    geometryPassInstancedShaderProgram;
    geometryPassSkeletalAnimationShaderProgram;
    outputFramebuffer;
    constructor(gl, geometryPassShaderProgram, geometryPassInstancedShaderProgram, geometryPassSkeletalAnimationShaderProgram) {
      this.gl = gl;
      this.geometryPassShaderProgram = geometryPassShaderProgram;
      this.geometryPassInstancedShaderProgram = geometryPassInstancedShaderProgram;
      this.geometryPassSkeletalAnimationShaderProgram = geometryPassSkeletalAnimationShaderProgram;
      this.outputFramebuffer = new Framebuffer(
        this.gl,
        100,
        100,
        [
          new Texture(
            this.gl,
            false,
            this.gl.RGBA32F,
            this.gl.RGBA,
            this.gl.FLOAT
          ),
          new Texture(
            this.gl,
            false,
            this.gl.RGBA32F,
            this.gl.RGBA,
            this.gl.FLOAT
          ),
          new Texture(this.gl, false),
          new Texture(this.gl, false)
        ],
        null
      );
    }
    setResolution(x, y) {
      this.outputFramebuffer.setProportions(x, y);
    }
    draw(scene, camera, cameraFrustum) {
      this.geometryPassShaderProgram.use();
      this.gl.viewport(
        0,
        0,
        this.outputFramebuffer.getWidth(),
        this.outputFramebuffer.getHeight()
      );
      this.outputFramebuffer.bind(this.gl.FRAMEBUFFER);
      this.gl.clearColor(0, 0, 0, 0);
      this.gl.clear(
        this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT | this.gl.STENCIL_BUFFER_BIT
      );
      this.gl.disable(this.gl.BLEND);
      camera.bindViewProjMatrix(
        this.gl,
        this.geometryPassShaderProgram.getUniformLocation("viewProjMatrix")[0]
      );
      scene.renderScene(this.geometryPassShaderProgram);
      this.geometryPassInstancedShaderProgram.use();
      camera.bindViewProjMatrix(
        this.gl,
        this.geometryPassInstancedShaderProgram.getUniformLocation(
          "viewProjMatrix"
        )[0]
      );
      scene.renderSceneInstanced(this.geometryPassInstancedShaderProgram);
      this.geometryPassSkeletalAnimationShaderProgram.use();
      camera.bindViewProjMatrix(
        this.gl,
        this.geometryPassSkeletalAnimationShaderProgram.getUniformLocation(
          "viewProjMatrix"
        )[0]
      );
      scene.renderSceneAnimated(this.geometryPassSkeletalAnimationShaderProgram);
    }
  };
  var glslInputToGlType = {
    float: { type: WebGL2RenderingContext.FLOAT, size: 1 },
    vec2: { type: WebGL2RenderingContext.FLOAT, size: 2 },
    vec3: { type: WebGL2RenderingContext.FLOAT, size: 3 },
    vec4: { type: WebGL2RenderingContext.FLOAT, size: 4 },
    mat3: { type: WebGL2RenderingContext.FLOAT, size: 9 },
    mat4: { type: WebGL2RenderingContext.FLOAT, size: 16 }
  };
  var glslOutputToGlType = {
    float: WebGL2RenderingContext.RED,
    vec2: WebGL2RenderingContext.RG,
    vec3: WebGL2RenderingContext.RGB,
    vec4: WebGL2RenderingContext.RGBA
  };
  var ShaderProgram = class {
    uniformSamplerBindings = [];
    // Protected
    gl;
    shaderProgram = null;
    uniformBindings = /* @__PURE__ */ new Map();
    // Public
    inputs = [];
    // Type, size
    outputs = [];
    constructor(gl, shaderProgramName, vertexShaderSrc, fragmentShaderSrc, debugShaderCompilation = false) {
      this.gl = gl;
      this.loadShaders(
        shaderProgramName,
        vertexShaderSrc,
        fragmentShaderSrc,
        debugShaderCompilation
      );
    }
    setInterfaceFromShaderSource(vertexShaderString, fragmentShaderString) {
      this.use();
      this.inputs.length = 0;
      this.uniformBindings.clear();
      this.outputs.length = 0;
      this.uniformSamplerBindings.length = 0;
      let samplerNumber = 0;
      let self2 = this;
      let structsDeclared = /* @__PURE__ */ new Map();
      let parsingIn = false;
      let parsingUniform = false;
      let parsingOut = false;
      let parsingStruct = false;
      let buffer = "";
      let currentStruct = void 0;
      function resetBuffer() {
        parsingIn = false;
        parsingUniform = false;
        parsingOut = false;
        parsingStruct = false;
        currentStruct = void 0;
        buffer = "";
      }
      function setUniform(buffer2) {
        buffer2 = buffer2.replace(";", "");
        const words = buffer2.split(/\s+/).filter((value) => value.length > 0);
        const type = words[0];
        words.splice(0, 1);
        const name = words.join("");
        if (name.endsWith("]")) {
          let openingBracketIndex = name.indexOf("[");
          let uniformArraySize = parseInt(
            name.substring(openingBracketIndex + 1, name.length - 1)
          );
          for (let i = 0; i < uniformArraySize; i++) {
            const uniformArrayElementName = name.substring(0, openingBracketIndex) + "[" + i + "]";
            if (structsDeclared.has(type)) {
              for (const structMember of structsDeclared.get(type)) {
                self2.setUniformLocation(
                  uniformArrayElementName + "." + structMember.name
                );
                if (structMember.type.startsWith("sampler")) {
                  self2.gl.uniform1i(
                    self2.getUniformLocation(
                      uniformArrayElementName + "." + structMember.name
                    )[0],
                    samplerNumber++
                  );
                  self2.uniformSamplerBindings.push(
                    uniformArrayElementName + "." + structMember.name
                  );
                }
              }
            } else {
              self2.setUniformLocation(uniformArrayElementName);
              if (type.startsWith("sampler")) {
                self2.gl.uniform1i(
                  self2.getUniformLocation(uniformArrayElementName)[0],
                  samplerNumber++
                );
                self2.uniformSamplerBindings.push(uniformArrayElementName);
              }
            }
          }
        } else {
          if (structsDeclared.has(type)) {
            for (const structMember of structsDeclared.get(type)) {
              self2.setUniformLocation(name + "." + structMember.name);
              if (structMember.type.startsWith("sampler")) {
                self2.gl.uniform1i(
                  self2.getUniformLocation(name + "." + structMember.name)[0],
                  samplerNumber++
                );
                self2.uniformSamplerBindings.push(name + "." + structMember.name);
              }
            }
          } else if (type.startsWith("sampler")) {
            self2.uniformSamplerBindings.push(name);
            self2.setUniformLocation(name);
            self2.gl.uniform1i(self2.getUniformLocation(name)[0], samplerNumber++);
          } else {
            self2.setUniformLocation(name);
          }
        }
      }
      function parseShaderSrc(src, parseInputs, parseOutputs) {
        for (const word of src.split(/\s+/).filter((value) => value.length > 0)) {
          if (parseInputs && word == "in") {
            resetBuffer();
            parsingIn = true;
            continue;
          }
          if (parseOutputs && word == "out") {
            resetBuffer();
            parsingOut = true;
            continue;
          }
          if (word == "struct") {
            resetBuffer();
            parsingStruct = true;
            continue;
          }
          if (word == "uniform") {
            resetBuffer();
            parsingUniform = true;
            continue;
          }
          if (parsingIn) {
            buffer += word + " ";
            if (word.includes(";")) {
              self2.inputs.push(
                glslInputToGlType[buffer.substring(0, buffer.indexOf(" "))]
              );
              resetBuffer();
            }
          }
          if (parsingStruct) {
            if (currentStruct == void 0) {
              structsDeclared.set(word, []);
              currentStruct = structsDeclared.get(word);
              continue;
            }
            if (word.includes("}")) {
              buffer += word.replace("}", "");
              buffer = buffer.replace("{", "");
              for (const member of buffer.split(";")) {
                const parts = member.split(/\s+/).filter((value) => value.length > 0);
                if (parts.length >= 2) {
                  currentStruct?.push({ type: parts[0], name: parts[1] });
                }
              }
              resetBuffer();
              continue;
            }
            buffer += word + " ";
          }
          if (parsingUniform) {
            buffer += word + " ";
            if (word.includes(";")) {
              setUniform(buffer);
              resetBuffer();
            }
          }
        }
      }
      parseShaderSrc(vertexShaderString, true, false);
      structsDeclared.clear();
      resetBuffer();
      parseShaderSrc(fragmentShaderString, false, true);
    }
    loadShaders(shaderProgramName, vertexShaderString, fragmentShaderString, debugShaderCompilation) {
      if (this.shaderProgram != null) {
        this.gl.deleteProgram(this.shaderProgram);
      }
      console.log("Compiling shader program: " + shaderProgramName);
      const vertexShader = this.gl.createShader(this.gl.VERTEX_SHADER);
      if (vertexShader == void 0) {
        console.log(
          "Vertex shader could not be created (" + shaderProgramName + ")"
        );
        return;
      }
      this.gl.shaderSource(vertexShader, vertexShaderString);
      this.gl.compileShader(vertexShader);
      if (!this.gl.getShaderParameter(vertexShader, this.gl.COMPILE_STATUS) || debugShaderCompilation) {
        console.log(
          "Vertex shader compiled successfully: " + this.gl.getShaderParameter(vertexShader, this.gl.COMPILE_STATUS)
        );
        console.log(
          "Vertex shader compiler log: \n" + this.gl.getShaderInfoLog(vertexShader)
        );
      }
      const fragmentShader = this.gl.createShader(this.gl.FRAGMENT_SHADER);
      if (fragmentShader == void 0) {
        console.log(
          "Fragment shader could not be created (" + shaderProgramName + ")"
        );
        return;
      }
      this.gl.shaderSource(fragmentShader, fragmentShaderString);
      this.gl.compileShader(fragmentShader);
      if (!this.gl.getShaderParameter(fragmentShader, this.gl.COMPILE_STATUS) || debugShaderCompilation) {
        console.log(
          "Fragment shader compiled successfully: " + this.gl.getShaderParameter(fragmentShader, this.gl.COMPILE_STATUS)
        );
        console.log(
          "Fragment shader compiler log: \n" + this.gl.getShaderInfoLog(fragmentShader)
        );
      }
      this.shaderProgram = this.gl.createProgram();
      this.gl.attachShader(this.shaderProgram, vertexShader);
      this.gl.attachShader(this.shaderProgram, fragmentShader);
      this.gl.linkProgram(this.shaderProgram);
      let linkedShaders = this.gl.getProgramParameter(
        this.shaderProgram,
        this.gl.LINK_STATUS
      );
      if (!linkedShaders || debugShaderCompilation) {
        console.log("Linked shaders successfully: " + linkedShaders);
        console.log(
          "Linking shaders log: \n" + this.gl.getProgramInfoLog(this.shaderProgram)
        );
      }
      this.gl.deleteShader(vertexShader);
      this.gl.deleteShader(fragmentShader);
      this.setInterfaceFromShaderSource(vertexShaderString, fragmentShaderString);
    }
    use() {
      this.gl.useProgram(this.shaderProgram);
    }
    setUniformLocation(uniformName) {
      if (this.shaderProgram == void 0) {
        return;
      }
      const uniformLoc = this.gl.getUniformLocation(
        this.shaderProgram,
        uniformName
      );
      if (uniformLoc == void 0) {
        return;
      }
      this.uniformBindings.set(uniformName, uniformLoc);
    }
    getUniformLocation(uniformName) {
      if (this.uniformBindings.has(uniformName)) {
        return [this.uniformBindings.get(uniformName), true];
      }
      return [0, false];
    }
    getTextureIndexFromSamplerUniformName(uniformName) {
      let exactIndex = this.uniformSamplerBindings.indexOf(uniformName);
      if (exactIndex >= 0) {
        return exactIndex;
      }
      let memberNameMatches = this.uniformSamplerBindings.findIndex(
        (value) => value.includes("." + uniformName)
      );
      return memberNameMatches;
    }
  };
  var MAX_DECALS_PER_BATCH = 16;
  var decalVertexShaderSrc = `#version 300 es
layout (location = 0) in vec2 inPosition;

out vec2 screenCoords;

void main() {
    screenCoords = inPosition * 0.5 + 0.5;
    gl_Position = vec4(inPosition, 0.0, 1.0);
}`;
  var decalFragmentShaderSrc = `#version 300 es
precision highp float;

in vec2 screenCoords;

// Written to the pass's own single-attachment scratch target, which is then
// blitted over the G-buffer's colour attachment. Writing into the G-buffer
// directly would form a feedback loop with the samplers below.
layout (location = 0) out vec4 outColourSpec;

uniform sampler2D gPosition;
uniform sampler2D gNormal;
uniform sampler2D gColourSpec;

// All decals in a batch share one texture, so the batch is grouped by texture
// on the CPU. A per-decal sampler index is not possible here: GLSL ES 3.0 only
// allows constant-expression indexing into a sampler array.
uniform sampler2D decalTexture;

uniform int decalCount;

// Transforms a world position into each decal's unit box, where every axis is
// in -0.5..0.5 inside the volume.
uniform mat4 invDecalMatrix[${MAX_DECALS_PER_BATCH}];

uniform vec3 decalColour[${MAX_DECALS_PER_BATCH}];
uniform float decalOpacity[${MAX_DECALS_PER_BATCH}];

// Surfaces facing away from a decal's projection axis are skipped, which stops
// a floor splatter from also smearing down a nearby vertical wall. Pre-
// normalized on the CPU so the shader does not redo it per fragment.
uniform vec3 decalProjectionAxis[${MAX_DECALS_PER_BATCH}];
uniform float normalThreshold[${MAX_DECALS_PER_BATCH}];

// Keeps a decal off a moving object standing inside its own volume - the cat
// should stain the floor it is squatting on, not itself. Radius <= 0 disables.
// Packed as xyz = centre, w = radius to halve the uniform upload count.
uniform vec4 excludeSphere[${MAX_DECALS_PER_BATCH}];

// Fragments whose gPosition.a is below this are not painted. The geometry pass
// writes a per-object decalMask into that channel, so an object opts out of
// receiving decals entirely - exact, unlike a sphere or a height cutoff, both
// of which either miss outstretched limbs or swallow the floor underneath.
uniform float decalMaskThreshold;

void main() {
    // Every fragment must write something: this target is blitted wholesale
    // over the G-buffer colour, so a discard would punch a hole in the scene.
    vec4 existing = texture(gColourSpec, screenCoords);
    outColourSpec = existing;

    vec4 positionSample = texture(gPosition, screenCoords);

    // Alpha 0 means the geometry pass never wrote here (empty sky). Below the
    // threshold means the object opted out of receiving decals - that is the
    // whole cat, every limb, at any pose, with no geometric guessing. Both
    // reject the fragment for every decal in the batch, so test once up front.
    if (positionSample.a < 0.001 || positionSample.a < decalMaskThreshold) {
        return;
    }

    vec3 worldPos = positionSample.rgb;
    vec3 surfaceNormal = normalize(texture(gNormal, screenCoords).rgb);

    // Composite the whole batch in registers. Reading the destination back per
    // decal is what forced the old one-pass-per-decal structure; accumulating
    // locally keeps the cost of a batch at a single full-screen draw.
    vec3 colour = existing.rgb;

    for (int i = 0; i < decalCount; i++) {
        // Skip anything inside the exclusion sphere. Available for effects that
        // want a local keep-out zone independent of any object.
        if (excludeSphere[i].w > 0.0 &&
            distance(worldPos, excludeSphere[i].xyz) < excludeSphere[i].w) {
            continue;
        }

        vec3 localPos = (invDecalMatrix[i] * vec4(worldPos, 1.0)).xyz;

        // Outside the decal volume on any axis.
        if (any(greaterThan(abs(localPos), vec3(0.5)))) {
            continue;
        }

        if (dot(surfaceNormal, decalProjectionAxis[i]) < normalThreshold[i]) {
            continue;
        }

        // Project along the decal's local Y, so local XZ are the texture axes.
        vec2 decalUv = localPos.xz + 0.5;
        vec4 decalSample = texture(decalTexture, decalUv);

        // Fade towards the rim of the volume so the decal does not end on a
        // hard rectangular edge where it leaves the box.
        vec2 fromCentre = abs(localPos.xz) * 2.0;
        float edgeFade = 1.0 - smoothstep(0.75, 1.0, max(fromCentre.x, fromCentre.y));

        float alpha = decalSample.a * decalOpacity[i] * edgeFade;
        if (alpha < 0.002) {
            continue;
        }

        // Blend in software, since fixed-function blending cannot be used while
        // the destination is also a sampled input.
        colour = mix(colour, decalSample.rgb * decalColour[i], alpha);
    }

    outColourSpec = vec4(colour, existing.a);
}`;
  var DecalPassShaderProgram = class extends ShaderProgram {
    constructor(gl) {
      super(gl, "DecalPass", decalVertexShaderSrc, decalFragmentShaderSrc, false);
      this.use();
    }
  };
  var DecalRenderPass = class {
    gl;
    decalPassShaderProgram;
    screenQuad;
    accumulationBuffer;
    invMatrices = new Float32Array(16 * MAX_DECALS_PER_BATCH);
    colours = new Float32Array(3 * MAX_DECALS_PER_BATCH);
    opacities = new Float32Array(MAX_DECALS_PER_BATCH);
    projectionAxes = new Float32Array(3 * MAX_DECALS_PER_BATCH);
    normalThresholds = new Float32Array(MAX_DECALS_PER_BATCH);
    excludeSpheres = new Float32Array(4 * MAX_DECALS_PER_BATCH);
    batches = /* @__PURE__ */ new Map();
    boundsCache = /* @__PURE__ */ new WeakMap();
    scratchAxis = vec3_exports.create();
    boundsMin = vec2_exports.create();
    boundsMax = vec2_exports.create();
    batchMin = vec2_exports.create();
    batchMax = vec2_exports.create();
    constructor(gl, decalPassShaderProgram, gBuffer) {
      this.gl = gl;
      this.decalPassShaderProgram = decalPassShaderProgram;
      this.screenQuad = new ScreenQuad(gl, [
        gBuffer.textures[0],
        gBuffer.textures[1],
        gBuffer.textures[2]
      ]);
      this.accumulationBuffer = new Framebuffer(
        gl,
        100,
        100,
        [new Texture(gl, false)],
        null
      );
    }
    setResolution(x, y) {
      this.accumulationBuffer.setProportions(x, y);
    }
    draw(scene, gBuffer, camera) {
      if (scene.decals.length === 0) {
        return;
      }
      const viewProjMatrix = camera.getViewProjMatrix();
      for (const decals of this.batches.values()) {
        decals.length = 0;
      }
      let visibleCount = 0;
      for (const decal of scene.decals) {
        if (decal.opacity <= 2e-3) {
          continue;
        }
        if (!decal.getScreenBounds(viewProjMatrix, this.boundsMin, this.boundsMax)) {
          continue;
        }
        if (this.boundsMax[0] <= 0 || this.boundsMax[1] <= 0 || this.boundsMin[0] >= 1 || this.boundsMin[1] >= 1) {
          continue;
        }
        let group = this.batches.get(decal.texture);
        if (group === void 0) {
          group = [];
          this.batches.set(decal.texture, group);
        }
        group.push(decal);
        let bounds = this.boundsCache.get(decal);
        if (bounds === void 0) {
          bounds = new Float32Array(4);
          this.boundsCache.set(decal, bounds);
        }
        bounds[0] = this.boundsMin[0];
        bounds[1] = this.boundsMin[1];
        bounds[2] = this.boundsMax[0];
        bounds[3] = this.boundsMax[1];
        visibleCount++;
      }
      if (visibleCount === 0) {
        return;
      }
      this.decalPassShaderProgram.use();
      this.gl.disable(this.gl.DEPTH_TEST);
      this.gl.disable(this.gl.BLEND);
      const invMatrixUL = this.decalPassShaderProgram.getUniformLocation("invDecalMatrix[0]");
      const colourUL = this.decalPassShaderProgram.getUniformLocation("decalColour[0]");
      const opacityUL = this.decalPassShaderProgram.getUniformLocation("decalOpacity[0]");
      const axisUL = this.decalPassShaderProgram.getUniformLocation(
        "decalProjectionAxis[0]"
      );
      const thresholdUL = this.decalPassShaderProgram.getUniformLocation("normalThreshold[0]");
      const excludeSphereUL = this.decalPassShaderProgram.getUniformLocation("excludeSphere[0]");
      const countUL = this.decalPassShaderProgram.getUniformLocation("decalCount");
      const decalMaskThresholdUL = this.decalPassShaderProgram.getUniformLocation("decalMaskThreshold");
      this.gl.uniform1f(decalMaskThresholdUL[0], 0.75);
      this.gl.enable(this.gl.SCISSOR_TEST);
      for (const [texture, decals] of this.batches) {
        if (decals.length === 0) {
          continue;
        }
        texture.bind(3);
        for (let start = 0; start < decals.length; start += MAX_DECALS_PER_BATCH) {
          const count = Math.min(MAX_DECALS_PER_BATCH, decals.length - start);
          vec2_exports.set(this.batchMin, Infinity, Infinity);
          vec2_exports.set(this.batchMax, -Infinity, -Infinity);
          for (let i = 0; i < count; i++) {
            const decal = decals[start + i];
            this.invMatrices.set(decal.getInverseMatrix(), i * 16);
            this.colours.set(decal.colour, i * 3);
            this.opacities[i] = decal.opacity;
            vec3_exports.normalize(this.scratchAxis, decal.projectionAxis);
            this.projectionAxes.set(this.scratchAxis, i * 3);
            this.normalThresholds[i] = decal.normalThreshold;
            this.excludeSpheres[i * 4] = decal.excludeCentre[0];
            this.excludeSpheres[i * 4 + 1] = decal.excludeCentre[1];
            this.excludeSpheres[i * 4 + 2] = decal.excludeCentre[2];
            this.excludeSpheres[i * 4 + 3] = decal.excludeRadius;
            const bounds = this.boundsCache.get(decal);
            this.batchMin[0] = Math.min(this.batchMin[0], bounds[0]);
            this.batchMin[1] = Math.min(this.batchMin[1], bounds[1]);
            this.batchMax[0] = Math.max(this.batchMax[0], bounds[2]);
            this.batchMax[1] = Math.max(this.batchMax[1], bounds[3]);
          }
          this.gl.uniform1i(countUL[0], count);
          this.gl.uniformMatrix4fv(
            invMatrixUL[0],
            false,
            this.invMatrices.subarray(0, count * 16)
          );
          this.gl.uniform3fv(colourUL[0], this.colours.subarray(0, count * 3));
          this.gl.uniform1fv(opacityUL[0], this.opacities.subarray(0, count));
          this.gl.uniform3fv(
            axisUL[0],
            this.projectionAxes.subarray(0, count * 3)
          );
          this.gl.uniform1fv(
            thresholdUL[0],
            this.normalThresholds.subarray(0, count)
          );
          this.gl.uniform4fv(
            excludeSphereUL[0],
            this.excludeSpheres.subarray(0, count * 4)
          );
          const width = this.accumulationBuffer.getWidth();
          const height = this.accumulationBuffer.getHeight();
          const scissorX = Math.max(0, Math.floor(this.batchMin[0] * width));
          const scissorY = Math.max(0, Math.floor(this.batchMin[1] * height));
          const scissorMaxX = Math.min(
            width,
            Math.ceil(this.batchMax[0] * width)
          );
          const scissorMaxY = Math.min(
            height,
            Math.ceil(this.batchMax[1] * height)
          );
          const scissorWidth = scissorMaxX - scissorX;
          const scissorHeight = scissorMaxY - scissorY;
          if (scissorWidth <= 0 || scissorHeight <= 0) {
            continue;
          }
          this.accumulationBuffer.bind(this.gl.DRAW_FRAMEBUFFER);
          this.gl.viewport(0, 0, width, height);
          this.gl.scissor(scissorX, scissorY, scissorWidth, scissorHeight);
          this.screenQuad.draw(this.decalPassShaderProgram, true);
          this.copyToGBufferColour(
            gBuffer,
            scissorX,
            scissorY,
            scissorMaxX,
            scissorMaxY
          );
        }
      }
      this.gl.disable(this.gl.SCISSOR_TEST);
      this.gl.enable(this.gl.DEPTH_TEST);
    }
    /**
     * Blit the given region of the accumulation target over the G-buffer's
     * colour/specular attachment, leaving position and normal untouched.
     */
    copyToGBufferColour(gBuffer, x0, y0, x1, y1) {
      this.accumulationBuffer.bind(this.gl.READ_FRAMEBUFFER);
      gBuffer.bind(this.gl.DRAW_FRAMEBUFFER);
      this.gl.drawBuffers([
        this.gl.NONE,
        this.gl.NONE,
        this.gl.COLOR_ATTACHMENT0 + 2,
        this.gl.NONE
      ]);
      this.gl.blitFramebuffer(
        x0,
        y0,
        x1,
        y1,
        x0,
        y0,
        x1,
        y1,
        this.gl.COLOR_BUFFER_BIT,
        this.gl.NEAREST
      );
      this.gl.drawBuffers([
        this.gl.COLOR_ATTACHMENT0,
        this.gl.COLOR_ATTACHMENT0 + 1,
        this.gl.COLOR_ATTACHMENT0 + 2,
        this.gl.COLOR_ATTACHMENT0 + 3
      ]);
    }
  };
  var AnimatedMesh = class extends GraphicsObject {
    // Protected
    vertices;
    indices;
    constructor(gl, vertices) {
      super(gl);
      this.vertices = vertices;
      this.setVertexData(this.vertices);
    }
    setVertexData(data) {
      this.vertices = data;
      super.setVertexData(data);
    }
    setIndexData(data) {
      super.setIndexData(data);
      this.indices = data;
    }
    setupVertexAttributePointers() {
      const stride = 16 * 4;
      this.gl.vertexAttribPointer(0, 3, this.gl.FLOAT, false, stride, 0);
      this.gl.enableVertexAttribArray(0);
      this.gl.vertexAttribPointer(1, 3, this.gl.FLOAT, false, stride, 3 * 4);
      this.gl.enableVertexAttribArray(1);
      this.gl.vertexAttribPointer(2, 2, this.gl.FLOAT, false, stride, 6 * 4);
      this.gl.enableVertexAttribArray(2);
      this.gl.vertexAttribPointer(3, 4, this.gl.FLOAT, false, stride, 8 * 4);
      this.gl.enableVertexAttribArray(3);
      this.gl.vertexAttribPointer(4, 4, this.gl.FLOAT, false, stride, 12 * 4);
      this.gl.enableVertexAttribArray(4);
    }
    setupInstancedVertexAttributePointers() {
    }
    getVertexPositions() {
      if (this.vertices == void 0) {
        return null;
      }
      let returnArr = new Array();
      for (let i = 0; i < this.vertices.length; i += 16) {
        returnArr.push(
          vec3_exports.fromValues(
            this.vertices[i],
            this.vertices[i + 1],
            this.vertices[i + 2]
          )
        );
      }
      return returnArr;
    }
    getNumVertices() {
      return this.vertices.length / 16;
    }
    draw(shaderProgram) {
      if (this.vertices != void 0 && this.vertices.length > 0) {
        this.bindVAO();
        if (this.indices != void 0 && this.indices.length > 0) {
          this.gl.drawElements(
            this.mode,
            this.indices.length,
            this.gl.UNSIGNED_INT,
            0
          );
        } else {
          this.gl.drawArrays(this.mode, 0, this.vertices.length / 16);
        }
      }
    }
  };
  var Mesh = class extends GraphicsObject {
    // Protected
    vertices;
    constructor(gl, vertices) {
      super(gl);
      this.vertices = vertices;
      this.setVertexData(this.vertices);
    }
    setVertexData(data) {
      this.vertices = data;
      super.setVertexData(data);
    }
    setupVertexAttributePointers() {
      const stride = 8 * 4;
      this.gl.vertexAttribPointer(0, 3, this.gl.FLOAT, false, stride, 0);
      this.gl.enableVertexAttribArray(0);
      this.gl.vertexAttribPointer(1, 3, this.gl.FLOAT, false, stride, 3 * 4);
      this.gl.enableVertexAttribArray(1);
      this.gl.vertexAttribPointer(2, 2, this.gl.FLOAT, false, stride, 6 * 4);
      this.gl.enableVertexAttribArray(2);
    }
    setupInstancedVertexAttributePointers() {
      const stride = 16 * 4;
      this.gl.vertexAttribPointer(3, 4, this.gl.FLOAT, false, stride, 0);
      this.gl.enableVertexAttribArray(3);
      this.gl.vertexAttribDivisor(3, 1);
      this.gl.vertexAttribPointer(4, 4, this.gl.FLOAT, false, stride, 4 * 4);
      this.gl.enableVertexAttribArray(4);
      this.gl.vertexAttribDivisor(4, 1);
      this.gl.vertexAttribPointer(5, 4, this.gl.FLOAT, false, stride, 8 * 4);
      this.gl.enableVertexAttribArray(5);
      this.gl.vertexAttribDivisor(5, 1);
      this.gl.vertexAttribPointer(6, 4, this.gl.FLOAT, false, stride, 12 * 4);
      this.gl.enableVertexAttribArray(6);
      this.gl.vertexAttribDivisor(6, 1);
    }
    getVertices() {
      return this.vertices;
    }
    getVertexPositions() {
      if (this.vertices == void 0) {
        return null;
      }
      let returnArr = new Array();
      for (let i = 0; i < this.vertices.length; i += 8) {
        returnArr.push(
          vec3_exports.fromValues(
            this.vertices[i],
            this.vertices[i + 1],
            this.vertices[i + 2]
          )
        );
      }
      return returnArr;
    }
    getNumVertices() {
      return this.vertices.length / 8;
    }
    draw(shaderProgram) {
      if (this.vertices != void 0 && this.vertices.length > 0) {
        this.bindVAO();
        this.gl.drawArrays(this.gl.TRIANGLES, 0, this.vertices.length / 8);
      }
    }
  };
  var Heightmap = class extends Mesh {
    imageData;
    xResolution;
    zResolution;
    xQuadSize;
    zQuadSize;
    indices;
    constructor(gl) {
      super(gl, null);
      this.xResolution = 0;
      this.zResolution = 0;
      this.createPlane(2, 2, 1, 1);
      this.imageData = null;
    }
    updateVertexData(x, z, values) {
      let offset = z * this.xResolution * 8 + x * 8;
      for (let i = 0; i < values.length; i++) {
        this.vertices[offset + i] = values[i];
      }
    }
    updateVertexHeight(x, z, height) {
      this.vertices[z * this.xResolution * 8 + x * 8 + 1] = height;
    }
    calculateVertexNormal(x, z) {
      if (x < 1 || x > this.xResolution - 2 || z < 1 || z > this.zResolution - 2) {
        return;
      }
      let resultingNormal = vec3_exports.create();
      let middlePos = vec3_exports.fromValues(
        0,
        this.vertices[z * this.xResolution * 8 + x * 8 + 1],
        0
      );
      let offsets = [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1]
      ];
      for (let i = 0; i < 4; i++) {
        let first = i;
        let second = (i + 1) % 4;
        let vertex0 = vec3_exports.fromValues(
          offsets[first][0] * this.xQuadSize,
          this.vertices[(z + offsets[first][1]) * this.xResolution * 8 + (x + offsets[first][0]) * 8 + 1],
          offsets[first][1] * this.zQuadSize
        );
        let vertex2 = vec3_exports.fromValues(
          offsets[second][0] * this.xQuadSize,
          this.vertices[(z + offsets[second][1]) * this.xResolution * 8 + (x + offsets[second][0]) * 8 + 1],
          offsets[second][1] * this.zQuadSize
        );
        let normal = vec3_exports.normalize(
          vec3_exports.create(),
          vec3_exports.cross(
            vec3_exports.create(),
            vec3_exports.subtract(vec3_exports.create(), middlePos, vertex0),
            vec3_exports.subtract(vec3_exports.create(), vertex2, middlePos)
          )
        );
        vec3_exports.add(resultingNormal, resultingNormal, normal);
      }
      vec3_exports.normalize(resultingNormal, resultingNormal);
      for (let i = 0; i < 3; i++) {
        this.vertices[z * this.xResolution * 8 + x * 8 + 3 + i] = resultingNormal[i];
      }
    }
    createPlane(xResolution, zResolution, xQuadSize, zQuadSize) {
      this.xResolution = Math.max(Math.ceil(xResolution), 2);
      this.zResolution = Math.max(Math.ceil(zResolution), 2);
      this.xQuadSize = xQuadSize;
      this.zQuadSize = zQuadSize;
      this.vertices = new Float32Array(
        this.xResolution * this.zResolution * 8
      ).fill(0);
      for (let z = 0; z < this.zResolution; z++) {
        for (let x = 0; x < this.xResolution; x++) {
          this.updateVertexData(x, z, [
            x * xQuadSize,
            0,
            z * zQuadSize,
            0,
            1,
            0,
            x / (this.xResolution - 1),
            z / (this.zResolution - 1)
          ]);
        }
      }
      this.setVertexData(this.vertices);
      this.indices = new Int32Array(
        (this.xResolution - 1) * (this.zResolution - 1) * 6
      ).fill(0);
      for (let z = 0; z < this.zResolution - 1; z++) {
        for (let x = 0; x < this.xResolution - 1; x++) {
          let indicesOffset = z * (this.xResolution - 1) * 6 + x * 6;
          let topLeftIndex = z * this.xResolution + x;
          let bottomLeftIndex = topLeftIndex + this.xResolution;
          if ((z + x) % 2 == 0) {
            this.indices[indicesOffset + 0] = topLeftIndex;
            this.indices[indicesOffset + 1] = bottomLeftIndex;
            this.indices[indicesOffset + 2] = bottomLeftIndex + 1;
            this.indices[indicesOffset + 3] = topLeftIndex;
            this.indices[indicesOffset + 4] = bottomLeftIndex + 1;
            this.indices[indicesOffset + 5] = topLeftIndex + 1;
          } else {
            this.indices[indicesOffset + 0] = topLeftIndex;
            this.indices[indicesOffset + 1] = bottomLeftIndex;
            this.indices[indicesOffset + 2] = topLeftIndex + 1;
            this.indices[indicesOffset + 3] = topLeftIndex + 1;
            this.indices[indicesOffset + 4] = bottomLeftIndex;
            this.indices[indicesOffset + 5] = bottomLeftIndex + 1;
          }
        }
      }
      this.setIndexData(this.indices);
    }
    /**
     *
     * @param texturePath - texture path / URL
     * @param createResolutionFromPixels - if the plane should be recreated using the resolution of the picture
     */
    async readHeightDataFromTexture(texturePath, createResolutionFromPixels = true) {
      let loadImage = function(src) {
        return new Promise((resolve, reject) => {
          let img = new Image();
          img.onload = () => resolve(img);
          img.onerror = reject;
          img.src = src;
        });
      };
      let resizeImage = function(image, newWidth, newHeight) {
        var canvas = document.createElement("canvas");
        var ctx = canvas.getContext("2d");
        canvas.width = newWidth;
        canvas.height = newHeight;
        ctx.drawImage(image, 0, 0, newWidth, newHeight);
        return ctx.getImageData(0, 0, newWidth, newHeight).data;
      };
      let texture = await loadImage(texturePath);
      if (createResolutionFromPixels) {
        this.createPlane(texture.width, texture.height, 1, 1);
      }
      this.imageData = resizeImage(texture, this.xResolution, this.zResolution);
      for (let z = 0; z < this.zResolution; z++) {
        for (let x = 0; x < this.xResolution; x++) {
          this.updateVertexHeight(
            x,
            z,
            this.imageData[x * 4 + z * this.xResolution * 4] / 255
          );
        }
      }
      for (let z = 0; z < this.zResolution; z++) {
        for (let x = 0; x < this.xResolution; x++) {
          this.calculateVertexNormal(x, z);
        }
      }
      this.setVertexData(this.vertices);
    }
    readHeightDataFromHeightArray(heightArray) {
      let counter = 0;
      for (let z = 0; z < this.zResolution && counter < heightArray.length; z++) {
        for (let x = 0; x < this.xResolution && counter < heightArray.length; x++) {
          this.updateVertexHeight(x, z, heightArray[counter++]);
        }
      }
      for (let z = 0; z < this.zResolution; z++) {
        for (let x = 0; x < this.xResolution; x++) {
          this.calculateVertexNormal(x, z);
        }
      }
      this.setVertexData(this.vertices);
    }
    getNormalFromWorldPosition(heightmapTransformMatrix, worldPosition, invertedTransformMatrix) {
      let invertedMatrix;
      if (invertedTransformMatrix != void 0) {
        invertedMatrix = invertedTransformMatrix;
      } else {
        invertedMatrix = mat4_exports.invert(mat4_exports.create(), heightmapTransformMatrix);
      }
      let transformedPos = vec3_exports.transformMat4(
        vec3_exports.create(),
        vec3_exports.fromValues(worldPosition[0], worldPosition[1], worldPosition[2]),
        invertedMatrix
      );
      return this.getNormal(transformedPos[0], transformedPos[2]);
    }
    getHeightFromWorldPosition(heightmapTransformMatrix, worldPosition, invertedTransformMatrix) {
      let invertedMatrix;
      if (invertedTransformMatrix != void 0) {
        invertedMatrix = invertedTransformMatrix;
      } else {
        invertedMatrix = mat4_exports.invert(mat4_exports.create(), heightmapTransformMatrix);
      }
      let transformedPos = vec4_exports.transformMat4(
        vec4_exports.create(),
        vec4_exports.fromValues(
          worldPosition[0],
          worldPosition[1],
          worldPosition[2],
          1
        ),
        invertedTransformMatrix
      );
      let height = this.getHeight(transformedPos[0], transformedPos[2]);
      if (height == null) {
        return null;
      }
      transformedPos[1] = height;
      transformedPos[3] = 1;
      vec4_exports.transformMat4(
        transformedPos,
        transformedPos,
        heightmapTransformMatrix
      );
      return transformedPos[1];
    }
    getHeight(x, z) {
      if (x < 0 || x > this.xResolution * this.xQuadSize || z < 0 || z > this.zResolution * this.zQuadSize) {
        return null;
      }
      let baseX = Math.floor(x / this.xQuadSize);
      let baseZ = Math.floor(z / this.zQuadSize);
      let diffX = x - baseX * this.xQuadSize;
      let diffZ = z - baseZ * this.zQuadSize;
      let topRightHeight = this.imageData[(baseX + 1) * 4 + (baseZ + 0) * this.xResolution * 4] / 255;
      let bottomLeftHeight = this.imageData[(baseX + 0) * 4 + (baseZ + 1) * this.xResolution * 4] / 255;
      let topLeftHeight = this.imageData[(baseX + 0) * 4 + (baseZ + 0) * this.xResolution * 4] / 255;
      let bottomRightHeight = this.imageData[(baseX + 1) * 4 + (baseZ + 1) * this.xResolution * 4] / 255;
      if ((baseZ + baseX) % 2 == 0) {
        if (diffX > diffZ) {
          let kx = topLeftHeight - topRightHeight;
          let kz = bottomRightHeight - topRightHeight;
          diffX = 1 - diffX;
          return topRightHeight + kx * diffX + kz * diffZ;
        } else {
          let kx = bottomRightHeight - bottomLeftHeight;
          let kz = topLeftHeight - bottomLeftHeight;
          diffZ = 1 - diffZ;
          return bottomLeftHeight + kx * diffX + kz * diffZ;
        }
      } else {
        if (diffX < 1 - diffZ) {
          let kx = topRightHeight - topLeftHeight;
          let kz = bottomLeftHeight - topLeftHeight;
          return topLeftHeight + kx * diffX + kz * diffZ;
        } else {
          let kx = bottomLeftHeight - bottomRightHeight;
          let kz = topRightHeight - bottomRightHeight;
          diffX = 1 - diffX;
          diffZ = 1 - diffZ;
          return bottomRightHeight + kx * diffX + kz * diffZ;
        }
      }
    }
    getNormal(x, z) {
      let xCoord = Math.round(x / this.xQuadSize);
      let zCoord = Math.round(z / this.zQuadSize);
      if (xCoord < 0 || xCoord > this.xResolution - 1 || zCoord < 0 || zCoord > this.zResolution - 1) {
        return null;
      }
      let normal = vec3_exports.fromValues(
        this.vertices[zCoord * this.xResolution * 8 + xCoord * 8 + 3],
        this.vertices[zCoord * this.xResolution * 8 + xCoord * 8 + 4],
        this.vertices[zCoord * this.xResolution * 8 + xCoord * 8 + 5]
      );
      return normal;
    }
    getNumVertices() {
      return this.indices.length;
    }
    getVertices() {
      return this.vertices;
    }
    draw(shaderProgram) {
      this.bindVAO();
      this.gl.drawElements(
        this.gl.TRIANGLES,
        this.indices.length,
        this.gl.UNSIGNED_INT,
        0
      );
    }
  };
  var Transform = class {
    parentTransform;
    enabled = true;
    position;
    rotation;
    scale;
    origin;
    matrix;
    normalMatrix;
    constructor() {
      this.parentTransform = null;
      this.position = vec3_exports.create();
      this.rotation = quat_exports.create();
      this.scale = vec3_exports.fromValues(1, 1, 1);
      this.origin = vec3_exports.create();
      this.matrix = mat4_exports.create();
      this.normalMatrix = mat3_exports.create();
    }
    clone(transform) {
      transform.parentTransform = this.parentTransform;
      transform.enabled = this.enabled;
      vec3_exports.copy(transform.position, this.position);
      quat_exports.copy(transform.rotation, this.rotation);
      vec3_exports.copy(transform.scale, this.scale);
      vec3_exports.copy(transform.origin, this.origin);
      mat4_exports.copy(transform.matrix, this.matrix);
      mat3_exports.copy(transform.normalMatrix, this.normalMatrix);
    }
    translate(translation) {
      if (Number.isNaN(translation[0]) || Number.isNaN(translation[1]) || Number.isNaN(translation[2])) {
        return;
      }
      vec3_exports.add(this.position, this.position, translation);
    }
    setTranslation(translation) {
      if (Number.isNaN(translation[0]) || Number.isNaN(translation[1]) || Number.isNaN(translation[2])) {
        return;
      }
      vec3_exports.copy(this.position, translation);
    }
    calculateAnimationMatrix(matrix = this.matrix, identityMatrixFirst = true) {
      if (identityMatrixFirst) {
        mat4_exports.identity(matrix);
      }
      if (this.parentTransform != void 0) {
        this.parentTransform.calculateAnimationMatrix(matrix, false);
      }
      mat4_exports.translate(matrix, matrix, this.position);
      mat4_exports.multiply(matrix, matrix, mat4_exports.fromQuat(mat4_exports.create(), this.rotation));
      mat4_exports.scale(matrix, matrix, this.scale);
    }
    calculateMatrices(matrix = this.matrix, normalMatrix = this.normalMatrix, identityMatrixFirst = true) {
      if (identityMatrixFirst) {
        mat4_exports.identity(matrix);
      }
      if (this.parentTransform != void 0) {
        this.parentTransform.calculateMatrices(matrix, normalMatrix, false);
      }
      mat4_exports.translate(matrix, matrix, this.position);
      mat4_exports.multiply(matrix, matrix, mat4_exports.fromQuat(mat4_exports.create(), this.rotation));
      mat4_exports.scale(matrix, matrix, this.scale);
      mat4_exports.translate(matrix, matrix, vec3_exports.negate(vec3_exports.create(), this.origin));
      mat3_exports.normalFromMat4(normalMatrix, matrix);
    }
  };
  var glTypeToTypedArrayMap = {
    5120: Int8Array,
    // gl.BYTE
    5121: Uint8Array,
    // gl.UNSIGNED_BYTE
    5122: Int16Array,
    // gl.SHORT
    5123: Uint16Array,
    // gl.UNSIGNED_SHORT
    5124: Int32Array,
    // gl.INT
    5125: Uint32Array,
    // gl.UNSIGNED_INT
    5126: Float32Array
    // gl.FLOAT
  };
  var glTypeToByteSize = {
    5120: 1,
    // gl.BYTE
    5121: 1,
    // gl.UNSIGNED_BYTE
    5122: 2,
    // gl.SHORT
    5123: 2,
    // gl.UNSIGNED_SHORT
    5124: 4,
    // gl.INT
    5125: 4,
    // gl.UNSIGNED_INT
    5126: 4
    // gl.FLOAT
  };
  var setPropertyWithoutTypeConversion = function(gltfNode, nodeMemberName, object, objectMemberName) {
    if (!object.hasOwnProperty(objectMemberName)) {
      console.error(
        "Trying to set " + objectMemberName + " on " + object.toString() + ". But object doesn't have property " + objectMemberName
      );
      return false;
    }
    if (gltfNode.hasOwnProperty(nodeMemberName)) {
      object[objectMemberName] = gltfNode[nodeMemberName];
      return true;
    }
    return false;
  };
  var setVec3 = function(gltfNode, nodeMemberName, object, objectMemberName) {
    if (!object.hasOwnProperty(objectMemberName)) {
      console.error(
        "Trying to set " + objectMemberName + " on object, but object doesn't have property " + objectMemberName
      );
      return false;
    }
    if (typeof object[objectMemberName] != typeof vec3_exports) {
      console.error(
        "Trying to set vec3 property " + objectMemberName + " on object, but object member is not vec3"
      );
      return false;
    }
    if (gltfNode.hasOwnProperty(nodeMemberName)) {
      vec3_exports.set(
        object[objectMemberName],
        gltfNode[nodeMemberName][0],
        gltfNode[nodeMemberName][1],
        gltfNode[nodeMemberName][2]
      );
      return true;
    }
    return false;
  };
  var setQuat = function(gltfNode, nodeMemberName, object, objectMemberName) {
    if (!object.hasOwnProperty(objectMemberName)) {
      console.error(
        "Trying to set " + objectMemberName + " on object, but object doesn't have property " + objectMemberName
      );
      return false;
    }
    if (typeof object[objectMemberName] != typeof quat_exports) {
      console.error(
        "Trying to set quat property " + objectMemberName + " on object, but object member is not quat"
      );
      return false;
    }
    if (gltfNode.hasOwnProperty(nodeMemberName)) {
      quat_exports.set(
        object[objectMemberName],
        gltfNode[nodeMemberName][0],
        gltfNode[nodeMemberName][1],
        gltfNode[nodeMemberName][2],
        gltfNode[nodeMemberName][3]
      );
      return true;
    }
    return false;
  };
  var GltfNode = class {
    name = "";
    transform = new Transform();
    children = new Array();
    mesh = -1;
    skin = -1;
    camera = -1;
    // For now I won't care about this. TODO: Implement gltf as a scene graph for whole scenes
    constructor(gltfNode) {
      setPropertyWithoutTypeConversion(gltfNode, "name", this, "name");
      if (!this.setMatrix(gltfNode)) {
        setQuat(gltfNode, "rotation", this.transform, "rotation");
        setVec3(gltfNode, "scale", this.transform, "scale");
        setVec3(gltfNode, "translation", this.transform, "position");
      }
      setPropertyWithoutTypeConversion(gltfNode, "children", this, "children");
      setPropertyWithoutTypeConversion(gltfNode, "mesh", this, "mesh");
      setPropertyWithoutTypeConversion(gltfNode, "skin", this, "skin");
      setPropertyWithoutTypeConversion(gltfNode, "camera", this, "camera");
    }
    setMatrix(gltfNode) {
      if (gltfNode.matrix != void 0 && gltfNode.matrix.length == 16) {
        mat4_exports.set(
          this.transform.matrix,
          gltfNode.matrix[0],
          gltfNode.matrix[1],
          gltfNode.matrix[2],
          gltfNode.matrix[3],
          gltfNode.matrix[4],
          gltfNode.matrix[5],
          gltfNode.matrix[6],
          gltfNode.matrix[7],
          gltfNode.matrix[8],
          gltfNode.matrix[9],
          gltfNode.matrix[10],
          gltfNode.matrix[11],
          gltfNode.matrix[12],
          gltfNode.matrix[13],
          gltfNode.matrix[14],
          gltfNode.matrix[15]
        );
        mat4_exports.getRotation(this.transform.rotation, this.transform.matrix);
        mat4_exports.getScaling(this.transform.scale, this.transform.matrix);
        mat4_exports.getTranslation(this.transform.position, this.transform.matrix);
        return true;
      }
      return false;
    }
    setRotation(gltfNode) {
      if (gltfNode.rotation != void 0) {
        quat_exports.set(
          this.transform.rotation,
          gltfNode.rotation[0],
          gltfNode.rotation[1],
          gltfNode.rotation[2],
          gltfNode.rotation[3]
        );
        return true;
      }
      return false;
    }
  };
  var GltfAccessor = class {
    bufferView = -1;
    componentType = -1;
    count = 0;
    byteOffset = 0;
    type = "";
    max;
    // TODO: figure out if these are needed or if I can just skip them because I can calculate bounds myself.
    min;
    // TODO: figure out if these are needed or if I can just skip them because I can calculate bounds myself.
    constructor(gltfAccessor) {
      setPropertyWithoutTypeConversion(
        gltfAccessor,
        "bufferView",
        this,
        "bufferView"
      );
      setPropertyWithoutTypeConversion(
        gltfAccessor,
        "componentType",
        this,
        "componentType"
      );
      setPropertyWithoutTypeConversion(gltfAccessor, "count", this, "count");
      setPropertyWithoutTypeConversion(
        gltfAccessor,
        "byteOffset",
        this,
        "byteOffset"
      );
      setPropertyWithoutTypeConversion(gltfAccessor, "type", this, "type");
    }
  };
  var GltfBufferView = class {
    buffer = -1;
    byteLength = 0;
    byteOffset = 0;
    byteStride = 0;
    target = -1;
    constructor(gltfBufferView) {
      setPropertyWithoutTypeConversion(gltfBufferView, "buffer", this, "buffer");
      setPropertyWithoutTypeConversion(
        gltfBufferView,
        "byteLength",
        this,
        "byteLength"
      );
      setPropertyWithoutTypeConversion(
        gltfBufferView,
        "byteOffset",
        this,
        "byteOffset"
      );
      setPropertyWithoutTypeConversion(
        gltfBufferView,
        "byteStride",
        this,
        "byteStride"
      );
      setPropertyWithoutTypeConversion(gltfBufferView, "target", this, "target");
    }
  };
  var GltfAttributes = class {
    POSITION = -1;
    NORMAL = -1;
    TEXCOORD_0 = -1;
    JOINTS_0 = -1;
    WEIGHTS_0 = -1;
    constructor(gltfAttribute) {
      setPropertyWithoutTypeConversion(
        gltfAttribute,
        "POSITION",
        this,
        "POSITION"
      );
      setPropertyWithoutTypeConversion(gltfAttribute, "NORMAL", this, "NORMAL");
      setPropertyWithoutTypeConversion(
        gltfAttribute,
        "TEXCOORD_0",
        this,
        "TEXCOORD_0"
      );
      setPropertyWithoutTypeConversion(
        gltfAttribute,
        "JOINTS_0",
        this,
        "JOINTS_0"
      );
      setPropertyWithoutTypeConversion(
        gltfAttribute,
        "WEIGHTS_0",
        this,
        "WEIGHTS_0"
      );
    }
  };
  var GltfPrimitive = class {
    attributes;
    indices = -1;
    material = -1;
    constructor(gltfPrimitive) {
      this.attributes = new GltfAttributes(gltfPrimitive.attributes);
      setPropertyWithoutTypeConversion(gltfPrimitive, "indices", this, "indices");
      setPropertyWithoutTypeConversion(
        gltfPrimitive,
        "material",
        this,
        "material"
      );
    }
  };
  var GltfMesh = class {
    name = "";
    primitives = new Array();
    constructor(gltfMesh) {
      setPropertyWithoutTypeConversion(gltfMesh, "name", this, "name");
      if (gltfMesh.primitives != void 0) {
        for (const primitive of gltfMesh.primitives) {
          this.primitives.push(new GltfPrimitive(primitive));
        }
      }
    }
  };
  var GltfMaterial = class {
    name = "";
    pbrMetallicRoughness = {};
    constructor(gltfMaterial) {
      setPropertyWithoutTypeConversion(gltfMaterial, "name", this, "name");
      setPropertyWithoutTypeConversion(
        gltfMaterial,
        "pbrMetallicRoughness",
        this,
        "pbrMetallicRoughness"
      );
    }
  };
  var GltfImage = class {
    name = "";
    bufferView = -1;
    mimeType = "";
    constructor(gltfImage) {
      setPropertyWithoutTypeConversion(gltfImage, "name", this, "name");
      setPropertyWithoutTypeConversion(
        gltfImage,
        "bufferView",
        this,
        "bufferView"
      );
      setPropertyWithoutTypeConversion(gltfImage, "mimeType", this, "mimeType");
    }
  };
  var GltfSkin = class {
    name = "";
    inverseBindMatrices = -1;
    joints = new Array();
    constructor(gltfSkin) {
      setPropertyWithoutTypeConversion(gltfSkin, "name", this, "name");
      setPropertyWithoutTypeConversion(
        gltfSkin,
        "inverseBindMatrices",
        this,
        "inverseBindMatrices"
      );
      setPropertyWithoutTypeConversion(gltfSkin, "joints", this, "joints");
    }
  };
  var GltfChannel = class {
    sampler = -1;
    target = { node: -1, path: "" };
    constructor(gltfChannel) {
      setPropertyWithoutTypeConversion(gltfChannel, "sampler", this, "sampler");
      setPropertyWithoutTypeConversion(gltfChannel, "target", this, "target");
    }
  };
  var GltfSampler = class {
    input = -1;
    interpolation = "";
    output = -1;
    constructor(gltfSampler) {
      setPropertyWithoutTypeConversion(gltfSampler, "input", this, "input");
      setPropertyWithoutTypeConversion(
        gltfSampler,
        "interpolation",
        this,
        "interpolation"
      );
      setPropertyWithoutTypeConversion(gltfSampler, "output", this, "output");
    }
  };
  var GltfAnimation = class {
    name = "";
    channels = new Array();
    samplers = new Array();
    constructor(gltfAnimation) {
      setPropertyWithoutTypeConversion(gltfAnimation, "name", this, "name");
      if (gltfAnimation.channels != void 0) {
        for (const channel of gltfAnimation.channels) {
          this.channels.push(new GltfChannel(channel));
        }
      }
      if (gltfAnimation.samplers != void 0) {
        for (const sampler of gltfAnimation.samplers) {
          this.samplers.push(new GltfSampler(sampler));
        }
      }
    }
  };
  var GltfObject = class {
    ok;
    gltfJsonContent;
    nodes;
    nodeNameToIndexMap;
    meshToSkinMap;
    meshToNodeMap;
    primitiveToSkinMap;
    primitiveToMeshMap;
    accessors;
    bufferViews;
    materials;
    images;
    meshes;
    skins;
    animations;
    // TODO: Add support for scenes
    // TODO: Go scene->node->mesh and skin combo
    constructor(gltfJsonContent) {
      this.gltfJsonContent = gltfJsonContent;
      this.nodes = new Array();
      this.nodeNameToIndexMap = /* @__PURE__ */ new Map();
      this.meshToSkinMap = /* @__PURE__ */ new Map();
      this.meshToNodeMap = /* @__PURE__ */ new Map();
      this.primitiveToSkinMap = /* @__PURE__ */ new Map();
      this.primitiveToMeshMap = /* @__PURE__ */ new Map();
      this.accessors = new Array();
      this.bufferViews = new Array();
      this.materials = new Array();
      this.images = new Array();
      this.meshes = new Array();
      this.skins = new Array();
      this.animations = new Array();
      this.parse();
    }
    parse() {
      if (this.gltfJsonContent.nodes != void 0) {
        for (const node of this.gltfJsonContent.nodes) {
          let i = this.nodes.push(new GltfNode(node)) - 1;
          if (this.nodes[i].name != "") {
            this.nodeNameToIndexMap.set(this.nodes[i].name, i);
          }
          if (this.nodes[i].mesh >= 0) {
            this.meshToNodeMap.set(this.nodes[i].mesh, i);
            this.meshToSkinMap.set(this.nodes[i].mesh, this.nodes[i].skin);
          }
        }
      }
      if (this.gltfJsonContent.accessors != void 0) {
        for (const accessor of this.gltfJsonContent.accessors) {
          let i = this.accessors.push(new GltfAccessor(accessor)) - 1;
        }
      }
      if (this.gltfJsonContent.bufferViews != void 0) {
        for (const bufferView of this.gltfJsonContent.bufferViews) {
          let i = this.bufferViews.push(new GltfBufferView(bufferView)) - 1;
        }
      }
      if (this.gltfJsonContent.materials != void 0) {
        for (const material of this.gltfJsonContent.materials) {
          let i = this.materials.push(new GltfMaterial(material)) - 1;
        }
      }
      if (this.gltfJsonContent.images != void 0) {
        for (const image of this.gltfJsonContent.images) {
          let i = this.images.push(new GltfImage(image)) - 1;
        }
      }
      if (this.gltfJsonContent.meshes != void 0) {
        let primitiveCounter = 0;
        for (const mesh of this.gltfJsonContent.meshes) {
          let i = this.meshes.push(new GltfMesh(mesh)) - 1;
          for (let primitive of this.meshes[i].primitives) {
            if (this.meshToSkinMap.has(i)) {
              this.primitiveToSkinMap.set(
                primitiveCounter,
                this.meshToSkinMap.get(i)
              );
            }
            this.primitiveToMeshMap.set(primitiveCounter, i);
            primitiveCounter++;
          }
        }
      }
      if (this.gltfJsonContent.skins != void 0) {
        for (const skin of this.gltfJsonContent.skins) {
          let i = this.skins.push(new GltfSkin(skin)) - 1;
        }
      }
      if (this.gltfJsonContent.animations != void 0) {
        for (const animation of this.gltfJsonContent.animations) {
          let i = this.animations.push(new GltfAnimation(animation)) - 1;
        }
      }
      for (const node of this.nodes) {
        if (node.children != void 0) {
          for (let child of node.children) {
            this.nodes[child].transform.parentTransform = node.transform;
          }
        }
      }
      this.ok = true;
      for (const accessor of this.accessors) {
        if (!this.checkBufferAccessorIntegrety(accessor)) {
          this.ok = false;
          break;
        }
      }
    }
    getNumMeshes() {
      return this.meshes.length;
    }
    checkBufferAccessorIntegrety(accessor) {
      const bufferView = this.bufferViews[accessor.bufferView];
      let buffer = bufferView.buffer;
      let offset = bufferView.byteOffset + accessor.byteOffset;
      return this.gltfJsonContent.buffers[buffer].byteLength >= bufferView.byteLength - offset;
    }
    getBufferInfoForAccessor(accessor) {
      const bufferView = this.bufferViews[accessor.bufferView];
      let buffer = bufferView.buffer;
      let offset = bufferView.byteOffset + accessor.byteOffset;
      let stride = bufferView.byteStride / glTypeToByteSize[accessor.componentType];
      let length62 = (bufferView.byteLength - accessor.byteOffset) / glTypeToByteSize[accessor.componentType];
      return {
        buffer,
        stride,
        data: new glTypeToTypedArrayMap[accessor.componentType](
          this.gltfJsonContent.buffers[buffer],
          offset,
          length62
        )
      };
    }
    getBufferInfoFromAttribute(primitive, attribute) {
      if (primitive.attributes[attribute] < 0) {
        return null;
      }
      return this.getBufferInfoForAccessor(
        this.accessors[primitive.attributes[attribute]]
      );
    }
    getImageData(imageIndex) {
      if (imageIndex >= this.images.length) {
        return null;
      }
      if (this.images[imageIndex].bufferView < 0 || this.images[imageIndex].bufferView >= this.bufferViews.length) {
        return null;
      }
      const bufferView = this.bufferViews[this.images[imageIndex].bufferView];
      if (bufferView.buffer >= this.gltfJsonContent.buffers.length) {
        return null;
      }
      const slice = this.gltfJsonContent.buffers[bufferView.buffer].slice(
        bufferView.byteOffset,
        bufferView.byteOffset + bufferView.byteLength
      );
      return slice;
    }
    getBufferData(meshIdx) {
      if (meshIdx >= this.meshes.length) {
        return null;
      }
      if (this.meshes[meshIdx].primitives == void 0 && this.meshes[meshIdx].primitives.length == 0) {
        return null;
      }
      let buffers = new Array();
      for (const primitive of this.meshes[meshIdx].primitives) {
        let numberOfVertices = 0;
        let numberOfIndices = 0;
        let attributesIndices = [];
        if (primitive.attributes.POSITION >= 0) {
          attributesIndices.push(primitive.attributes.POSITION);
        }
        if (primitive.attributes.NORMAL >= 0) {
          attributesIndices.push(primitive.attributes.NORMAL);
        }
        if (primitive.attributes.TEXCOORD_0 >= 0) {
          attributesIndices.push(primitive.attributes.TEXCOORD_0);
        }
        if (primitive.attributes.JOINTS_0 >= 0) {
          attributesIndices.push(primitive.attributes.JOINTS_0);
        }
        if (primitive.attributes.WEIGHTS_0 >= 0) {
          attributesIndices.push(primitive.attributes.WEIGHTS_0);
        }
        if (attributesIndices.length == 0) {
          continue;
        }
        let count = this.accessors[attributesIndices[0]].count;
        for (let i = 1; i < attributesIndices.length; i++) {
          if (this.accessors[attributesIndices[i]].count != count) {
            count = -1;
            break;
          }
        }
        if (count < 0) {
          continue;
        }
        numberOfVertices = count;
        let bufferIndex = buffers.push({
          vertexData: new Float32Array(numberOfVertices * 16),
          indexData: null
        }) - 1;
        let positionsBufferInfo = this.getBufferInfoFromAttribute(
          primitive,
          "POSITION"
        );
        let normalBufferInfo = this.getBufferInfoFromAttribute(
          primitive,
          "NORMAL"
        );
        let texCoordsBufferInfo = this.getBufferInfoFromAttribute(
          primitive,
          "TEXCOORD_0"
        );
        let weightsBufferInfo = this.getBufferInfoFromAttribute(
          primitive,
          "WEIGHTS_0"
        );
        let jointsBufferInfo = this.getBufferInfoFromAttribute(
          primitive,
          "JOINTS_0"
        );
        for (let i = 0; i < numberOfVertices; i++) {
          let o = 0;
          let stride = 3;
          for (let j = 0; j < stride; j++) {
            if (positionsBufferInfo == void 0) {
              buffers[bufferIndex].vertexData[i * 16 + o] = 0;
            } else {
              buffers[bufferIndex].vertexData[i * 16 + o] = positionsBufferInfo.data[i * Math.max(stride, positionsBufferInfo.stride) + j];
            }
            o++;
          }
          stride = 3;
          for (let j = 0; j < stride; j++) {
            if (normalBufferInfo == void 0) {
              buffers[bufferIndex].vertexData[i * 16 + o] = 1;
            } else {
              buffers[bufferIndex].vertexData[i * 16 + o] = normalBufferInfo.data[i * Math.max(stride, normalBufferInfo.stride) + j];
            }
            o++;
          }
          stride = 2;
          for (let j = 0; j < stride; j++) {
            if (texCoordsBufferInfo == void 0) {
              buffers[bufferIndex].vertexData[i * 16 + o] = 0;
            } else {
              buffers[bufferIndex].vertexData[i * 16 + o] = Math.abs(
                j - texCoordsBufferInfo.data[i * Math.max(stride, texCoordsBufferInfo.stride) + j]
              );
            }
            o++;
          }
          stride = 4;
          for (let j = 0; j < stride; j++) {
            if (weightsBufferInfo == void 0) {
              buffers[bufferIndex].vertexData[i * 16 + o] = 1;
            } else {
              buffers[bufferIndex].vertexData[i * 16 + o] = weightsBufferInfo.data[i * Math.max(stride, weightsBufferInfo.stride) + j];
            }
            o++;
          }
          stride = 4;
          for (let j = 0; j < stride; j++) {
            if (jointsBufferInfo == void 0) {
              buffers[bufferIndex].vertexData[i * 16 + o] = 0;
            } else {
              buffers[bufferIndex].vertexData[i * 16 + o] = jointsBufferInfo.data[i * Math.max(stride, jointsBufferInfo.stride) + j];
            }
            o++;
          }
        }
        if (primitive.indices < 0) {
          continue;
        }
        numberOfIndices += this.accessors[primitive.indices].count;
        buffers[bufferIndex].indexData = new Int32Array(numberOfIndices);
        let indicesBufferInfo = this.getBufferInfoForAccessor(
          this.accessors[primitive.indices]
        );
        for (let i = 0; i < numberOfIndices; i++) {
          buffers[bufferIndex].indexData[i] = indicesBufferInfo.data[i * (1 + indicesBufferInfo.stride)];
        }
      }
      return buffers;
    }
    getBindPose(skinIdx) {
      if (skinIdx >= this.skins.length) {
        return [mat4_exports.create()];
      }
      let inverseBindMatricesBufferInfo = this.getBufferInfoForAccessor(
        this.accessors[this.skins[skinIdx].inverseBindMatrices]
      );
      let inverseBindMatrices = new Array();
      let ibd = inverseBindMatricesBufferInfo.data;
      for (let i = 0; i < ibd.length; i += 16) {
        let offset = i * Math.max(1, inverseBindMatricesBufferInfo.stride);
        inverseBindMatrices.unshift(
          mat4_exports.fromValues(
            ibd[offset + 0],
            ibd[offset + 1],
            ibd[offset + 2],
            ibd[offset + 3],
            ibd[offset + 4],
            ibd[offset + 5],
            ibd[offset + 6],
            ibd[offset + 7],
            ibd[offset + 8],
            ibd[offset + 9],
            ibd[offset + 10],
            ibd[offset + 11],
            ibd[offset + 12],
            ibd[offset + 13],
            ibd[offset + 14],
            ibd[offset + 15]
          )
        );
      }
      return inverseBindMatrices;
    }
    getBoneMatrices(skinIdx) {
      let boneMatrices = new Array();
      if (this.skins.length == 0) {
        boneMatrices.push(mat4_exports.create());
      }
      for (const node of this.nodes) {
        node.transform.calculateAnimationMatrix();
      }
      if (skinIdx >= this.skins.length) {
        return boneMatrices;
      }
      for (const joint of this.skins[skinIdx].joints) {
        boneMatrices.unshift(this.nodes[joint].transform.matrix);
      }
      return boneMatrices;
    }
    getNumAnimations() {
      return this.animations.length;
    }
    animate(animationIdx, time) {
      if (animationIdx >= this.animations.length) {
        return;
      }
      let timelineIndex = 0;
      const animation = this.animations[animationIdx];
      let timelinesMap = /* @__PURE__ */ new Map();
      for (const channel of animation.channels) {
        if (timelinesMap.has(animation.samplers[channel.sampler].input)) {
          continue;
        }
        let inputBufferInfo = this.getBufferInfoForAccessor(
          this.accessors[animation.samplers[channel.sampler].input]
        );
        let timeline = new Array();
        for (let i = 0; i < inputBufferInfo.data.length; i += Math.max(1, inputBufferInfo.stride)) {
          timeline.push(inputBufferInfo.data[i]);
        }
        timelinesMap.set(animation.samplers[channel.sampler].input, timeline);
      }
      let timelineIndexMap = /* @__PURE__ */ new Map();
      timelinesMap.forEach((value, key) => {
        let max42 = -Infinity;
        let min42 = Infinity;
        value.forEach((value2) => {
          max42 = Math.max(value2, max42);
          min42 = Math.min(value2, min42);
        });
        let timeModolo = min42 + time % (max42 - min42);
        for (let i = 0; i < value.length; i++) {
          if (timeModolo > value[i]) {
            timelineIndex = i;
          } else {
            break;
          }
        }
        timelineIndexMap.set(key, timelineIndex);
      });
      for (const channel of animation.channels) {
        let outputBufferInfo = this.getBufferInfoForAccessor(
          this.accessors[animation.samplers[channel.sampler].output]
        );
        const idx = timelineIndexMap.get(
          animation.samplers[channel.sampler].input
        );
        if (channel.target.path == "translation") {
          let translationIndex = idx * Math.max(3, outputBufferInfo.stride);
          vec3_exports.set(
            this.nodes[channel.target.node].transform.position,
            outputBufferInfo.data[translationIndex],
            outputBufferInfo.data[translationIndex + 1],
            outputBufferInfo.data[translationIndex + 2]
          );
        }
        if (channel.target.path == "rotation") {
          let rotationIndex = idx * Math.max(4, outputBufferInfo.stride);
          quat_exports.set(
            this.nodes[channel.target.node].transform.rotation,
            outputBufferInfo.data[rotationIndex],
            outputBufferInfo.data[rotationIndex + 1],
            outputBufferInfo.data[rotationIndex + 2],
            outputBufferInfo.data[rotationIndex + 3]
          );
        }
        if (channel.target.path == "scale") {
          let scaleIndex = idx * Math.max(3, outputBufferInfo.stride);
          vec3_exports.set(
            this.nodes[channel.target.node].transform.scale,
            outputBufferInfo.data[scaleIndex],
            outputBufferInfo.data[scaleIndex + 1],
            outputBufferInfo.data[scaleIndex + 2]
          );
        }
      }
      return timelineIndex;
    }
  };
  var MeshStore = class {
    renderer;
    meshMap;
    animatedMeshMap;
    heightmapMap;
    textureStore;
    constructor(renderer, textureStore) {
      this.renderer = renderer;
      this.meshMap = /* @__PURE__ */ new Map();
      this.animatedMeshMap = /* @__PURE__ */ new Map();
      this.heightmapMap = /* @__PURE__ */ new Map();
      this.textureStore = textureStore;
    }
    /**
     * This function will load all meshes in paths. Invalid paths will result in an error in the console, but won't break functionality.
     * @param paths Array of strings containing the paths to load
     * @param progress Object with member loaded which will reflect how many meshes has currently been loaded
     * @returns Promise<void> that resolves when all meshes has been loaded
     */
    async loadMeshes(paths, progress2) {
      return new Promise((resolve, rejects) => {
        progress2.loaded = 0;
        if (paths.length == 0) {
          resolve();
        }
        let loaded = () => {
          progress2.loaded++;
          if (progress2.loaded == paths.length) {
            resolve();
          }
        };
        for (let path of paths) {
          if (path.endsWith("gltf") || path.endsWith("glb")) {
            this.loadAmimatedMesh(path).then((mesh) => {
              this.animatedMeshMap.set(path, mesh);
              loaded();
            });
          } else if (path.endsWith("png") || path.endsWith("jpg") || path.endsWith("jpeg")) {
            this.loadHightmap(path).then((heightmap) => {
              this.heightmapMap.set(path, heightmap);
              loaded();
            });
          } else {
            this.loadMesh(path).then((mesh) => {
              this.meshMap.set(path, mesh);
              loaded();
            });
          }
        }
      });
    }
    async loadMesh(path) {
      return new Promise(async (resolve, reject) => {
        let newlyCreatedMesh = new Mesh(this.renderer.gl, null);
        let data = await this.parseObjContent(path);
        newlyCreatedMesh.setVertexData(data);
        resolve(newlyCreatedMesh);
      });
    }
    async loadHightmap(path, useTextureSizeForResolution = true, x = 2, y = 2, sizePerX = 1, sizePerY = 1) {
      return new Promise(async (resolve, reject) => {
        let newHeightmap = new Heightmap(this.renderer.gl);
        if (!useTextureSizeForResolution) {
          newHeightmap.createPlane(x, y, sizePerX, sizePerY);
        }
        await newHeightmap.readHeightDataFromTexture(
          path,
          useTextureSizeForResolution
        );
        resolve(newHeightmap);
      });
    }
    async loadAmimatedMesh(path) {
      return new Promise(async (resolve, reject) => {
        const gltfObject = await this.parseGltfContent(path);
        let newlyCreatedMesh = {
          gos: [],
          gltfObject,
          diffuseTextures: []
        };
        if (!gltfObject.ok || gltfObject.getNumMeshes() == 0) {
          console.error(
            "glTF file " + path + " couldn't load one or more binary files"
          );
          reject("glTF file " + path + " couldn't load one or more binary files");
        }
        for (let meshIdx = 0; meshIdx < gltfObject.meshes.length; meshIdx++) {
          const data = gltfObject.getBufferData(meshIdx);
          for (const primitive of data) {
            const index = newlyCreatedMesh.gos.push(
              new AnimatedMesh(this.renderer.gl, primitive.vertexData)
            ) - 1;
            if (primitive.indexData.length > 0) {
              newlyCreatedMesh.gos[index].setIndexData(primitive.indexData);
            }
          }
          for (const primitive of gltfObject.meshes[meshIdx].primitives) {
            if (primitive.material < gltfObject.materials.length) {
              if (gltfObject.materials[primitive.material].pbrMetallicRoughness != void 0 && gltfObject.materials[primitive.material].pbrMetallicRoughness.baseColorFactor != void 0) {
                const baseColorFactor = gltfObject.materials[primitive.material].pbrMetallicRoughness.baseColorFactor;
                if (baseColorFactor.length == 3) {
                  newlyCreatedMesh.diffuseTextures.push(
                    this.textureStore.getTexture(
                      "CSS:rgb(" + 255 * baseColorFactor[0] + "," + 255 * baseColorFactor[1] + "," + 255 * baseColorFactor[2] + ")"
                    )
                  );
                } else if (baseColorFactor.length == 4) {
                  newlyCreatedMesh.diffuseTextures.push(
                    this.textureStore.getTexture(
                      "CSS:rgba(" + 255 * baseColorFactor[0] + "," + 255 * baseColorFactor[1] + "," + 255 * baseColorFactor[2] + "," + baseColorFactor[3] + ")"
                    )
                  );
                }
              }
            }
          }
        }
        for (let imageIndex = 0; imageIndex < newlyCreatedMesh.gltfObject.images.length; imageIndex++) {
          let content = newlyCreatedMesh.gltfObject.getImageData(imageIndex);
          if (content == void 0) {
            continue;
          }
          let texture = new Texture(this.renderer.gl);
          texture.loadFromFileContent(
            newlyCreatedMesh.gltfObject.images[imageIndex].mimeType,
            content
          );
          if (newlyCreatedMesh.gltfObject.images[imageIndex].name != void 0 && newlyCreatedMesh.gltfObject.images[imageIndex].name != "") {
            this.textureStore.setTexture(
              newlyCreatedMesh.gltfObject.images[imageIndex].name,
              texture
            );
          } else {
            this.textureStore.setTexture(path + "/" + imageIndex, texture);
          }
        }
        resolve(newlyCreatedMesh);
      });
    }
    getMesh(path) {
      let mesh = this.meshMap.get(path);
      if (mesh) {
        return mesh;
      }
      throw Error("Model retrieved before loaded: " + path);
    }
    getHeightmap(path) {
      let heightmap = this.heightmapMap.get(path);
      if (heightmap) {
        return heightmap;
      }
      throw Error("Heightmap retrieved before loaded: " + path);
    }
    getAnimatedMesh(path) {
      let mesh = this.animatedMeshMap.get(path);
      if (mesh) {
        return mesh;
      }
      throw Error("Mesh retrieved before loaded: " + path);
    }
    async parseObjContent(meshPath) {
      const response = await fetch(meshPath);
      const objContent = await response.text();
      let lines = objContent.split("\r\n");
      if (lines.length == 1) {
        lines = objContent.split("\n");
      }
      let vertexPositions = new Array();
      let vertexTexCoords = new Array();
      let vertexNormals = new Array();
      let vertices = new Array();
      let mtls = /* @__PURE__ */ new Map();
      let usingMtl = "";
      for (let line of lines) {
        line = line.trim();
        if (line.startsWith("mtllib")) {
          const mtlName = line.split(/\s+/).filter((element) => {
            return element != "mtllib";
          });
          if (mtlName.length == 1) {
            let mtlPath = meshPath.substring(0, meshPath.lastIndexOf("/") + 1) + mtlName;
            try {
              const mtlResponse = await fetch(mtlPath);
              if (mtlResponse.ok) {
                const mtlContent = await mtlResponse.text();
                let lastMtl = "";
                let index = 0;
                let mtlLines = mtlContent.split("\r\n");
                if (mtlLines.length == 1) {
                  mtlLines = mtlContent.split("\n");
                }
                for (const row of mtlLines) {
                  if (row.startsWith("newmtl")) {
                    let splitRow = row.split(/\s+/);
                    if (splitRow.length > 1) {
                      lastMtl = splitRow[1];
                      mtls.set(lastMtl, {
                        diffuseColor: vec3_exports.create(),
                        specularColor: vec3_exports.create(),
                        emissionColor: vec3_exports.create(),
                        dissolve: 1,
                        mapDiffuse: "",
                        spriteIndex: index
                      });
                      index++;
                    }
                  } else if (row.startsWith("Kd") && lastMtl != "") {
                    const colorValues = row.split(/\s+/).filter((element) => {
                      return element != "Kd";
                    });
                    if (colorValues.length > 2) {
                      vec3_exports.set(
                        mtls.get(lastMtl).diffuseColor,
                        parseFloat(colorValues[0]),
                        parseFloat(colorValues[1]),
                        parseFloat(colorValues[2])
                      );
                    }
                  } else if (row.startsWith("Ks") && lastMtl != "") {
                    const colorValues = row.split(/\s+/).filter((element) => {
                      return element != "Ks";
                    });
                    if (colorValues.length > 2) {
                      vec3_exports.set(
                        mtls.get(lastMtl).specularColor,
                        parseFloat(colorValues[0]),
                        parseFloat(colorValues[1]),
                        parseFloat(colorValues[2])
                      );
                    }
                  } else if (row.startsWith("Ke") && lastMtl != "") {
                    const colorValues = row.split(/\s+/).filter((element) => {
                      return element != "Ke";
                    });
                    if (colorValues.length > 2) {
                      vec3_exports.set(
                        mtls.get(lastMtl).emissionColor,
                        parseFloat(colorValues[0]),
                        parseFloat(colorValues[1]),
                        parseFloat(colorValues[2])
                      );
                    }
                  } else if (row.startsWith("d") && lastMtl != "") {
                    const colorValues = row.split(/\s+/).filter((element) => {
                      return element != "d";
                    });
                    if (colorValues.length > 0) {
                      mtls.get(lastMtl).dissolve = parseFloat(colorValues[0]);
                    }
                  } else if (row.startsWith("map_Kd") && lastMtl != "") {
                    const mapName = row.split(/\s+/)[row.split(/\s+/).length - 1];
                    if (mapName.length > 0) {
                      mtls.get(lastMtl).mapDiffuse = mapName;
                    }
                  }
                }
                let diffuseTextureData = new Uint8Array(index * 4);
                for (let mtl of mtls) {
                  diffuseTextureData[mtl[1].spriteIndex * 4 + 0] = mtl[1].diffuseColor[0] * 255;
                  diffuseTextureData[mtl[1].spriteIndex * 4 + 1] = mtl[1].diffuseColor[1] * 255;
                  diffuseTextureData[mtl[1].spriteIndex * 4 + 2] = mtl[1].diffuseColor[2] * 255;
                  diffuseTextureData[mtl[1].spriteIndex * 4 + 3] = mtl[1].dissolve * 255;
                }
                let tempTexture = new Texture(this.renderer.gl, false);
                tempTexture.setTextureData(diffuseTextureData, index, 1);
                this.textureStore.setTexture(mtlPath, tempTexture);
                let specularTextureData = new Uint8Array(index * 4);
                for (let mtl of mtls) {
                  specularTextureData[mtl[1].spriteIndex * 4 + 0] = mtl[1].specularColor[0] * 255;
                  specularTextureData[mtl[1].spriteIndex * 4 + 1] = mtl[1].specularColor[1] * 255;
                  specularTextureData[mtl[1].spriteIndex * 4 + 2] = mtl[1].specularColor[2] * 255;
                  specularTextureData[mtl[1].spriteIndex * 4 + 3] = 255;
                }
                tempTexture = new Texture(this.renderer.gl, false);
                tempTexture.setTextureData(specularTextureData, index, 1);
                this.textureStore.setTexture(
                  mtlPath.substring(0, mtlPath.length - 4) + "_spec.mtl",
                  tempTexture
                );
                let emissionTextureData = new Uint8Array(index * 4);
                for (let mtl of mtls) {
                  emissionTextureData[mtl[1].spriteIndex * 4 + 0] = mtl[1].emissionColor[0] * 255;
                  emissionTextureData[mtl[1].spriteIndex * 4 + 1] = mtl[1].emissionColor[1] * 255;
                  emissionTextureData[mtl[1].spriteIndex * 4 + 2] = mtl[1].emissionColor[2] * 255;
                  emissionTextureData[mtl[1].spriteIndex * 4 + 3] = 255;
                }
                tempTexture = new Texture(this.renderer.gl, false);
                tempTexture.setTextureData(emissionTextureData, index, 1);
                this.textureStore.setTexture(
                  mtlPath.substring(0, mtlPath.length - 4) + "_emission.mtl",
                  tempTexture
                );
              }
            } catch (e) {
            }
          }
        } else if (line.startsWith("usemtl") && mtls.size > 0) {
          usingMtl = line.split(/\s+/)[1];
        } else if (line.startsWith("vt")) {
          const coords = line.split(/\s+/).filter((element) => {
            return element != "vt";
          });
          vertexTexCoords.push(
            vec2_exports.fromValues(parseFloat(coords[0]), parseFloat(coords[1]))
          );
        } else if (line.startsWith("vn")) {
          const coords = line.split(/\s+/).filter((element) => {
            return element != "vn";
          });
          vertexNormals.push(
            vec3_exports.fromValues(
              parseFloat(coords[0]),
              parseFloat(coords[1]),
              parseFloat(coords[2])
            )
          );
        } else if (line.startsWith("v")) {
          const coords = line.split(/\s+/).filter((element) => {
            return element != "v";
          });
          vertexPositions.push(
            vec3_exports.fromValues(
              parseFloat(coords[0]),
              parseFloat(coords[1]),
              parseFloat(coords[2])
            )
          );
        } else if (line.startsWith("f")) {
          const coords = line.split(/\s+/).filter((element) => {
            return element != "f";
          });
          for (let i = 0; i < coords.length - 2; i++) {
            for (let j = 0; j < 3; j++) {
              let index = j == 0 ? 0 : i + j;
              const indices4 = coords[index].split("/");
              const last = vertices.push({
                posIndex: NaN,
                texCoordIndex: NaN,
                normalIndex: NaN,
                mtlIndex: NaN
              });
              if (indices4.length > 0) {
                vertices[last - 1].posIndex = parseInt(indices4[0]) - 1;
              }
              if (indices4.length > 1) {
                vertices[last - 1].texCoordIndex = parseInt(indices4[1]) - 1;
              }
              if (indices4.length > 2) {
                vertices[last - 1].normalIndex = parseInt(indices4[2]) - 1;
              }
              if (usingMtl != "") {
                const mtl = mtls.get(usingMtl);
                if (mtl != void 0) {
                  if (mtl.mapDiffuse == "") {
                    vertices[last - 1].mtlIndex = mtl.spriteIndex;
                  }
                } else {
                  console.warn("usemtl " + usingMtl + ", there is no such mtl");
                }
              }
            }
          }
        } else if (line.startsWith("#")) {
        } else if (line.length > 0) {
        }
      }
      let returnArr = new Float32Array(vertices.length * 8);
      for (let i = 0; i < vertices.length; i++) {
        if (!isNaN(vertices[i].posIndex)) {
          returnArr[i * 8] = vertexPositions[vertices[i].posIndex][0];
          returnArr[i * 8 + 1] = vertexPositions[vertices[i].posIndex][1];
          returnArr[i * 8 + 2] = vertexPositions[vertices[i].posIndex][2];
        } else {
          returnArr[i * 8] = 0;
          returnArr[i * 8 + 1] = 0;
          returnArr[i * 8 + 2] = 0;
        }
        if (!isNaN(vertices[i].normalIndex)) {
          returnArr[i * 8 + 3] = vertexNormals[vertices[i].normalIndex][0];
          returnArr[i * 8 + 4] = vertexNormals[vertices[i].normalIndex][1];
          returnArr[i * 8 + 5] = vertexNormals[vertices[i].normalIndex][2];
        } else {
          returnArr[i * 8 + 3] = 1;
          returnArr[i * 8 + 4] = 0;
          returnArr[i * 8 + 5] = 0;
        }
        if (!isNaN(vertices[i].mtlIndex)) {
          returnArr[i * 8 + 6] = vertices[i].mtlIndex / mtls.size + 0.5 / mtls.size;
          returnArr[i * 8 + 7] = 0.5;
        } else if (!isNaN(vertices[i].texCoordIndex)) {
          returnArr[i * 8 + 6] = vertexTexCoords[vertices[i].texCoordIndex][0];
          returnArr[i * 8 + 7] = vertexTexCoords[vertices[i].texCoordIndex][1];
        } else {
          returnArr[i * 8 + 6] = 0;
          returnArr[i * 8 + 7] = 0;
        }
      }
      return returnArr;
    }
    async parseGltfContent(meshPath) {
      const response = await fetch(meshPath);
      let gltfContent;
      if (meshPath.endsWith("glb")) {
        const arrayBuffer = await (await fetch(meshPath)).arrayBuffer();
        const decoder = new TextDecoder("utf-8");
        const magic = decoder.decode(arrayBuffer.slice(0, 4));
        if (magic != "glTF") {
          return null;
        }
        const version = new Int32Array(arrayBuffer.slice(4, 8))[0];
        const length62 = new Int32Array(arrayBuffer.slice(8, 12))[0];
        let offset = 12;
        let bufferCounter = 0;
        while (offset < arrayBuffer.byteLength) {
          const chunkLength = new Int32Array(
            arrayBuffer.slice(offset, offset + 4)
          )[0];
          const chunkType = decoder.decode(
            arrayBuffer.slice(offset + 4, offset + 8)
          );
          offset += 8;
          if (chunkType.startsWith("JSON")) {
            const jsonString = decoder.decode(
              arrayBuffer.slice(offset, offset + chunkLength)
            );
            try {
              gltfContent = JSON.parse(jsonString);
            } catch (e) {
              console.warn(
                "JSON parse error when parsing " + meshPath + ": " + e.message
              );
              return null;
            }
          } else if (chunkType.startsWith("BIN")) {
            if (gltfContent.buffers == void 0) {
              console.warn(
                "Parsing glb chunk of type bin before json chunk in file " + meshPath
              );
              return null;
            }
            gltfContent.buffers[bufferCounter] = arrayBuffer.slice(
              offset,
              offset + chunkLength
            );
            bufferCounter++;
          }
          offset += chunkLength;
        }
      } else if (meshPath.endsWith("gltf")) {
        gltfContent = await response.json();
        const baseURL = new URL(meshPath, location.href);
        gltfContent.buffers = await Promise.all(
          gltfContent.buffers.map(async (buffer) => {
            const url = new URL(buffer.uri, baseURL.href);
            const binResponse = await fetch(url);
            return await binResponse.arrayBuffer();
          })
        );
      }
      return new GltfObject(gltfContent);
    }
  };
  var CubeMap = class extends Texture {
    sidesLoaded;
    constructor(gl, useMipMap = true, internalFormat = gl.RGBA, format = gl.RGBA, dataStorageType = gl.UNSIGNED_BYTE, textureTarget = gl.TEXTURE_CUBE_MAP) {
      super(
        gl,
        useMipMap,
        internalFormat,
        format,
        dataStorageType,
        textureTarget
      );
      this.setTexParameterI(this.gl.TEXTURE_WRAP_R, gl.REPEAT);
      this.sidesLoaded = 0;
    }
    /**
     *
     * @param data - the data to set for the texture
     * @param width - width of the texture
     * @param height - height of the texture
     * @param face - cubemap face to set, leave empty to set data for all faces
     */
    setTextureData(data, width, height, face) {
      this.width = width;
      this.height = height;
      this.gl.bindTexture(this.textureTarget, this.texture);
      if (face == void 0) {
        for (let i = 0; i < 6; i++) {
          this.gl.texImage2D(
            this.gl.TEXTURE_CUBE_MAP_POSITIVE_X + i,
            0,
            this.internalFormat,
            this.width,
            this.height,
            0,
            this.format,
            this.dataStorageType,
            data
          );
        }
      } else {
        this.gl.texImage2D(
          face,
          0,
          this.internalFormat,
          this.width,
          this.height,
          0,
          this.format,
          this.dataStorageType,
          data
        );
      }
      this.gl.bindTexture(this.textureTarget, null);
    }
    loadCubemap(URLs) {
      for (let i = 0; i < URLs.length; i++) {
        let image = new Image();
        image.crossOrigin = "";
        image.src = URLs[i];
        let self2 = this;
        image.addEventListener("load", function() {
          self2.width = image.width;
          self2.height = image.height;
          self2.gl.bindTexture(self2.textureTarget, self2.texture);
          self2.gl.texImage2D(
            self2.gl.TEXTURE_CUBE_MAP_POSITIVE_X + i,
            0,
            self2.internalFormat,
            self2.format,
            self2.dataStorageType,
            image
          );
          self2.sidesLoaded++;
          if (self2.sidesLoaded >= 6) {
            self2.loadedFromFile = true;
            if (self2.useMipMap) {
              self2.gl.generateMipmap(self2.textureTarget);
              self2.gl.texParameteri(
                self2.textureTarget,
                self2.gl.TEXTURE_MIN_FILTER,
                self2.gl.LINEAR_MIPMAP_LINEAR
              );
            }
          }
        });
      }
    }
  };
  var TextureStore = class {
    renderer;
    textures;
    cubeMaps;
    constructor(renderer) {
      this.renderer = renderer;
      this.textures = /* @__PURE__ */ new Map();
      this.cubeMaps = /* @__PURE__ */ new Map();
    }
    setTexture(path, texture) {
      this.textures.set(path, texture);
    }
    getTexture(path) {
      let tex = this.textures.get(path);
      if (tex) {
        return tex;
      }
      let newTexture = new Texture(this.renderer.gl);
      const CSSPrefix = "CSS:";
      if (path.startsWith(CSSPrefix)) {
        newTexture.createFromCSSColorValue(path.substring(CSSPrefix.length));
      } else {
        newTexture.loadFromFile(path);
      }
      this.textures.set(path, newTexture);
      return newTexture;
    }
    getCubeMap(path) {
      let cubeMap = this.cubeMaps.get(path);
      if (cubeMap) {
        return cubeMap;
      }
      let newCubeMap = new CubeMap(this.renderer.gl);
      newCubeMap.loadCubemap([
        path + "/right.png",
        path + "/left.png",
        path + "/bottom.png",
        path + "/top.png",
        path + "/front.png",
        path + "/back.png"
      ]);
      this.cubeMaps.set(path, newCubeMap);
      return newCubeMap;
    }
  };
  var pointLightsToAllocate = 10;
  var pointShadowsToAllocate = 4;
  var RendererBase = class {
    // public
    clearColour;
    domElement;
    textureStore;
    meshStore;
    // Internal (possibly supersampled) resolution. All full screen framebuffers
    // and viewports before the final blit use these.
    width;
    height;
    // Display resolution, in CSS pixels. The canvas is laid out at this size and
    // the final blit targets it.
    displayWidth;
    displayHeight;
    ssaaFactor;
    gl;
    constructor() {
      this.initGL();
      this.ssaaFactor = 1;
      this.displayWidth = 100;
      this.displayHeight = 100;
      this.width = 100;
      this.height = 100;
      this.textureStore = new TextureStore(this);
      this.meshStore = new MeshStore(this, this.textureStore);
    }
    initGL() {
      this.domElement = document.createElement("canvas");
      this.gl = this.domElement.getContext("webgl2", { antialias: false });
      if (!this.gl.getExtension("EXT_color_buffer_float")) {
        alert(
          "Rendering to floating point textures is not supported on this platform"
        );
      }
      if (!this.gl) {
        console.log("Failed to get rendering context for WebGL");
        return;
      }
      this.clearColour = { r: 0, g: 0, b: 0, a: 1 };
      this.gl.clearColor(
        this.clearColour.r,
        this.clearColour.g,
        this.clearColour.b,
        this.clearColour.a
      );
      pointShadowsToAllocate = Math.min(
        pointShadowsToAllocate,
        this.gl.getParameter(this.gl.MAX_TEXTURE_IMAGE_UNITS) - 5
      );
      this.gl.enable(this.gl.DEPTH_TEST);
      this.gl.disable(this.gl.BLEND);
      this.gl.cullFace(this.gl.BACK);
      this.gl.enable(this.gl.CULL_FACE);
    }
    /**
     * Set the display size, in CSS pixels. The internal rendering resolution is
     * this multiplied by the current SSAA factor.
     */
    setSize(x, y, updateStyle = false) {
      this.displayWidth = x;
      this.displayHeight = y;
      this.width = Math.max(1, Math.round(x * this.ssaaFactor));
      this.height = Math.max(1, Math.round(y * this.ssaaFactor));
      if (updateStyle) {
        this.domElement.width = this.displayWidth;
        this.domElement.height = this.displayHeight;
        this.domElement.style.width = this.displayWidth + "px";
        this.domElement.style.height = this.displayHeight + "px";
      }
    }
    /**
     * Supersampling factor. 2.0 renders at twice the width and height (four
     * times the fragments) and downsamples on output. Reallocates every full
     * screen framebuffer, so don't call this per frame.
     */
    setSSAAFactor(factor) {
      this.ssaaFactor = Math.min(Math.max(factor, 0.5), 4);
      this.setSize(this.displayWidth, this.displayHeight, true);
    }
    getSSAAFactor() {
      return this.ssaaFactor;
    }
    takeScreenshot(screenshotName) {
      var offscreenCanvas = document.createElement("canvas");
      offscreenCanvas.width = this.gl.canvas.width;
      offscreenCanvas.height = this.gl.canvas.height;
      var ctx = offscreenCanvas.getContext("2d");
      ctx.drawImage(this.gl.canvas, 0, 0);
      const saveBlob = (function() {
        const a = document.createElement("a");
        document.body.appendChild(a);
        a.style.display = "none";
        return function saveData(blob, fileName) {
          const url = window.URL.createObjectURL(blob);
          a.href = url;
          a.download = fileName;
          a.click();
        };
      })();
      offscreenCanvas.toBlob((blob) => {
        saveBlob(blob, screenshotName);
      });
    }
  };
  var LightingRenderPass = class {
    gl;
    screenQuad;
    lightingPassShaderProgram;
    constructor(gl, lightingPassShaderProgram, inputTextures) {
      this.gl = gl;
      this.lightingPassShaderProgram = lightingPassShaderProgram;
      this.screenQuad = new ScreenQuad(this.gl, inputTextures);
    }
    draw(scene, camera) {
      this.gl.disable(this.gl.DEPTH_TEST);
      this.lightingPassShaderProgram.use();
      this.gl.uniform3fv(
        this.lightingPassShaderProgram.getUniformLocation("camPos")[0],
        camera.getPosition()
      );
      scene.directionalLight.bind(this.gl, this.lightingPassShaderProgram);
      scene.directionalLight.sendLightSpaceMatrix(
        this.gl,
        this.lightingPassShaderProgram.getUniformLocation("lightSpaceMatrix")[0]
      );
      this.gl.uniform1i(
        this.lightingPassShaderProgram.getUniformLocation("nrOfPointLights")[0],
        Math.min(scene.pointLights.length, pointLightsToAllocate)
      );
      let counter = 0;
      for (let i = 0; i < scene.pointLights.length && i < pointLightsToAllocate; i++) {
        scene.pointLights[i].bind(i, counter, this.lightingPassShaderProgram);
        if (scene.pointLights[i].castShadow) {
          counter++;
        }
      }
      for (let i = 0; i < this.screenQuad.textures.length; i++) {
        this.screenQuad.textures[i].bind(i);
      }
      counter = this.screenQuad.textures.length;
      for (let i = 0; i < scene.pointLights.length && i < pointLightsToAllocate; i++) {
        if (counter - this.screenQuad.textures.length >= pointShadowsToAllocate) {
          break;
        }
        if (scene.pointLights[i].castShadow) {
          scene.pointLights[i].pointShadowDepthMap.bind(counter++);
        }
      }
      this.screenQuad.draw(this.lightingPassShaderProgram, false);
      this.gl.enable(this.gl.DEPTH_TEST);
    }
  };
  var DirectionalShadowRenderPass = class {
    gl;
    // ---- Shadow mapping ----
    shadowResolution;
    shadowBuffer;
    directionalShadowShaderProgram;
    directionalShadowInstancedShaderProgram;
    directionalShadowSkeletalAnimationShaderProgram;
    // ------------------------
    frameCounter;
    /**
     * Frames between shadow map updates. 1 renders the shadow map every frame.
     */
    updateInterval = 5;
    constructor(gl, directionalShadowShaderProgram, directionalShadowInstancedShaderProgram, directionalShadowSkeletalAnimationShaderProgram) {
      this.gl = gl;
      this.directionalShadowShaderProgram = directionalShadowShaderProgram;
      this.directionalShadowInstancedShaderProgram = directionalShadowInstancedShaderProgram;
      this.directionalShadowSkeletalAnimationShaderProgram = directionalShadowSkeletalAnimationShaderProgram;
      this.shadowResolution = 1600;
      this.shadowBuffer = new Framebuffer(
        this.gl,
        this.shadowResolution,
        this.shadowResolution,
        [],
        new Texture(
          this.gl,
          false,
          this.gl.DEPTH_COMPONENT32F,
          this.gl.DEPTH_COMPONENT,
          this.gl.FLOAT
        )
      );
      this.shadowBuffer.depthTexture.setTexParameterI(
        this.gl.TEXTURE_WRAP_S,
        this.gl.CLAMP_TO_EDGE
      );
      this.shadowBuffer.depthTexture.setTexParameterI(
        this.gl.TEXTURE_WRAP_T,
        this.gl.CLAMP_TO_EDGE
      );
      this.frameCounter = 0;
    }
    setShadowMappingResolution(res) {
      this.shadowResolution = res;
      this.shadowBuffer.setProportions(res, res);
    }
    getShadowMappingResolution() {
      return this.shadowResolution;
    }
    draw(scene) {
      if (this.frameCounter++ % this.updateInterval != 0) {
        return;
      }
      this.shadowBuffer.bind(this.gl.FRAMEBUFFER);
      this.gl.enable(this.gl.DEPTH_TEST);
      this.directionalShadowShaderProgram.use();
      this.gl.viewport(
        1,
        1,
        this.shadowResolution - 2,
        this.shadowResolution - 2
      );
      this.gl.clearColor(1, 1, 1, 1);
      this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);
      this.gl.enable(this.gl.CULL_FACE);
      this.gl.cullFace(this.gl.FRONT);
      if (!scene.getDirectionalLight().shadowsEnabled) {
        return;
      }
      scene.directionalLight.calcAndSendLightSpaceMatrix(
        this.gl,
        this.directionalShadowShaderProgram.getUniformLocation(
          "lightSpaceMatrix"
        )[0]
      );
      scene.renderScene(this.directionalShadowShaderProgram);
      this.directionalShadowInstancedShaderProgram.use();
      scene.directionalLight.sendLightSpaceMatrix(
        this.gl,
        this.directionalShadowInstancedShaderProgram.getUniformLocation(
          "lightSpaceMatrix"
        )[0]
      );
      scene.renderSceneInstanced(this.directionalShadowInstancedShaderProgram);
      this.directionalShadowSkeletalAnimationShaderProgram.use();
      scene.directionalLight.sendLightSpaceMatrix(
        this.gl,
        this.directionalShadowSkeletalAnimationShaderProgram.getUniformLocation(
          "lightSpaceMatrix"
        )[0]
      );
      scene.renderSceneAnimated(
        this.directionalShadowSkeletalAnimationShaderProgram
      );
      this.gl.disable(this.gl.CULL_FACE);
    }
  };
  var Shape = class {
    margin;
    verticesNeedsUpdate;
    normalsNeedsUpdate;
    edgesNeedsUpdate;
    edgeNormalsNeedsUpdate;
    constructor() {
      this.margin = 0;
      this.verticesNeedsUpdate = false;
      this.normalsNeedsUpdate = false;
      this.edgesNeedsUpdate = false;
      this.edgeNormalsNeedsUpdate = false;
    }
    setUpdateNeeded() {
    }
    getVertexUpdateNeeded() {
      return this.verticesNeedsUpdate;
    }
    setTransformMatrix(matrix) {
    }
    getOriginalVertices() {
      return null;
    }
    getTransformedVertices() {
      return null;
    }
    getTransformedNormals() {
      return null;
    }
    getTransformedEdges() {
      return null;
    }
    getTransformedEdgeNormals() {
      return null;
    }
    getDrawingInfo() {
      return { indices: null, mode: WebGL2RenderingContext.POINTS };
    }
  };
  var ndcCube = [
    vec4_exports.fromValues(-1, -1, -1, 1),
    // 0
    vec4_exports.fromValues(-1, 1, -1, 1),
    // 1
    vec4_exports.fromValues(-1, -1, 1, 1),
    // 2
    vec4_exports.fromValues(-1, 1, 1, 1),
    // 3
    vec4_exports.fromValues(1, -1, -1, 1),
    // 4
    vec4_exports.fromValues(1, 1, -1, 1),
    // 5
    vec4_exports.fromValues(1, -1, 1, 1),
    // 6
    vec4_exports.fromValues(1, 1, 1, 1)
    // 7
  ];
  var indices = new Int32Array([
    // Far top
    1,
    5,
    // Far left
    1,
    0,
    // Far bottom
    0,
    4,
    // Far right
    5,
    4,
    // Left top
    1,
    3,
    // Right top
    5,
    7,
    // Left bottom
    0,
    2,
    // Right bottom
    4,
    6,
    // Near top
    3,
    7,
    // Near left
    3,
    2,
    // Near bottom
    2,
    6,
    // Near right
    7,
    6
  ]);
  var Frustum = class extends Shape {
    transformedVertices;
    transformedEdges;
    transformedNormals;
    transformMatrix;
    constructor() {
      super();
      this.transformedVertices = new Array();
      this.transformedNormals = new Array();
      this.transformedEdges = new Array();
      this.transformMatrix = mat4_exports.create();
      this.verticesNeedsUpdate = true;
      this.normalsNeedsUpdate = true;
      this.edgesNeedsUpdate = true;
    }
    setUpdateNeeded() {
      this.verticesNeedsUpdate = true;
      this.normalsNeedsUpdate = true;
      this.edgesNeedsUpdate = true;
    }
    setTransformMatrix(matrix) {
      this.transformMatrix = matrix;
      this.verticesNeedsUpdate = true;
      this.normalsNeedsUpdate = true;
      this.edgesNeedsUpdate = true;
    }
    getTransformedVertices() {
      if (this.verticesNeedsUpdate) {
        this.transformedVertices.length = 0;
        for (let i = 0; i < ndcCube.length; i++) {
          let vertex = vec4_exports.transformMat4(
            vec4_exports.create(),
            ndcCube[i],
            this.transformMatrix
          );
          vec4_exports.scale(vertex, vertex, 1 / vertex[3]);
          this.transformedVertices.push(
            vec3_exports.fromValues(vertex[0], vertex[1], vertex[2])
          );
        }
        this.verticesNeedsUpdate = false;
        this.normalsNeedsUpdate = true;
        this.edgesNeedsUpdate = true;
      }
      return this.transformedVertices;
    }
    /**
     *      1
     *      |
     *      |
     *      |
     *      0--------2
     *
     */
    crossProdForNormal(vertexIndex0, vertexIndex1, vertexIndex2) {
      let normal = vec3_exports.cross(
        vec3_exports.create(),
        vec3_exports.sub(
          vec3_exports.create(),
          this.transformedVertices[vertexIndex1],
          this.transformedVertices[vertexIndex0]
        ),
        vec3_exports.sub(
          vec3_exports.create(),
          this.transformedVertices[vertexIndex2],
          this.transformedVertices[vertexIndex0]
        )
      );
      return vec3_exports.normalize(normal, normal);
    }
    getTransformedNormals() {
      this.getTransformedVertices();
      if (this.normalsNeedsUpdate) {
        this.transformedNormals.length = 0;
        this.transformedNormals.push(this.crossProdForNormal(2, 3, 6));
        this.transformedNormals.push(this.crossProdForNormal(0, 1, 2));
        this.transformedNormals.push(this.crossProdForNormal(6, 7, 4));
        this.transformedNormals.push(this.crossProdForNormal(3, 1, 7));
        this.transformedNormals.push(this.crossProdForNormal(0, 2, 4));
        this.normalsNeedsUpdate = false;
      }
      return this.transformedNormals;
    }
    normalizedEdge(vertexIndex0, vertexIndex1) {
      let edge = vec3_exports.sub(
        vec3_exports.create(),
        this.transformedVertices[vertexIndex0],
        this.transformedVertices[vertexIndex1]
      );
      return vec3_exports.normalize(edge, edge);
    }
    getTransformedEdges() {
      this.getTransformedVertices();
      if (this.edgesNeedsUpdate) {
        this.transformedEdges.length = 0;
        this.transformedEdges.push(this.normalizedEdge(4, 0));
        this.transformedEdges.push(this.normalizedEdge(1, 0));
        this.transformedEdges.push(this.normalizedEdge(1, 3));
        this.transformedEdges.push(this.normalizedEdge(5, 7));
        this.transformedEdges.push(this.normalizedEdge(0, 2));
        this.transformedEdges.push(this.normalizedEdge(4, 6));
        this.edgesNeedsUpdate = false;
      }
      return this.transformedEdges;
    }
    getDrawingInfo() {
      return { indices, mode: WebGL2RenderingContext.LINES };
    }
  };
  var Camera = class {
    pos;
    dir;
    up;
    fov;
    ratio;
    nearPlaneDistance;
    farPlaneDistance;
    orthogonal;
    left;
    right;
    bottom;
    top;
    viewMatrixNeedsUpdate;
    projMatrixNeedsUpdate;
    viewMatrix;
    projectionMatrix;
    viewProjMatrix;
    invViewProjMatrix;
    frustum;
    constructor() {
      this.pos = vec3_exports.create();
      this.dir = vec3_exports.fromValues(0, 0, -1);
      this.up = vec3_exports.fromValues(0, 1, 0);
      this.viewMatrix = mat4_exports.create();
      this.viewMatrixNeedsUpdate = true;
      this.projectionMatrix = mat4_exports.create();
      this.projMatrixNeedsUpdate = true;
      this.ratio = 16 / 9;
      this.fov = 85 * Math.PI / 180;
      this.nearPlaneDistance = 0.01;
      this.farPlaneDistance = 1e3;
      this.orthogonal = false;
      this.left = -1;
      this.right = 1;
      this.bottom = -1;
      this.top = 1;
      this.viewProjMatrix = mat4_exports.create();
      this.invViewProjMatrix = mat4_exports.create();
      this.frustum = new Frustum();
    }
    getViewProjMatrix() {
      this.updateViewProjMatrix();
      return this.viewProjMatrix;
    }
    getViewMatrix() {
      this.updateViewProjMatrix();
      return this.viewMatrix;
    }
    getProjectionMatrix() {
      this.updateViewProjMatrix();
      return this.projectionMatrix;
    }
    getFov() {
      return this.fov;
    }
    getPosition() {
      return this.pos;
    }
    getDir() {
      return this.dir;
    }
    getPitchJawDegrees() {
      return vec2_exports.fromValues(
        Math.asin(this.dir[1]) * 180 / Math.PI,
        Math.atan2(this.dir[0], this.dir[2]) * 180 / Math.PI
      );
    }
    getRight() {
      let returnVec = vec3_exports.create();
      vec3_exports.cross(returnVec, this.dir, this.up);
      vec3_exports.normalize(returnVec, returnVec);
      return returnVec;
    }
    getUp() {
      let returnVec = vec3_exports.create();
      vec3_exports.cross(returnVec, this.getRight(), this.dir);
      vec3_exports.normalize(returnVec, returnVec);
      return returnVec;
    }
    /**
     *
     * @param frustum Optional, if a frustum is passed here the parameter frustum will be updated with the camera viewprojmatrix
     * @returns the camera frustum if no parameter is passed, otherwise the frustum passed as a parameter
     */
    getFrustum(frustum2) {
      this.updateViewProjMatrix();
      if (frustum2 != void 0) {
        frustum2.setTransformMatrix(
          mat4_exports.invert(mat4_exports.create(), this.viewProjMatrix)
        );
        return frustum2;
      }
      return this.frustum;
    }
    setPosition(pos) {
      vec3_exports.copy(this.pos, pos);
      this.viewMatrixNeedsUpdate = true;
    }
    translate(translation) {
      vec3_exports.add(this.pos, this.pos, translation);
      this.viewMatrixNeedsUpdate = true;
    }
    setDir(dir) {
      vec3_exports.normalize(this.dir, dir);
      this.viewMatrixNeedsUpdate = true;
    }
    setUp(up) {
      vec3_exports.normalize(this.up, up);
      this.viewMatrixNeedsUpdate = true;
    }
    setPitchJawDegrees(pitch, jaw) {
      vec3_exports.set(
        this.dir,
        Math.cos(pitch * Math.PI / 180) * Math.sin(jaw * Math.PI / 180),
        Math.sin(pitch * Math.PI / 180),
        Math.cos(pitch * Math.PI / 180) * Math.cos(jaw * Math.PI / 180)
      );
      this.viewMatrixNeedsUpdate = true;
    }
    setPitchJawRadians(pitch, jaw) {
      vec3_exports.set(
        this.dir,
        Math.cos(pitch) * Math.sin(jaw),
        Math.sin(pitch),
        Math.cos(pitch) * Math.cos(jaw)
      );
      this.viewMatrixNeedsUpdate = true;
    }
    setFOV(fov) {
      this.fov = fov * Math.PI / 180;
      this.projMatrixNeedsUpdate = true;
    }
    setAspectRatio(ratio) {
      this.ratio = ratio;
      this.projMatrixNeedsUpdate = true;
    }
    setNearPlaneDistance(distance42) {
      this.nearPlaneDistance = distance42;
      this.projMatrixNeedsUpdate = true;
    }
    setFarPlaneDistance(distance42) {
      this.farPlaneDistance = distance42;
      this.projMatrixNeedsUpdate = true;
    }
    setOrthogonal(enabled) {
      this.orthogonal = enabled;
      this.projMatrixNeedsUpdate = true;
    }
    setOrthogonalDimensions(left, right, bottom, top) {
      this.left = left;
      this.right = right;
      this.bottom = bottom;
      this.top = top;
      this.projMatrixNeedsUpdate = true;
    }
    updateViewProjMatrix() {
      let updateViewProj = false;
      if (this.viewMatrixNeedsUpdate) {
        mat4_exports.lookAt(
          this.viewMatrix,
          this.pos,
          vec3_exports.add(vec3_exports.create(), this.pos, this.dir),
          this.up
        );
        this.viewMatrixNeedsUpdate = false;
        updateViewProj = true;
      }
      if (this.projMatrixNeedsUpdate) {
        if (this.orthogonal) {
          mat4_exports.ortho(
            this.projectionMatrix,
            this.left,
            this.right,
            this.bottom,
            this.top,
            this.nearPlaneDistance,
            this.farPlaneDistance
          );
        } else {
          mat4_exports.perspective(
            this.projectionMatrix,
            this.fov,
            this.ratio,
            this.nearPlaneDistance,
            this.farPlaneDistance
          );
        }
        this.projMatrixNeedsUpdate = false;
        updateViewProj = true;
      }
      if (updateViewProj) {
        mat4_exports.mul(this.viewProjMatrix, this.projectionMatrix, this.viewMatrix);
        mat4_exports.invert(this.invViewProjMatrix, this.viewProjMatrix);
        this.frustum.setTransformMatrix(this.invViewProjMatrix);
      }
    }
    /**
     * Inverse of the view projection matrix.
     */
    getInvViewProjMatrix() {
      this.updateViewProjMatrix();
      return this.invViewProjMatrix;
    }
    bindViewProjMatrix(gl, uniformLocation, skybox = false) {
      if (!uniformLocation) {
        return;
      }
      this.updateViewProjMatrix();
      if (skybox) {
        let tempViewMatrix = mat4_exports.lookAt(
          mat4_exports.create(),
          vec3_exports.create(),
          this.dir,
          this.up
        );
        let tempViewProj = mat4_exports.mul(
          mat4_exports.create(),
          this.projectionMatrix,
          tempViewMatrix
        );
        gl.uniformMatrix4fv(uniformLocation, false, tempViewProj);
      } else {
        gl.uniformMatrix4fv(uniformLocation, false, this.viewProjMatrix);
      }
    }
    worldToScreenPosition(worldPos) {
      const pos = vec4_exports.fromValues(worldPos[0], worldPos[1], worldPos[2], 1);
      const viewProjMatrix = this.getViewProjMatrix();
      const screenCoords = vec4_exports.transformMat4(vec4_exports.create(), pos, viewProjMatrix);
      const screenX = (screenCoords[0] / screenCoords[3] + 1) / 2;
      const screenY = 1 - (screenCoords[1] / screenCoords[3] + 1) / 2;
      if (screenCoords[2] > 0) {
        return vec2_exports.fromValues(screenX, screenY);
      }
      return null;
    }
  };
  var Epsilon = 1e-8;
  var SAT;
  ((SAT2) => {
    function getOverlap(overlapVector, shapeAVertices, shapeBVertices, reverse, margin) {
      let maxA = vec3_exports.dot(overlapVector, shapeAVertices[0]);
      let minA = maxA;
      let maxB = vec3_exports.dot(overlapVector, shapeBVertices[0]);
      let minB = maxB;
      let tempDot = 0;
      for (let i = 1; i < shapeAVertices.length; i++) {
        tempDot = vec3_exports.dot(overlapVector, shapeAVertices[i]);
        minA = Math.min(tempDot, minA);
        maxA = Math.max(tempDot, maxA);
      }
      for (let i = 1; i < shapeBVertices.length; i++) {
        tempDot = vec3_exports.dot(overlapVector, shapeBVertices[i]);
        minB = Math.min(tempDot, minB);
        maxB = Math.max(tempDot, maxB);
      }
      let overlap1 = maxB - minA;
      let overlap2 = maxA - minB;
      if (overlap1 >= -margin && overlap2 >= -margin) {
        if (overlap1 > overlap2) {
          reverse.value = true;
          return overlap2;
        } else {
          reverse.value = false;
          return overlap1;
        }
      }
      return -1;
    }
    SAT2.getOverlap = getOverlap;
    function getContinousOverlap(testVec, shapeAVertices, shapeBVertices, relativeVelocity, info) {
      let minA = Infinity, minB = Infinity;
      let maxA = -Infinity, maxB = -Infinity;
      let tempDot = 0;
      for (const vert of shapeAVertices) {
        tempDot = vec3_exports.dot(vert, testVec);
        minA = Math.min(minA, tempDot);
        maxA = Math.max(maxA, tempDot);
      }
      for (const vert of shapeBVertices) {
        tempDot = vec3_exports.dot(vert, testVec);
        minB = Math.min(minB, tempDot);
        maxB = Math.max(maxB, tempDot);
      }
      let T;
      let speed = vec3_exports.dot(testVec, relativeVelocity);
      if (maxB <= minA) {
        if (speed <= 0) {
          return false;
        }
        T = (minA - maxB) / speed;
        if (T > info.first) {
          info.first = T;
          vec3_exports.copy(info.intersectionVec, testVec);
        }
        if (info.first > info.max) {
          return false;
        }
        T = (maxA - minB) / speed;
        if (T < info.last) {
          info.last = T;
        }
        if (info.first > info.last) {
          return false;
        }
      } else if (maxA <= minB) {
        if (speed >= 0) {
          return false;
        }
        T = (maxA - minB) / speed;
        if (T > info.first) {
          info.first = T;
          vec3_exports.copy(info.intersectionVec, testVec);
        }
        if (info.first > info.max) {
          return false;
        }
        T = (minA - maxB) / speed;
        if (T < info.last) {
          info.last = T;
        }
        if (info.first > info.last) {
          return false;
        }
      } else {
        if (speed > 0) {
          T = (maxA - minB) / speed;
          if (T < info.last) {
            info.last = T;
          }
          if (info.first > info.last) {
            return false;
          }
        } else if (speed < 0) {
          T = (minA - maxB) / speed;
          if (T < info.last) {
            info.last = T;
          }
          if (info.first > info.last) {
            return false;
          }
        }
      }
      return true;
    }
    SAT2.getContinousOverlap = getContinousOverlap;
    function getIntersectionPoint(shapeA, shapeB, testAxis) {
      const verticesA = shapeA.getTransformedVertices();
      const verticesB = shapeB.getTransformedVertices();
      if (verticesA.length === 0 || verticesB.length === 0 || vec3_exports.sqrLen(testAxis) < Epsilon) {
        return vec3_exports.create();
      }
      const axis = vec3_exports.normalize(vec3_exports.create(), testAxis);
      let minA = Infinity;
      let maxA = -Infinity;
      let minB = Infinity;
      let maxB = -Infinity;
      for (const vertex of verticesA) {
        const projection2 = vec3_exports.dot(axis, vertex);
        minA = Math.min(minA, projection2);
        maxA = Math.max(maxA, projection2);
      }
      for (const vertex of verticesB) {
        const projection2 = vec3_exports.dot(axis, vertex);
        minB = Math.min(minB, projection2);
        maxB = Math.max(maxB, projection2);
      }
      const overlap1 = Math.abs(minA - maxB);
      const overlap2 = Math.abs(maxA - minB);
      let surfaceA;
      let surfaceB;
      if (overlap1 <= overlap2) {
        surfaceA = minA;
        surfaceB = maxB;
      } else {
        surfaceA = maxA;
        surfaceB = minB;
      }
      const faceCenterA = vec3_exports.create();
      let countA = 0;
      const scale102 = Math.max(
        1,
        Math.abs(minA),
        Math.abs(maxA),
        Math.abs(minB),
        Math.abs(maxB)
      );
      const tolerance = Math.max(Epsilon, scale102 * 1e-6);
      for (const vertex of verticesA) {
        const projection2 = vec3_exports.dot(axis, vertex);
        if (Math.abs(projection2 - surfaceA) <= tolerance) {
          vec3_exports.add(faceCenterA, faceCenterA, vertex);
          countA++;
        }
      }
      if (countA === 0) {
        return vec3_exports.create();
      }
      vec3_exports.scale(faceCenterA, faceCenterA, 1 / countA);
      const targetProjection = (surfaceA + surfaceB) * 0.5;
      const currentProjection = vec3_exports.dot(axis, faceCenterA);
      const correction = targetProjection - currentProjection;
      return vec3_exports.scaleAndAdd(vec3_exports.create(), faceCenterA, axis, correction);
    }
    SAT2.getIntersectionPoint = getIntersectionPoint;
    function getIntersection3D(shapeA, shapeB, intersectionAxis, intersectionDepth) {
      intersectionDepth.depth = Infinity;
      let shapeAVertices = shapeA.getTransformedVertices();
      let shapeBVertices = shapeB.getTransformedVertices();
      let checkNormal = function(normal) {
        let reverse = { value: false };
        let overlap = SAT2.getOverlap(
          normal,
          shapeAVertices,
          shapeBVertices,
          reverse,
          shapeA.margin + shapeB.margin
        );
        if (overlap < 0) {
          return false;
        }
        if (overlap < intersectionDepth.depth) {
          intersectionDepth.depth = overlap;
          vec3_exports.copy(intersectionAxis, normal);
          if (reverse.value) {
            vec3_exports.scale(intersectionAxis, intersectionAxis, -1);
          }
        }
        return true;
      };
      let shapeBNormals = shapeB.getTransformedNormals();
      for (let normal of shapeBNormals) {
        if (!checkNormal(normal)) {
          return false;
        }
      }
      let shapeANormals = shapeA.getTransformedNormals();
      for (let normal of shapeANormals) {
        if (!checkNormal(normal)) {
          return false;
        }
      }
      if (shapeANormals.length == 1 && shapeBNormals.length == 1) {
        let crossVector = vec3_exports.cross(
          vec3_exports.create(),
          shapeANormals[0],
          shapeBNormals[0]
        );
        if (vec3_exports.sqrLen(crossVector) < Epsilon) {
          for (const AEdgeNormal of shapeA.getTransformedEdgeNormals()) {
            if (!checkNormal(AEdgeNormal)) {
              return false;
            }
          }
          for (const BEdgeNormal of shapeB.getTransformedEdgeNormals()) {
            if (!checkNormal(BEdgeNormal)) {
              return false;
            }
          }
          return true;
        }
      }
      for (const e1 of shapeA.getTransformedEdges()) {
        for (const e2 of shapeB.getTransformedEdges()) {
          const dotProd = vec3_exports.dot(e1, e2);
          if (dotProd < 0.99 && dotProd > -0.99) {
            let testVec = vec3_exports.clone(e1);
            vec3_exports.normalize(testVec, vec3_exports.cross(testVec, testVec, e2));
            if (!checkNormal(testVec)) {
              return false;
            }
          }
        }
      }
      return true;
    }
    SAT2.getIntersection3D = getIntersection3D;
    function getContinousIntersection3D(shapeA, shapeB, velocityA, velocityB, timeMax) {
      let relativeVel = vec3_exports.subtract(vec3_exports.create(), velocityB, velocityA);
      let info = {
        first: 0,
        last: Infinity,
        max: timeMax,
        intersectionVec: vec3_exports.create()
      };
      let shapeAVertices = shapeA.getTransformedVertices();
      let shapeBVertices = shapeB.getTransformedVertices();
      let shapeANormals = shapeA.getTransformedNormals();
      for (let normal of shapeANormals) {
        if (!getContinousOverlap(
          normal,
          shapeAVertices,
          shapeBVertices,
          relativeVel,
          info
        )) {
          return [Infinity, null];
        }
      }
      let shapeBNormals = shapeB.getTransformedNormals();
      for (let normal of shapeBNormals) {
        if (!getContinousOverlap(
          normal,
          shapeAVertices,
          shapeBVertices,
          relativeVel,
          info
        )) {
          return [Infinity, null];
        }
      }
      if (shapeANormals.length == 1 && shapeBNormals.length == 1) {
        let crossVector = vec3_exports.cross(
          vec3_exports.create(),
          shapeANormals[0],
          shapeBNormals[0]
        );
        if (vec3_exports.sqrLen(crossVector) < Epsilon) {
          for (const AEdgeNormal of shapeA.getTransformedEdgeNormals()) {
            if (!getContinousOverlap(
              AEdgeNormal,
              shapeAVertices,
              shapeBVertices,
              relativeVel,
              info
            )) {
              return [Infinity, null];
            }
          }
          for (const BEdgeNormal of shapeB.getTransformedEdgeNormals()) {
            if (!getContinousOverlap(
              BEdgeNormal,
              shapeAVertices,
              shapeBVertices,
              relativeVel,
              info
            )) {
              return [Infinity, null];
            }
          }
          if (info.last == 0) {
            return [Infinity, null];
          }
          return [info.first, info.intersectionVec];
        }
      }
      for (const e1 of shapeA.getTransformedEdges()) {
        for (const e2 of shapeB.getTransformedEdges()) {
          const dotProd = vec3_exports.dot(e1, e2);
          if (dotProd < 0.99 && dotProd > -0.99) {
            let testVec = vec3_exports.clone(e1);
            vec3_exports.normalize(testVec, vec3_exports.cross(testVec, testVec, e2));
            if (!getContinousOverlap(
              testVec,
              shapeAVertices,
              shapeBVertices,
              relativeVel,
              info
            )) {
              return [Infinity, null];
            }
          }
        }
      }
      if (info.last == 0) {
        return [Infinity, null];
      }
      return [info.first, info.intersectionVec];
    }
    SAT2.getContinousIntersection3D = getContinousIntersection3D;
  })(SAT || (SAT = {}));
  var IntersectionTester;
  ((IntersectionTester2) => {
    class IntersectionInformation {
      axis;
      depth;
      point;
      shapeA;
      shapeB;
      /**
       * Holds information about an intersection
       * @param axis Normalized axis for the minimum translation vector (mtv)
       * @param depth The magnitude of the mtv
       * @param point The point of intersection (Under construction, not fully accurate yet)
       * @param shapeA The shape of physical object A that is intersecting
       * @param shapeB The shape of physical object B that is intersecting
       */
      constructor(axis, depth, point, shapeA, shapeB) {
        this.axis = vec3_exports.clone(axis);
        this.depth = depth;
        this.point = vec3_exports.clone(point);
        this.shapeA = shapeA;
        this.shapeB = shapeB;
      }
    }
    IntersectionTester2.IntersectionInformation = IntersectionInformation;
    function identifyIntersection(shapeArrayA, shapeArrayB) {
      let intersectionAxis = vec3_exports.create();
      let intersectionDepth = { depth: Infinity };
      for (let shapeA of shapeArrayA) {
        for (let shapeB of shapeArrayB) {
          if (SAT.getIntersection3D(
            shapeA,
            shapeB,
            intersectionAxis,
            intersectionDepth
          )) {
            return true;
          }
        }
      }
      return false;
    }
    IntersectionTester2.identifyIntersection = identifyIntersection;
    function identifyIntersectionInformation(shapeArrayA, shapeArrayB, intersectionInformation) {
      let intersecting = false;
      let tempIntersectionAxis = vec3_exports.create();
      let tempIntersectionDepth = { depth: Infinity };
      for (let shapeA of shapeArrayA) {
        for (let shapeB of shapeArrayB) {
          if (SAT.getIntersection3D(
            shapeA,
            shapeB,
            tempIntersectionAxis,
            tempIntersectionDepth
          )) {
            intersecting = true;
            intersectionInformation.push(
              new IntersectionInformation(
                tempIntersectionAxis,
                tempIntersectionDepth.depth,
                SAT.getIntersectionPoint(shapeA, shapeB, tempIntersectionAxis),
                shapeA,
                shapeB
              )
            );
          }
        }
      }
      return intersecting;
    }
    IntersectionTester2.identifyIntersectionInformation = identifyIntersectionInformation;
    function doRayCast(ray, shapeArray, maxDistance = Infinity, breakOnFirstHit = false) {
      let closestHit = Infinity;
      for (const shape of shapeArray) {
        let [dist42, _] = SAT.getContinousIntersection3D(
          ray,
          shape,
          ray.getDir(),
          vec3_exports.create(),
          maxDistance
        );
        if (dist42 < closestHit && dist42 < maxDistance) {
          closestHit = dist42;
          maxDistance = closestHit;
          if (breakOnFirstHit) {
            return closestHit;
          }
        }
      }
      return closestHit;
    }
    IntersectionTester2.doRayCast = doRayCast;
    function doContinousIntersection(shapeArrayA, shapeAVelocity, shapeArrayB, shapeBVelocity, maxDistance = Infinity, allow0Collision = true, breakOnFirstHit = false) {
      let earliestHit = Infinity;
      let intersectionVec = null;
      for (let shapeA of shapeArrayA) {
        for (let shapeB of shapeArrayB) {
          let [dist42, iVec] = SAT.getContinousIntersection3D(
            shapeA,
            shapeB,
            shapeAVelocity,
            shapeBVelocity,
            maxDistance
          );
          if ((allow0Collision && dist42 >= 0 || dist42 > 0) && dist42 < earliestHit) {
            earliestHit = dist42;
            intersectionVec = iVec;
            maxDistance = earliestHit;
            if (breakOnFirstHit) {
              return [earliestHit, intersectionVec];
            }
          }
        }
      }
      return [earliestHit, intersectionVec];
    }
    IntersectionTester2.doContinousIntersection = doContinousIntersection;
  })(IntersectionTester || (IntersectionTester = {}));
  var directions = [
    vec3_exports.fromValues(1, 0, 0),
    vec3_exports.fromValues(-1, 0, 0),
    vec3_exports.fromValues(0, -1, 0),
    vec3_exports.fromValues(0, 1, 0),
    vec3_exports.fromValues(0, 0, -1),
    vec3_exports.fromValues(0, 0, 1)
  ];
  var ups = [
    vec3_exports.fromValues(0, 1, 0),
    vec3_exports.fromValues(0, 1, 0),
    vec3_exports.fromValues(0, 0, -1),
    vec3_exports.fromValues(0, 0, 1),
    vec3_exports.fromValues(0, 1, 0),
    vec3_exports.fromValues(0, 1, 0)
  ];
  var PointShadowRenderPass = class {
    gl;
    // Reused across frames rather than reallocated per draw.
    pointLightCamera;
    lightPosition = vec3_exports.create();
    pointShadowShaderProgram;
    pointShadowInstancedShaderProgram;
    pointShadowSkeletalAnimationShaderProgram;
    frameCounter;
    frustumShapes = [];
    constructor(gl, pointShadowShaderProgram, pointShadowInstancedShaderProgram, pointShadowSkeletalAnimationShaderProgram) {
      this.pointShadowShaderProgram = pointShadowShaderProgram;
      this.pointShadowInstancedShaderProgram = pointShadowInstancedShaderProgram;
      this.pointShadowSkeletalAnimationShaderProgram = pointShadowSkeletalAnimationShaderProgram;
      this.gl = gl;
      this.pointLightCamera = new Camera();
      this.pointLightCamera.setFOV(90);
      this.pointLightCamera.setAspectRatio(1);
      this.pointLightCamera.setFarPlaneDistance(35);
    }
    draw(scene, cameraFrustum) {
      if (scene.pointLights.length == 0) {
        return;
      }
      this.gl.enable(this.gl.DEPTH_TEST);
      this.gl.enable(this.gl.CULL_FACE);
      this.gl.cullFace(this.gl.FRONT);
      const pointLightCamera = this.pointLightCamera;
      let counter = 0;
      for (let i = 0; i < scene.pointLights.length && i < pointLightsToAllocate; i++) {
        if (counter >= pointShadowsToAllocate) {
          break;
        }
        const pointLight = scene.pointLights[i];
        if (pointLight.castShadow) {
          counter++;
          const pointLightFrustum = pointLight.getFrustum();
          if (!IntersectionTester.identifyIntersection(
            [cameraFrustum],
            [pointLightFrustum]
          )) {
            continue;
          }
          pointLightCamera.setPosition(
            vec3_exports.add(this.lightPosition, pointLight.position, pointLight.offset)
          );
          pointLightCamera.setNearPlaneDistance(pointLight.nearPlaneShadowCamera);
          this.gl.viewport(
            0,
            0,
            pointLight.pointShadowBuffer.getWidth(),
            pointLight.pointShadowBuffer.getHeight()
          );
          pointLight.pointShadowBuffer.bind(this.gl.FRAMEBUFFER);
          for (let i2 = 0; i2 < directions.length; i2++) {
            pointLightCamera.setDir(directions[i2]);
            pointLightCamera.setUp(ups[i2]);
            this.gl.framebufferTexture2D(
              this.gl.FRAMEBUFFER,
              this.gl.DEPTH_ATTACHMENT,
              this.gl.TEXTURE_CUBE_MAP_POSITIVE_X + i2,
              pointLight.pointShadowDepthMap.texture,
              0
            );
            this.pointShadowShaderProgram.use();
            pointLightCamera.bindViewProjMatrix(
              this.gl,
              this.pointShadowShaderProgram.getUniformLocation(
                "lightSpaceMatrix"
              )[0]
            );
            if (!IntersectionTester.identifyIntersection(
              [cameraFrustum],
              [pointLightCamera.getFrustum()]
            )) {
              continue;
            }
            this.gl.clear(this.gl.DEPTH_BUFFER_BIT);
            this.gl.uniform3fv(
              this.pointShadowShaderProgram.getUniformLocation("cameraPos")[0],
              pointLightCamera.getPosition()
            );
            scene.renderScene(this.pointShadowShaderProgram);
            this.pointShadowInstancedShaderProgram.use();
            pointLightCamera.bindViewProjMatrix(
              this.gl,
              this.pointShadowInstancedShaderProgram.getUniformLocation(
                "lightSpaceMatrix"
              )[0]
            );
            this.gl.uniform3fv(
              this.pointShadowInstancedShaderProgram.getUniformLocation(
                "cameraPos"
              )[0],
              pointLightCamera.getPosition()
            );
            scene.renderSceneInstanced(this.pointShadowInstancedShaderProgram);
            this.pointShadowSkeletalAnimationShaderProgram.use();
            pointLightCamera.bindViewProjMatrix(
              this.gl,
              this.pointShadowSkeletalAnimationShaderProgram.getUniformLocation(
                "lightSpaceMatrix"
              )[0]
            );
            this.gl.uniform3fv(
              this.pointShadowSkeletalAnimationShaderProgram.getUniformLocation(
                "cameraPos"
              )[0],
              pointLightCamera.getPosition()
            );
            scene.renderSceneAnimated(
              this.pointShadowSkeletalAnimationShaderProgram
            );
          }
        }
      }
      this.gl.disable(this.gl.CULL_FACE);
    }
  };
  var VolumetricLightingPass = class {
    gl;
    volumetricLightingShaderProgram;
    volumetricCombineShaderProgram;
    screenQuadShaderProgram;
    outputBuffer;
    fogMaxDistance;
    fogDensity;
    // Raymarch steps. Clamped to the shader's maxSteps constant.
    steps = 10;
    renderScale;
    blur;
    upscaleFramebuffer;
    // Resolution the raymarch buffer is derived from (display resolution, so
    // SSAA does not scale the most expensive shader in the pipeline).
    width;
    height;
    // Resolution the combine step writes to, which does follow SSAA since it
    // targets a full size internal framebuffer.
    outputWidth;
    outputHeight;
    volumetricScreenQuad;
    combineScreenQuad;
    constructor(gl, volumetricLightingShaderProgram, volumetricCombineShaderProgram, screenQuadShaderProgram, positionTexture, fogTexture, directionalDepthMap) {
      this.gl = gl;
      this.volumetricLightingShaderProgram = volumetricLightingShaderProgram;
      this.volumetricCombineShaderProgram = volumetricCombineShaderProgram;
      this.screenQuadShaderProgram = screenQuadShaderProgram;
      this.outputBuffer = null;
      this.fogMaxDistance = 100;
      this.fogDensity = 0.2;
      this.renderScale = 0.5;
      this.blur = false;
      this.width = 100;
      this.height = 100;
      this.outputWidth = 100;
      this.outputHeight = 100;
      this.volumetricScreenQuad = new ScreenQuad(this.gl, [
        positionTexture,
        fogTexture,
        directionalDepthMap
      ]);
      this.upscaleFramebuffer = new Framebuffer(
        this.gl,
        100,
        100,
        [new Texture(this.gl, false)],
        null
      );
      this.combineScreenQuad = new ScreenQuad(
        this.gl,
        this.upscaleFramebuffer.textures
      );
    }
    setResolution(x, y) {
      this.width = x;
      this.height = y;
      this.upscaleFramebuffer.setProportions(
        x * this.renderScale,
        y * this.renderScale
      );
    }
    /**
     * Viewport the combine step draws to. This is the internal (supersampled)
     * resolution, which is independent of the raymarch buffer size.
     */
    setOutputResolution(x, y) {
      this.outputWidth = x;
      this.outputHeight = y;
    }
    setRenderScale(renderScale) {
      if (renderScale != this.renderScale) {
        this.renderScale = renderScale;
        this.upscaleFramebuffer.setProportions(
          this.width * this.renderScale,
          this.height * this.renderScale
        );
      }
    }
    setFogTexture(texture) {
      this.volumetricScreenQuad.textures[1] = texture;
    }
    bindFramebuffers() {
      if (this.outputBuffer == void 0) {
        this.gl.bindFramebuffer(this.gl.DRAW_FRAMEBUFFER, null);
      } else {
        this.outputBuffer.bind(this.gl.DRAW_FRAMEBUFFER);
      }
    }
    draw(scene, camera) {
      this.upscaleFramebuffer.bind(this.gl.DRAW_FRAMEBUFFER);
      this.gl.viewport(
        0,
        0,
        this.upscaleFramebuffer.getWidth(),
        this.upscaleFramebuffer.getHeight()
      );
      this.gl.clearColor(0, 0, 0, 0);
      this.gl.clear(
        this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT | this.gl.STENCIL_BUFFER_BIT
      );
      this.volumetricLightingShaderProgram.use();
      this.gl.disable(this.gl.DEPTH_TEST);
      const invViewProjUL = this.volumetricLightingShaderProgram.getUniformLocation(
        "invViewProjMatrix"
      );
      if (invViewProjUL[1]) {
        this.gl.uniformMatrix4fv(
          invViewProjUL[0],
          false,
          camera.getInvViewProjMatrix()
        );
      }
      this.gl.uniform3fv(
        this.volumetricLightingShaderProgram.getUniformLocation("cameraPos")[0],
        camera.getPosition()
      );
      scene.directionalLight.bind(this.gl, this.volumetricLightingShaderProgram);
      scene.directionalLight.sendLightSpaceMatrix(
        this.gl,
        this.volumetricLightingShaderProgram.getUniformLocation(
          "lightSpaceMatrix"
        )[0]
      );
      this.gl.uniform1f(
        this.volumetricLightingShaderProgram.getUniformLocation(
          "fogMaxDistance"
        )[0],
        this.fogMaxDistance
      );
      this.gl.uniform1f(
        this.volumetricLightingShaderProgram.getUniformLocation("fogDensity")[0],
        this.fogDensity
      );
      this.gl.uniform1f(
        this.volumetricLightingShaderProgram.getUniformLocation("steps")[0],
        this.steps
      );
      this.gl.uniform1i(
        this.volumetricLightingShaderProgram.getUniformLocation(
          "nrOfPointLights"
        )[0],
        Math.min(scene.pointLights.length, pointLightsToAllocate)
      );
      let counter = 0;
      for (let i = 0; i < scene.pointLights.length && i < pointLightsToAllocate; i++) {
        scene.pointLights[i].bind(
          i,
          counter,
          this.volumetricLightingShaderProgram
        );
        if (scene.pointLights[i].castShadow) {
          counter++;
        }
      }
      counter = this.volumetricScreenQuad.textures.length;
      for (let i = 0; i < scene.pointLights.length && i < pointLightsToAllocate; i++) {
        if (counter - this.volumetricScreenQuad.textures.length >= pointShadowsToAllocate) {
          break;
        }
        if (scene.pointLights[i].castShadow) {
          scene.pointLights[i].pointShadowDepthMap.bind(counter++);
        }
      }
      this.gl.uniform1f(
        this.volumetricLightingShaderProgram.getUniformLocation("currentTime")[0],
        (Date.now() - applicationStartTime) * 1e-3
      );
      this.volumetricScreenQuad.draw(this.volumetricLightingShaderProgram, true);
      this.bindFramebuffers();
      this.gl.enable(this.gl.BLEND);
      this.gl.blendFunc(this.gl.SRC_ALPHA, this.gl.ONE);
      this.gl.viewport(0, 0, this.outputWidth, this.outputHeight);
      if (this.blur) {
        this.volumetricCombineShaderProgram.use();
        this.combineScreenQuad.draw(this.volumetricCombineShaderProgram, true);
      } else {
        this.screenQuadShaderProgram.use();
        this.combineScreenQuad.draw(this.screenQuadShaderProgram, true);
      }
      this.gl.disable(this.gl.BLEND);
      this.gl.enable(this.gl.DEPTH_TEST);
    }
  };
  var ParticleRenderPass = class {
    gl;
    particleShaderProgram;
    outputBuffer;
    constructor(gl, particleShaderProgram) {
      this.gl = gl;
      this.particleShaderProgram = particleShaderProgram;
      this.outputBuffer = null;
    }
    bindFramebuffers() {
      if (this.outputBuffer == void 0) {
        this.gl.bindFramebuffer(this.gl.DRAW_FRAMEBUFFER, null);
      } else {
        this.outputBuffer.bind(this.gl.DRAW_FRAMEBUFFER);
      }
    }
    draw(scene, camera) {
      if (scene.particleSpawners.length > 0) {
        this.particleShaderProgram.use();
        camera.bindViewProjMatrix(
          this.gl,
          this.particleShaderProgram.getUniformLocation("viewProjMatrix")[0]
        );
        this.gl.uniform3fv(
          this.particleShaderProgram.getUniformLocation("cameraPos")[0],
          camera.getPosition()
        );
        this.gl.uniform1f(
          this.particleShaderProgram.getUniformLocation("currentTime")[0],
          (Date.now() - applicationStartTime) * 1e-3
        );
        for (const particleSpawner of scene.particleSpawners.values()) {
          particleSpawner.draw(this.particleShaderProgram);
        }
      }
    }
  };
  var screenQuadVertexSrc = `#version 300 es

layout (location = 0) in vec2 inPos;
layout (location = 1) in vec2 inTexCoords;

out vec2 texCoords;

void main()
{
    texCoords = inTexCoords;
    gl_Position = vec4(inPos, 0.0, 1.0); 
}  
`;
  var screenQuadFragmentSrc = `#version 300 es
precision highp float;

out vec4 FragColor;
in vec2 texCoords;

uniform sampler2D screenTexture;

void main() {
    FragColor = texture(screenTexture, texCoords).rgba;
}
`;
  var ScreenQuadShaderProgram = class extends ShaderProgram {
    constructor(gl) {
      super(
        gl,
        "ScreenQuadShaderProgram",
        screenQuadVertexSrc,
        screenQuadFragmentSrc
      );
    }
  };
  var downsampleFragmentSrc = `#version 300 es
precision highp float;

out vec4 FragColor;
in vec2 texCoords;

uniform sampler2D screenTexture;

// Number of samples per axis to average. 1 means a straight copy.
uniform int ssaaSamples;

void main() {
    if (ssaaSamples <= 1) {
        FragColor = texture(screenTexture, texCoords).rgba;
        return;
    }

    // Average an NxN block of source texels. texCoords sits at the centre of
    // the output pixel, which spans N source texels, so the taps run from
    // -(N-1)/2 to +(N-1)/2 texels around it. Sampling at exact texel centres
    // means each tap is a single texel rather than a bilinear blend of four,
    // which would over-blur.
    vec2 texelSize = vec2(1.0) / vec2(textureSize(screenTexture, 0));

    vec4 accumulation = vec4(0.0);
    float weightSum = 0.0;

    float start = -0.5 * (float(ssaaSamples) - 1.0);

    for (int x = 0; x < ssaaSamples; x++) {
        for (int y = 0; y < ssaaSamples; y++) {
            vec2 offset = vec2(start + float(x), start + float(y)) * texelSize;
            accumulation += texture(screenTexture, texCoords + offset);
            weightSum += 1.0;
        }
    }

    FragColor = accumulation / weightSum;
}
`;
  var DownsampleShaderProgram = class extends ShaderProgram {
    constructor(gl) {
      super(
        gl,
        "DownsampleShaderProgram",
        screenQuadVertexSrc,
        downsampleFragmentSrc
      );
    }
  };
  var skyboxVertexSrc = `#version 300 es

layout (location = 0) in vec3 inPos;

out vec3 texCoords;

uniform mat4 viewProjMatrix;

void main()
{
    texCoords = inPos;
	texCoords.y *= -1.0;
	texCoords.z *= -1.0;
    vec4 pos = viewProjMatrix * vec4(inPos, 1.0);
    gl_Position = pos.xyww; 
}  
`;
  var skyboxFragmentSrc = `#version 300 es
precision highp float;

layout (location = 0) out vec4 FragColor;
layout (location = 1) out float FragOpacity;

in vec3 texCoords;

uniform samplerCube skybox;

void main() {
	FragColor = texture(skybox, texCoords).rgba;
	FragOpacity = 0.0;
}
`;
  var SkyboxShaderProgram = class extends ShaderProgram {
    constructor(gl) {
      super(gl, "SkyboxShaderProgram", skyboxVertexSrc, skyboxFragmentSrc);
    }
  };
  var geometryVertexShaderSrc = `#version 300 es
layout (location = 0) in vec3 inPosition;
layout (location = 1) in vec3 inNormal;
layout (location = 2) in vec2 inTexCoords;

uniform mat4 modelMatrix;
uniform mat4 viewProjMatrix;
uniform mat4 textureMatrix;
uniform mat3 normalMatrix;

out vec3 fragPos;
out vec3 fragNormal;
out vec2 texCoords;

void main() {
    vec4 worldPos = modelMatrix * vec4(inPosition, 1.0);
	texCoords = vec2(textureMatrix * vec4(inTexCoords, 0.0, 1.0));

	fragNormal = normalize(normalMatrix * inNormal);
	fragPos = worldPos.xyz;

    gl_Position = viewProjMatrix * worldPos;
}`;
  var geometryFragmentShaderSrc = `#version 300 es
precision highp float;

in vec3 fragPos;
in vec3 fragNormal;
in vec2 texCoords;

layout (location = 0) out vec4 gPosition;
layout (location = 1) out vec4 gNormal;
layout (location = 2) out vec4 gColourSpec;
layout (location = 3) out vec4 gEmissionBlur;

struct Material {
	sampler2D diffuse;
	sampler2D specular;
	sampler2D emission;
};

uniform Material material;
uniform vec3 emissionColor;


uniform float decalMask;

mat4 thresholdMatrix = mat4(
	1.0, 9.0, 3.0, 11.0,
	13.0, 5.0, 15.0, 7.0,
	4.0, 12.0, 2.0, 10.0,
	16.0, 8.0, 14.0, 6.0
	);

void main() {
	float opacity = texture(material.diffuse, texCoords).a;

	float threshold = thresholdMatrix[int(floor(mod(gl_FragCoord.x, 4.0)))][int(floor(mod(gl_FragCoord.y, 4.0)))] / 17.0;
  if (threshold >= opacity) {
      discard;
  }

	vec3 emissionMapValues = texture(material.emission, texCoords).rgb;
	float emissionValue = (emissionMapValues.r + emissionMapValues.g + emissionMapValues.b) / 3.0;

	if ((emissionColor.r > 0.0 || emissionColor.g > 0.0 || emissionColor.b > 0.0) && emissionValue > 0.0) {
		gEmissionBlur.r = emissionColor.r * emissionMapValues.r;
		gEmissionBlur.g = emissionColor.g * emissionMapValues.g;
		gEmissionBlur.b = emissionColor.b * emissionMapValues.b;
	}
	else if (emissionValue > 0.0) {
		gEmissionBlur.rgb = emissionMapValues;
	}
	
  gEmissionBlur.a = 0.0;
  if (opacity < 1.0) {
    gEmissionBlur.a = 1.0;
  }

  gColourSpec = vec4(texture(material.diffuse, texCoords).rgb, texture(material.specular, texCoords).r);
	gPosition = vec4(fragPos, decalMask > 0.0 ? decalMask : 1.0);
	gNormal = vec4(fragNormal, 1.0);

}`;
  var GeometryPassShaderProgram = class extends ShaderProgram {
    constructor(gl) {
      super(
        gl,
        "GeometryPass",
        geometryVertexShaderSrc,
        geometryFragmentShaderSrc
      );
      this.use();
    }
  };
  var geometryInstancedVertexShaderSrc = `#version 300 es
layout (location = 0) in vec3 inPosition;
layout (location = 1) in vec3 inNormal;
layout (location = 2) in vec2 inTexCoords;

// Instanced attributes starts here
layout (location = 3) in mat4 inModelMatrix;

uniform mat4 viewProjMatrix;
uniform mat4 textureMatrix;

out vec3 fragPos;
out vec3 fragNormal;
out vec2 texCoords;

void main() {
    vec4 worldPos = inModelMatrix * vec4(inPosition, 1.0);
	texCoords = vec2(textureMatrix * vec4(inTexCoords, 0.0, 1.0));

	// There are a few reasons I calculate the normal matrix in the shader for instanced objects
	// It reduces the amount of data I have to update in the matrix attributes
	// I don't need a normal matrix in the shadow calculations, so there it is unnecessary to send all the extra data anyways
	mat3 normalMatrix = mat3(inModelMatrix);
	normalMatrix = inverse(normalMatrix);
	normalMatrix = transpose(normalMatrix);

	fragNormal = normalize(normalMatrix * inNormal);
	fragPos = worldPos.xyz;

    gl_Position = viewProjMatrix * worldPos;
}`;
  var GeometryPassInstancedShaderProgram = class extends ShaderProgram {
    constructor(gl) {
      super(
        gl,
        "GeometryPassInstanced",
        geometryInstancedVertexShaderSrc,
        geometryFragmentShaderSrc
      );
      this.use();
    }
  };
  var pointShadowVertexShaderSrc = `#version 300 es
layout (location = 0) in vec3 inPosition;
layout (location = 1) in vec3 inNormal;
layout (location = 2) in vec2 inTexCoords;

uniform mat4 lightSpaceMatrix;
uniform mat4 modelMatrix;
uniform mat4 textureMatrix;

out vec2 texCoords;
out vec3 fragPos;

void main()
{
    gl_Position = lightSpaceMatrix * modelMatrix * vec4(inPosition, 1.0);
    fragPos = vec3(modelMatrix * vec4(inPosition, 1.0));
	texCoords = vec2(textureMatrix * vec4(inTexCoords, 0.0, 1.0));
}`;
  var pointShadowFragmentShaderSrc = `#version 300 es
precision highp float;

in vec2 texCoords;
in vec3 fragPos;

uniform sampler2D diffuse;
uniform vec3 cameraPos;

mat4 thresholdMatrix = mat4(
	1.0, 9.0, 3.0, 11.0,
	13.0, 5.0, 15.0, 7.0,
	4.0, 12.0, 2.0, 10.0,
	16.0, 8.0, 14.0, 6.0
);


const float far_plane = 100.0;

void main()
{
    float opacity = texture(diffuse, texCoords).a;

	float threshold = thresholdMatrix[int(floor(mod(gl_FragCoord.x, 4.0)))][int(floor(mod(gl_FragCoord.y, 4.0)))] / 17.0;
    if (threshold >= opacity) {
        discard;
    }

    // get distance between fragment and light source
    float lightDistance = length(fragPos - cameraPos);
    
    // map to [0;1] range by dividing by far_plane
    lightDistance = lightDistance / far_plane;
    
    // write this as modified depth
    gl_FragDepth = lightDistance;
}`;
  var PointShadowShaderProgram = class extends ShaderProgram {
    constructor(gl) {
      super(
        gl,
        "PointShadowPass",
        pointShadowVertexShaderSrc,
        pointShadowFragmentShaderSrc
      );
      this.use();
    }
  };
  var pointShadowVertexShaderSrc2 = `#version 300 es
layout (location = 0) in vec3 inPosition;
layout (location = 1) in vec3 inNormal;
layout (location = 2) in vec2 inTexCoords;

// Instanced attributes starts here
layout (location = 3) in mat4 inModelMatrix;

uniform mat4 lightSpaceMatrix;
uniform mat4 textureMatrix;

out vec2 texCoords;
out vec3 fragPos;

void main()
{
    gl_Position = lightSpaceMatrix * inModelMatrix * vec4(inPosition, 1.0);
    fragPos = vec3(inModelMatrix * vec4(inPosition, 1.0));
	texCoords = vec2(textureMatrix * vec4(inTexCoords, 0.0, 1.0));
}`;
  var PointShadowInstancedShaderProgram = class extends ShaderProgram {
    constructor(gl) {
      super(
        gl,
        "PointShadowInstanced",
        pointShadowVertexShaderSrc2,
        pointShadowFragmentShaderSrc
      );
      this.use();
    }
  };
  var particleVertexShaderSrc = `#version 300 es

layout (location = 0) in vec2 inVertexPosition;
layout (location = 1) in vec2 inTexCoords;

// Instanced attributes starts here
layout (location = 2) in vec3 inStartPosition;
layout (location = 3) in float inSize;
layout (location = 4) in vec3 inStartVel;
layout (location = 5) in float inStartTime;
layout (location = 6) in vec3 inConstantAcceleration;
// layout (location = 7) in float padding;

uniform mat4 viewProjMatrix;
uniform vec3 cameraPos;
uniform float currentTime;
uniform float fadePerSecond;
uniform float fadePerSecondSquared;
uniform float sizeChangePerSecond;
uniform float textureChangePerSecond;
uniform float lifeTime;

out vec2 texCoords;
out float alpha;
out float textureChange;

vec3 calculatePosition(float time) {
  return inStartPosition + (inStartVel * time + (inConstantAcceleration * time) * time) / 2.0;
}

void main() {
    // Calculate how long this has been alive
    float currentLifeTime = currentTime - inStartTime;

    // Calculate current position
    vec3 currentPos = calculatePosition(currentLifeTime);
    
    // Billboarding
    vec3 camDir = cameraPos - currentPos;
    vec3 rightVec = normalize(cross(vec3(0.0, 1.0, 0.0), camDir));
    vec3 upVec = normalize(cross(camDir, rightVec));
    rightVec = rightVec * inVertexPosition.x * (inSize + sizeChangePerSecond * currentLifeTime);
    upVec = upVec * inVertexPosition.y * (inSize + sizeChangePerSecond * currentLifeTime);
    gl_Position = viewProjMatrix * vec4(rightVec + upVec + currentPos, 1.0);

    // gl_Position = viewProjMatrix * vec4(vec3(inVertexPosition, 0.0) * inSize + currentPos, 1.0); // No billboarding
    texCoords = inTexCoords;
    alpha = max(1.0 - currentLifeTime * fadePerSecond, 0.0);
    alpha = max(alpha - currentLifeTime * currentLifeTime * fadePerSecondSquared, 0.0);
    if (currentLifeTime > lifeTime) {
      alpha = 0.0;
    }
    textureChange = min(currentLifeTime * textureChangePerSecond, 1.0);
}`;
  var particleFragmentShaderSrc = `#version 300 es
precision highp float;

in vec2 texCoords;
in float alpha;
in float textureChange;

uniform sampler2D texture0;
uniform sampler2D texture1;

layout (location = 0) out vec4 FragColor;
layout (location = 1) out float FragOpacity;

mat4 thresholdMatrix = mat4(
    1.0, 9.0, 3.0, 11.0,
    13.0, 5.0, 15.0, 7.0,
    4.0, 12.0, 2.0, 10.0,
    16.0, 8.0, 14.0, 6.0
    );

void main()
{
    FragColor = texture(texture0, texCoords) * (1.0 - textureChange) + texture(texture1, texCoords) * textureChange;

    FragColor.a = FragColor.a * alpha;
    
    float threshold = thresholdMatrix[int(floor(mod(gl_FragCoord.x, 4.0)))][int(floor(mod(gl_FragCoord.y, 4.0)))] / 17.0;
    if (threshold >= FragColor.a) {
        discard;
    }

  FragOpacity = 1.0;
  FragColor.a = 1.0; // Since we use screen door transparency, do not use alpha value
}`;
  var ParticleShaderProgram = class extends ShaderProgram {
    constructor(gl) {
      super(
        gl,
        "ParticleShaderProgram",
        particleVertexShaderSrc,
        particleFragmentShaderSrc,
        false
      );
      this.use();
    }
  };
  function getFragSrc() {
    let volumetricLightingFragmentShaderSrc = `#version 300 es
  precision highp float;

  in vec2 texCoords;

  // Inverse view projection
  uniform mat4 invViewProjMatrix;
  uniform vec3 cameraPos;
  uniform float fogMaxDistance;
  uniform float fogDensity;

  uniform sampler2D gPosition;
  uniform sampler2D fogMap;
  uniform sampler2D depthMap;
  uniform samplerCube pointDepthMaps[` + pointShadowsToAllocate + `];

  struct PointLight {
    vec3 position;
    vec3 colour;

    float constant;
    float linear;
    float quadratic;

    int pointDepthMapIndex;
  };

  struct DirectionalLight {
    vec3 direction;
    vec3 colour;
    float ambientMultiplier;
  };

  uniform DirectionalLight directionalLight;
  uniform mat4 lightSpaceMatrix;
  uniform PointLight pointLights[` + pointLightsToAllocate + `];
  uniform int nrOfPointLights;
  uniform float currentTime;

  // Raymarch step count.
  uniform float steps;

  out vec4 FragColor;
  const float far_plane = 100.0;

  const float scattering = 0.0;
  const float maxSteps = 64.0;

  const mat4 offsetMatrix = mat4(
    0.0f, 0.5f, 0.125f, 0.625f,
    0.75f, 0.22f, 0.875f, 0.375f,
    0.1875f, 0.6875f, 0.0625f, 0.5625,
    0.9375f, 0.4375f, 0.8125f, 0.3125
  );

  float ComputeScattering(float lightDotView)
  {
    float result = 1.0 - scattering * scattering;
    result /= (4.0 * 3.1415 * pow(1.0 + scattering * scattering - (2.0 * scattering) * lightDotView, 1.5));
    return result;
  }


  float CalcPointShadow(PointLight light, vec3 fragmentPos) {
    // get vector between fragment position and light position
      vec3 fragToLight = fragmentPos - light.position;
    fragToLight.y *= -1.0;
    fragToLight.z *= -1.0;
      // use the light to fragment vector to sample from the depth map
      float closestDepth = 1.0;`;
    for (let i = 0; i < pointShadowsToAllocate; i++) {
      if (i == 0) {
        volumetricLightingFragmentShaderSrc += `
    if (light.pointDepthMapIndex == ` + i + `) {
      closestDepth = texture(pointDepthMaps[` + i + `], fragToLight).r;
    }
    `;
      } else {
        volumetricLightingFragmentShaderSrc += `
    else if (light.pointDepthMapIndex == ` + i + `) {
      closestDepth = texture(pointDepthMaps[` + i + `], fragToLight).r;
    }
    `;
      }
    }
    volumetricLightingFragmentShaderSrc += `
      // it is currently in linear range between [0,1]. Re-transform back to original value
      closestDepth *= far_plane;
      // now get current linear depth as the length between the fragment and light position
      float currentDepth = length(fragToLight);
      // now test for shadows
      float shadow = currentDepth > closestDepth ? 1.0 : 0.0;

      return shadow;
  }

  // Calculates the colour when using a point light.
  vec4 CalcPointLight(PointLight light, vec3 fragmentPos, vec3 rayDir) {
    float shadow = 0.0;
    if (light.pointDepthMapIndex >= 0 && light.pointDepthMapIndex < ` + pointShadowsToAllocate + `) {
      shadow = CalcPointShadow(light, fragmentPos);
    }

    if (shadow == 0.0) {
      float distance = length(light.position - fragmentPos);
      float attenuation = 1.0f / (light.constant + light.linear * distance + light.quadratic * (distance * distance));

      return vec4(light.colour * attenuation * ComputeScattering(dot(normalize(light.position - fragmentPos), rayDir)), 1.0); 
    }
    return vec4(0.0, 0.0, 0.0, 0.0);
  }

  float CalcShadow(vec4 lightSpaceFragPos) {
    // perform perspective divide
      vec3 projCoords = lightSpaceFragPos.xyz / lightSpaceFragPos.w;

      // transform to [0,1] range
      projCoords = projCoords * 0.5 + 0.5;

    if (projCoords.z > 1.0) {
      return 0.0;
    }

      // get closest depth value from light's perspective (using [0,1] range fragPosLight as coords)
      float closestDepth = texture(depthMap, projCoords.xy).r; 

      // get depth of current fragment from light's perspective
      float currentDepth = projCoords.z;

      // check whether current frag pos is in shadow	
    float shadow = 0.0;
    ivec2 textureSize = textureSize(depthMap, 0);
    vec2 texelSize = vec2(1.0 / float(textureSize.x), 1.0 / float(textureSize.y));
    for(int x = -1; x <= 1; ++x)
    {
      for(int y = -1; y <= 1; ++y)
      {
        float pcfDepth = texture(depthMap, projCoords.xy + vec2(x, y) * texelSize).r; 
        shadow += currentDepth > pcfDepth ? 1.0 : 0.0;
      }    
    }
    shadow = shadow / 9.0;

      return shadow;
  }

  vec4 CalcDirectionalLight(DirectionalLight light, vec4 lightSpaceFragPos, vec3 rayDir) {
    float shadow = CalcShadow(lightSpaceFragPos);
    return vec4(light.colour * (1.0 - shadow) * ComputeScattering(dot(light.direction, rayDir)), 1.0); 
  }

  void main()
  {
      vec4 result = vec4(0.0, 0.0, 0.0, 0.0);

    vec3 fragPos = vec3(0.0, 0.0, 0.0);
    vec4 gPosValues = texture(gPosition, texCoords);

    if (gPosValues.a < 0.01) {
      //discard;
      vec4 clipSpacePos = invViewProjMatrix * vec4(texCoords.xy * 2.0 - vec2(1.0, 1.0), 1.0, 1.0);
      vec3 worldPos = vec3(clipSpacePos.xyz / clipSpacePos.w);
      fragPos = cameraPos + normalize(worldPos - cameraPos) * fogMaxDistance;
    }
    else {
      fragPos.rgb = gPosValues.rgb;
    }

    vec3 dir = fragPos - cameraPos;
    float maxDistance = min(length(dir), fogMaxDistance);
    dir = normalize(dir);

    vec3 stepOffset = dir * (maxDistance / steps);
    vec3 startPos = cameraPos + stepOffset * offsetMatrix[int(floor(mod(gl_FragCoord.x, 4.0)))][int(floor(mod(gl_FragCoord.y, 4.0)))];

    for (float step = 0.0; step < min(steps, maxSteps); step += 1.0) {
      vec4 tempResult;
      float effectedCounter = 0.0;
      vec3 pos = startPos + stepOffset * step;
      float fogMultiplier = 0.3 + texture(fogMap, vec2(pos[0] * 0.05 + currentTime * 0.02, pos[2] * 0.05)).r * texture(fogMap, vec2(pos[0] * 0.05 + currentTime * 0.02, pos[1] * 0.05 + currentTime * 0.01)).r * texture(fogMap, vec2(pos[2] * 0.05, pos[1] * 0.05 + currentTime * 0.01)).r * 1.4;
      // float fogMultiplier = 1.0;
      vec4 lightSpaceFragPos = (lightSpaceMatrix * vec4(pos, 1.0f));
      vec4 dirLightResult = CalcDirectionalLight(directionalLight, lightSpaceFragPos, dir);
      if (dirLightResult.a > 0.0) {
        effectedCounter += 0.7;
        tempResult += dirLightResult * fogMultiplier * 1.5;
      }

      for (int i = 0; i < nrOfPointLights; i++) {
        vec4 lightResult = CalcPointLight(pointLights[i], pos, dir);
        if (lightResult.a > 0.0) {
          effectedCounter += 1.0;
          tempResult += lightResult * fogMultiplier * 1.2;
        }
      }

      tempResult /= min(effectedCounter, 1.0);
      result += tempResult;
    }
    // result = (result/steps) * fogDensity;
    result.a = (result.a / steps) * fogDensity;
    FragColor = result;

    // FragColor = vec4(1.0, 1.0, 1.0, maxDistance / fogMaxDistance);
  }
  `;
    return volumetricLightingFragmentShaderSrc;
  }
  var VolumetricLightingShaderProgram = class extends ShaderProgram {
    constructor(gl) {
      super(
        gl,
        "VolumetricLightingShaderProgram",
        screenQuadVertexSrc,
        getFragSrc(),
        false
      );
      this.use();
    }
  };
  var screenQuadFragmentSrc2 = `#version 300 es
precision highp float;

out vec4 FragColor;
in vec2 texCoords;

uniform sampler2D screenTexture;

void main() {
	vec2 texOffset = vec2(1.0 / float(textureSize(screenTexture, 0).x), 1.0 / float(textureSize(screenTexture, 0).y)); // gets size of single texel
    const int kernel = 2;

    vec4 weightsum = vec4(0);
    vec4 accumulation = vec4(0);

    for(int x = -kernel; x <= kernel; ++x)
    {
        for(int y = -kernel; y <= kernel; ++y)
        {
            vec2 coord = texCoords + vec2(texOffset.x * float(x), texOffset.y * float(y));

            accumulation += texture(screenTexture, coord);
            weightsum += 1.0;
        }
    }

	FragColor = accumulation / weightsum;
}
`;
  var VolumetricCombineShaderProgram = class extends ShaderProgram {
    constructor(gl) {
      super(
        gl,
        "volumetricCombineShaderProgram",
        screenQuadVertexSrc,
        screenQuadFragmentSrc2
      );
    }
  };
  var shadowVertexShaderSrc = `#version 300 es
layout (location = 0) in vec3 inPosition;
layout (location = 1) in vec3 inNormal;
layout (location = 2) in vec2 inTexCoords;

uniform mat4 lightSpaceMatrix;
uniform mat4 modelMatrix;
uniform mat4 textureMatrix;

out vec2 texCoords;

void main()
{
    gl_Position = lightSpaceMatrix * modelMatrix * vec4(inPosition, 1.0);
	texCoords = vec2(textureMatrix * vec4(inTexCoords, 0.0, 1.0));
}`;
  var shadowFragmentShaderSrc = `#version 300 es
precision highp float;

in vec2 texCoords;

uniform sampler2D diffuse;

mat4 thresholdMatrix = mat4(
	1.0, 9.0, 3.0, 11.0,
	13.0, 5.0, 15.0, 7.0,
	4.0, 12.0, 2.0, 10.0,
	16.0, 8.0, 14.0, 6.0
);

//out vec4 final_colour;

void main()
{
    float opacity = texture(diffuse, texCoords).a;

	float threshold = thresholdMatrix[int(floor(mod(gl_FragCoord.x, 4.0)))][int(floor(mod(gl_FragCoord.y, 4.0)))] / 17.0;
    if (threshold >= opacity) {
        discard;
    }

    //final_colour = vec4(1.0, 1.0, 1.0, 1.0);
}`;
  var DirectionalShadowShaderProgram = class extends ShaderProgram {
    constructor(gl) {
      super(
        gl,
        "DirectionalShadow",
        shadowVertexShaderSrc,
        shadowFragmentShaderSrc
      );
      this.use();
    }
  };
  var shadowVertexShaderSrc2 = `#version 300 es
layout (location = 0) in vec3 inPosition;
layout (location = 1) in vec3 inNormal;
layout (location = 2) in vec2 inTexCoords;

// Instanced attributes starts here
layout (location = 3) in mat4 inModelMatrix;

uniform mat4 lightSpaceMatrix;
uniform mat4 textureMatrix;

out vec2 texCoords;

void main()
{
    gl_Position = lightSpaceMatrix * inModelMatrix * vec4(inPosition, 1.0);
	texCoords = vec2(textureMatrix * vec4(inTexCoords, 0.0, 1.0));
}`;
  var DirectionalShadowInstancedShaderProgram = class extends ShaderProgram {
    constructor(gl) {
      super(
        gl,
        "DirectionalShadowInstanced",
        shadowVertexShaderSrc2,
        shadowFragmentShaderSrc
      );
      this.use();
    }
  };
  function getFragSrc2() {
    let lightingFragmentShaderSrc = `#version 300 es
	precision highp float;

	in vec2 texCoords;
	
	layout (location = 0) out vec4 final_colour;
  	layout (location = 1) out float blurMask;
	
	uniform sampler2D gPosition;
	uniform sampler2D gNormal;
	uniform sampler2D gColourSpec;
	uniform sampler2D gEmissionBlur;
	uniform sampler2D depthMap;
	uniform samplerCube pointDepthMaps[` + pointShadowsToAllocate + `];
	
	struct PointLight {
	vec3 position;
	vec3 colour;
	
	float constant;
	float linear;
	float quadratic;
	
	int pointDepthMapIndex;
	};
	
	struct DirectionalLight {
	vec3 direction;
	vec3 colour;
	float ambientMultiplier;
	};
	
	uniform DirectionalLight directionalLight;
	uniform PointLight pointLights[` + pointLightsToAllocate + `];
	uniform int nrOfPointLights;
	uniform vec3 camPos; //Used for specular lighting
	uniform mat4 lightSpaceMatrix; // Used for shadow fragment position
	
	vec3 CalcDirectionalLight(DirectionalLight light, vec3 normal, vec3 cameraDir, vec3 diffuse, float specular, float shininess, vec4 lightSpaceFragPos);
	vec3 CalcPointLight(PointLight light, vec3 normal, vec3 fragPos, vec3 cameraDir, vec3 diffuse, float specular, float shininess);
	float CalcShadow(vec4 lightSpaceFragPos, vec3 normal);
	float CalcPointShadow(vec3 fragPos, PointLight light);
	
	void main() {
	// Discard fragment if normal alpha is 0
	vec4 fragNormalWithAlpha = texture(gNormal, texCoords);
	if (fragNormalWithAlpha.a <= 0.0001) {
		discard;
	}
	
	vec3 fragPos = texture(gPosition, texCoords).rgb;
	vec3 fragNormal = fragNormalWithAlpha.rgb;
	float shininess = 32.0f;
	vec3 diffuse = texture(gColourSpec, texCoords).rgb;
	float specular = texture(gColourSpec, texCoords).a;
	vec3 emission = texture(gEmissionBlur, texCoords).rgb;
	vec4 lightSpaceFragPos = (lightSpaceMatrix * vec4(fragPos, 1.0f));
	
	vec3 cameraDir = normalize(camPos - fragPos); //Direction vector from fragment to camera
	
	vec3 result = vec3(0.0f);
	result += CalcDirectionalLight(directionalLight, fragNormal, cameraDir, diffuse, specular, shininess, lightSpaceFragPos);
	
	for (int i = 0; i < nrOfPointLights; i++) {
		result += CalcPointLight(pointLights[i], fragNormal, fragPos, cameraDir, diffuse, specular, shininess);
	}
	
	final_colour = vec4(result + emission, 1.0f); // Set colour of fragment. Since we use screen door transparency, do not use alpha value
  blurMask = texture(gEmissionBlur, texCoords).a;
	
	// final_colour.rgb = fragPos;
	// final_colour.rgb = fragNormal;
	// final_colour.rgb = diffuse;
	// final_colour.rgb = vec3(specular, specular, specular);
	// final_colour.rgb = texture(depthMap, texCoords).rrr;
	}
	
	// Calculates the colour when using a directional light
	vec3 CalcDirectionalLight(DirectionalLight light, vec3 normal, vec3 cameraDir, vec3 diffuse, float specular, float shininess, vec4 lightSpaceFragPos) {
	vec3 lightDir = normalize(-light.direction); //light direction from the fragment position
	
	// Diffuse shading
	float diff = max(dot(normal, lightDir), 0.0);
	float oppositeDiff = min(dot(normal, lightDir), 0.0);
	oppositeDiff += 1.0;
	oppositeDiff *= 0.2;
	
	// Specular shading
	vec3 reflectDir = reflect(-lightDir, normal);
	float spec = pow(max(dot(cameraDir, reflectDir), 0.0), shininess);
	
	// Combine results	
	vec3 ambient = light.colour * light.ambientMultiplier * 0.33 + diffuse * light.ambientMultiplier * 0.67; //Ambient lighting
	vec3 finalDiffuse = light.colour * diff * diffuse;
	vec3 finalSpecular = light.colour * spec * specular;
	
	float shadow = CalcShadow(lightSpaceFragPos, normal);
	vec3 lighting = (ambient + (1.0f - shadow) * (finalDiffuse + finalSpecular));
	lighting += oppositeDiff * ambient;
	return lighting;
	}
	
	float CalcShadow(vec4 lightSpaceFragPos, vec3 normal) {
	// perform perspective divide
	vec3 projCoords = lightSpaceFragPos.xyz / lightSpaceFragPos.w;
	
	// transform to [0,1] range
	projCoords = projCoords * 0.5 + 0.5;
	
	if (projCoords.z > 1.0) {
		return 0.0;
	}
	
	// get closest depth value from light's perspective (using [0,1] range fragPosLight as coords)
	float closestDepth = texture(depthMap, projCoords.xy).r; 
	
	// get depth of current fragment from light's perspective
	float currentDepth = projCoords.z;
	
	// check whether current frag pos is in shadow
	float bias = -max(0.001 * (1.0 - dot(normal, directionalLight.direction)), 0.002);
	// float bias = 0.0;
	
	float shadow = 0.0;
	ivec2 textureSize = textureSize(depthMap, 0);
	vec2 texelSize = vec2(1.0 / float(textureSize.x), 1.0 / float(textureSize.y));
	for(int x = -1; x <= 1; ++x)
	{
		for(int y = -1; y <= 1; ++y)
		{
			float pcfDepth = texture(depthMap, projCoords.xy + vec2(x, y) * texelSize).r; 
			shadow += currentDepth - bias > pcfDepth ? 1.0 : 0.0;
		}    
	}
	shadow = shadow / 9.0;
	
	return shadow;
	}
	
	// Calculates the colour when using a point light.
	vec3 CalcPointLight(PointLight light, vec3 normal, vec3 fragPos, vec3 cameraDir, vec3 diffuse, float specular, float shininess) {
	if (light.pointDepthMapIndex >= 0 && light.pointDepthMapIndex < ` + pointShadowsToAllocate + ` && CalcPointShadow(fragPos, light) == 1.0) {
		return vec3(0.0, 0.0, 0.0);
	} 
	
	vec3 lightDir = normalize(light.position - fragPos); //light direction from the fragment position
	
	// Diffuse shading
	float diff = max(dot(normal, lightDir), 0.0);
	
	// Specular shading
	vec3 reflectDir = reflect(-lightDir, normal);
	float spec = pow(max(dot(cameraDir, reflectDir), 0.0), shininess);
	
	// Attenuation
	float distance = length(light.position - fragPos);
	float attenuation = 1.0f / (light.constant + light.linear * distance + light.quadratic * (distance * distance));
	
	// Combine results
	vec3 finalDiffuse = light.colour * diff * diffuse;
	vec3 finalSpecular = light.colour * spec * specular;
	finalDiffuse *= attenuation;
	finalSpecular *= attenuation;
	return finalDiffuse + finalSpecular;
	}
	
	const float far_plane = 100.0;
	
	float CalcPointShadow(vec3 fragPos, PointLight light) {
	// get vector between fragment position and light position
	vec3 fragToLight = fragPos - light.position;
	fragToLight.y *= -1.0;
	fragToLight.z *= -1.0;
	// use the light to fragment vector to sample from the depth map
	float closestDepth = 1.0;`;
    for (let i = 0; i < pointShadowsToAllocate; i++) {
      if (i == 0) {
        lightingFragmentShaderSrc += `
	if (light.pointDepthMapIndex == ` + i + `) {
		closestDepth = texture(pointDepthMaps[` + i + `], fragToLight).r;
	}
	`;
      } else {
        lightingFragmentShaderSrc += `
	else if (light.pointDepthMapIndex == ` + i + `) {
		closestDepth = texture(pointDepthMaps[` + i + `], fragToLight).r;
	}
	`;
      }
    }
    lightingFragmentShaderSrc += `
	// it is currently in linear range between [0,1]. Re-transform back to original value
	closestDepth *= far_plane;
	// now get current linear depth as the length between the fragment and light position
	float currentDepth = length(fragToLight);
	// now test for shadows
	float bias = 0.05;
	float shadow = currentDepth -  bias > closestDepth ? 1.0 : 0.0;
	
	return shadow;
	}
	`;
    return lightingFragmentShaderSrc;
  }
  var LightingPassShaderProgram = class extends ShaderProgram {
    constructor(gl) {
      super(gl, "LightingPass", screenQuadVertexSrc, getFragSrc2());
      this.use();
    }
  };
  var geometryAnimationVertexShaderSrc = `#version 300 es
layout (location = 0) in vec3 inPosition;
layout (location = 1) in vec3 inNormal;
layout (location = 2) in vec2 inTexCoords;
layout (location = 3) in vec4 inWeight;
layout (location = 4) in vec4 inBoneIdx;

uniform mat4 viewProjMatrix;
uniform mat4 textureMatrix;
uniform mat4 modelMatrix;
uniform sampler2D boneMatrixTexture;

out vec3 fragPos;
out vec3 fragNormal;
out vec2 texCoords;

mat4 getBoneMatrix(float boneIdx) {
  return mat4(
    texelFetch(boneMatrixTexture, ivec2(0, boneIdx), 0),
    texelFetch(boneMatrixTexture, ivec2(1, boneIdx), 0),
    texelFetch(boneMatrixTexture, ivec2(2, boneIdx), 0),
    texelFetch(boneMatrixTexture, ivec2(3, boneIdx), 0));
}

void main() {
	mat4 skinMatrix =
                getBoneMatrix(inBoneIdx[0]) * inWeight[0] +
                getBoneMatrix(inBoneIdx[1]) * inWeight[1] +
                getBoneMatrix(inBoneIdx[2]) * inWeight[2] +
                getBoneMatrix(inBoneIdx[3]) * inWeight[3];

    vec4 worldPos = modelMatrix * skinMatrix * vec4(inPosition, 1.0);

	mat3 normalMatrix = mat3(modelMatrix);
	normalMatrix = inverse(normalMatrix);
	normalMatrix = transpose(normalMatrix);

	texCoords = vec2(textureMatrix * vec4(inTexCoords, 0.0, 1.0));

	fragNormal = normalize(normalMatrix * inNormal);
	fragPos = worldPos.xyz;

    gl_Position = viewProjMatrix * worldPos;
}`;
  var GeometryPassSkeletalAnimationShaderProgram = class extends ShaderProgram {
    constructor(gl) {
      super(
        gl,
        "GeometryPassSkeletalAnimation",
        geometryAnimationVertexShaderSrc,
        geometryFragmentShaderSrc
      );
      this.use();
    }
  };
  var shadowAnimationVertexShaderSrc = `#version 300 es
layout (location = 0) in vec3 inPosition;
layout (location = 1) in vec3 inNormal;
layout (location = 2) in vec2 inTexCoords;
layout (location = 3) in vec4 inWeight;
layout (location = 4) in vec4 inBoneIdx;

uniform mat4 lightSpaceMatrix;
uniform mat4 textureMatrix;
uniform mat4 modelMatrix;
uniform sampler2D boneMatrixTexture;

out vec2 texCoords;

mat4 getBoneMatrix(float boneIdx) {
  return mat4(
    texelFetch(boneMatrixTexture, ivec2(0, boneIdx), 0),
    texelFetch(boneMatrixTexture, ivec2(1, boneIdx), 0),
    texelFetch(boneMatrixTexture, ivec2(2, boneIdx), 0),
    texelFetch(boneMatrixTexture, ivec2(3, boneIdx), 0));
}

void main() {
	mat4 skinMatrix =
                getBoneMatrix(inBoneIdx[0]) * inWeight[0] +
                getBoneMatrix(inBoneIdx[1]) * inWeight[1] +
                getBoneMatrix(inBoneIdx[2]) * inWeight[2] +
                getBoneMatrix(inBoneIdx[3]) * inWeight[3];

    vec4 worldPos = modelMatrix * skinMatrix * vec4(inPosition, 1.0);

	texCoords = vec2(textureMatrix * vec4(inTexCoords, 0.0, 1.0));

    gl_Position = lightSpaceMatrix * worldPos;
}`;
  var DirectionalShadowSkeletalAnimationShaderProgram = class extends ShaderProgram {
    constructor(gl) {
      super(
        gl,
        "DirectionalShadowAnimated",
        shadowAnimationVertexShaderSrc,
        shadowFragmentShaderSrc
      );
      this.use();
    }
  };
  var pointShadowAnimationVertexShaderSrc = `#version 300 es
layout (location = 0) in vec3 inPosition;
layout (location = 1) in vec3 inNormal;
layout (location = 2) in vec2 inTexCoords;
layout (location = 3) in vec4 inWeight;
layout (location = 4) in vec4 inBoneIdx;

uniform mat4 lightSpaceMatrix;
uniform mat4 textureMatrix;
uniform mat4 modelMatrix;
uniform sampler2D boneMatrixTexture;

out vec3 fragPos;
out vec2 texCoords;

mat4 getBoneMatrix(float boneIdx) {
  return mat4(
    texelFetch(boneMatrixTexture, ivec2(0, boneIdx), 0),
    texelFetch(boneMatrixTexture, ivec2(1, boneIdx), 0),
    texelFetch(boneMatrixTexture, ivec2(2, boneIdx), 0),
    texelFetch(boneMatrixTexture, ivec2(3, boneIdx), 0));
}

void main() {
	mat4 skinMatrix =
                getBoneMatrix(inBoneIdx[0]) * inWeight[0] +
                getBoneMatrix(inBoneIdx[1]) * inWeight[1] +
                getBoneMatrix(inBoneIdx[2]) * inWeight[2] +
                getBoneMatrix(inBoneIdx[3]) * inWeight[3];

    vec4 worldPos = modelMatrix * skinMatrix * vec4(inPosition, 1.0);

	texCoords = vec2(textureMatrix * vec4(inTexCoords, 0.0, 1.0));
	fragPos = worldPos.xyz;

    gl_Position = lightSpaceMatrix * worldPos;
}`;
  var PointShadowSkeletalAnimationShaderProgram = class extends ShaderProgram {
    constructor(gl) {
      super(
        gl,
        "PointShadowSkeletalAnimation",
        pointShadowAnimationVertexShaderSrc,
        pointShadowFragmentShaderSrc
      );
      this.use();
    }
  };
  var shapesVertexShaderSrc = `#version 300 es
layout (location = 0) in vec3 inPosition;

uniform mat4 viewProjMatrix;

void main() {
    gl_Position = viewProjMatrix * vec4(inPosition, 1.0);
}`;
  var shapesFragmentSrc = `#version 300 es
precision highp float;

uniform vec4 colour;

out vec4 FragColor;

void main() {
    FragColor = colour;
}
`;
  var ShapesShaderProgram = class extends ShaderProgram {
    constructor(gl) {
      super(gl, "ShapesShaderProgram", shapesVertexShaderSrc, shapesFragmentSrc);
    }
  };
  var ShapesRenderPass = class {
    gl;
    shapesShaderProgram;
    constructor(gl, shapesShaderProgram) {
      this.gl = gl;
      this.shapesShaderProgram = shapesShaderProgram;
    }
    draw(scene, camera, showCullingShapes) {
      if (!scene.hasShapes() && !showCullingShapes) {
        return;
      }
      this.gl.disable(this.gl.DEPTH_TEST);
      this.shapesShaderProgram.use();
      const viewProjMatrixUL = this.shapesShaderProgram.getUniformLocation("viewProjMatrix");
      if (viewProjMatrixUL[1]) {
        camera.bindViewProjMatrix(this.gl, viewProjMatrixUL[0]);
      }
      scene.renderShapes(this.shapesShaderProgram);
      if (showCullingShapes) {
        scene.renderCullingShapes(this.shapesShaderProgram);
      }
    }
  };
  var blurMaskFragmentSrc = `#version 300 es
precision highp float;

out vec4 fragColor;
  
in vec2 texCoords;

uniform sampler2D image;
uniform sampler2D mask;

void main()
{             
    vec2 texOffset = vec2(1.0 / float(textureSize(image, 0).x), 1.0 / float(textureSize(image, 0).y)); // gets size of single texel
    vec3 noBlurResult = texture(image, texCoords).rgb;
    int useBlur = 0;
    const int kernel = 3;

    vec3 weightsum = vec3(0);
    vec3 accumulation = vec3(0);

    for(int x = -kernel; x <= kernel; ++x)
    {
        for(int y = -kernel; y <= kernel; ++y)
        {
            vec2 coord = texCoords + vec2(texOffset.x * float(x), texOffset.y * float(y));

            if (texture(mask, coord).r > 0.0) {
                useBlur = 1;
            }

            accumulation += texture(image, coord).rgb;
            weightsum += 1.0;
        }
    }

    vec3 result;
    if (useBlur == 1) {
        result = accumulation / weightsum;
    } else {
        result = noBlurResult;
    }
    
    fragColor = vec4(result, 1.0);
}`;
  var BlurMaskShaderProgram = class extends ShaderProgram {
    constructor(gl) {
      super(gl, "blurMask", screenQuadVertexSrc, blurMaskFragmentSrc);
      this.use();
    }
  };
  var Renderer3D = class extends RendererBase {
    // ---- Multi use ----
    screenQuadShaderProgram;
    downsampleShaderProgram;
    // -------------------
    // ---- Shadows ----
    directionalShadowShaderProgram;
    directionalShaderInstancedShaderProgram;
    directionalShadowSkeletalAnimationShaderProgram;
    directionalShadowRenderPass;
    pointShadowShaderProgram;
    pointShadowInstancedShaderProgram;
    pointShadowSkeletalAnimationShaderProgram;
    pointShadowRenderPass;
    // -----------------
    // ---- Deferred rendering ----
    geometryPassShaderProgram;
    geometryPassInstancedShaderProgram;
    geometryPassSkeletalAnimationShaderProgram;
    geometryRenderPass;
    decalPassShaderProgram;
    decalRenderPass;
    lightingPassShaderProgram;
    lightingRenderPass;
    // ----------------------------
    // ---- Skybox ----
    skyboxShaderProgram;
    useSkybox;
    skyboxRenderPass;
    // ----------------
    // ---- Particles ----
    particleShaderProgram;
    particleRenderPass;
    // -------------------
    // ---- Blur mask ----
    blurMaskFramebuffer;
    blurMaskRenderPass;
    // -------------------
    // ---- Volumetric God Rays ----
    volumetricLightingShaderProgram;
    volumetricCombineShaderProgram;
    useVolumetric;
    volumetricLightingPass;
    // -----------------------------
    // ---- Shapes ----
    showCullingShapes = false;
    shapesShaderProgram;
    shapesRenderPass;
    // ----------------
    // ---- Finished output ----
    finishedFramebuffer;
    finishedOutputRenderPass;
    // -------------------------
    constructor() {
      super();
      this.screenQuadShaderProgram = new ScreenQuadShaderProgram(this.gl);
      this.downsampleShaderProgram = new DownsampleShaderProgram(this.gl);
      this.directionalShadowShaderProgram = new DirectionalShadowShaderProgram(
        this.gl
      );
      this.directionalShaderInstancedShaderProgram = new DirectionalShadowInstancedShaderProgram(this.gl);
      this.directionalShadowSkeletalAnimationShaderProgram = new DirectionalShadowSkeletalAnimationShaderProgram(this.gl);
      this.directionalShadowRenderPass = new DirectionalShadowRenderPass(
        this.gl,
        this.directionalShadowShaderProgram,
        this.directionalShaderInstancedShaderProgram,
        this.directionalShadowSkeletalAnimationShaderProgram
      );
      this.pointShadowShaderProgram = new PointShadowShaderProgram(this.gl);
      this.pointShadowInstancedShaderProgram = new PointShadowInstancedShaderProgram(this.gl);
      this.pointShadowSkeletalAnimationShaderProgram = new PointShadowSkeletalAnimationShaderProgram(this.gl);
      this.pointShadowRenderPass = new PointShadowRenderPass(
        this.gl,
        this.pointShadowShaderProgram,
        this.pointShadowInstancedShaderProgram,
        this.pointShadowSkeletalAnimationShaderProgram
      );
      this.geometryPassShaderProgram = new GeometryPassShaderProgram(this.gl);
      this.geometryPassInstancedShaderProgram = new GeometryPassInstancedShaderProgram(this.gl);
      this.geometryPassSkeletalAnimationShaderProgram = new GeometryPassSkeletalAnimationShaderProgram(this.gl);
      this.geometryRenderPass = new GeometryRenderPass(
        this.gl,
        this.geometryPassShaderProgram,
        this.geometryPassInstancedShaderProgram,
        this.geometryPassSkeletalAnimationShaderProgram
      );
      this.decalPassShaderProgram = new DecalPassShaderProgram(this.gl);
      this.decalRenderPass = new DecalRenderPass(
        this.gl,
        this.decalPassShaderProgram,
        this.geometryRenderPass.outputFramebuffer
      );
      this.lightingPassShaderProgram = new LightingPassShaderProgram(this.gl);
      let textureArray = new Array();
      for (let i = 0; i < this.geometryRenderPass.outputFramebuffer.textures.length; i++) {
        textureArray.push(this.geometryRenderPass.outputFramebuffer.textures[i]);
      }
      textureArray.push(
        this.directionalShadowRenderPass.shadowBuffer.depthTexture
      );
      this.lightingRenderPass = new LightingRenderPass(
        this.gl,
        this.lightingPassShaderProgram,
        textureArray
      );
      this.skyboxShaderProgram = new SkyboxShaderProgram(this.gl);
      this.useSkybox = false;
      this.skyboxRenderPass = new SkyboxRenderPass(
        this.gl,
        this.skyboxShaderProgram
      );
      this.particleShaderProgram = new ParticleShaderProgram(this.gl);
      this.particleRenderPass = new ParticleRenderPass(
        this.gl,
        this.particleShaderProgram
      );
      this.blurMaskFramebuffer = new Framebuffer(
        this.gl,
        this.width,
        this.height,
        [
          new Texture(this.gl, false),
          new Texture(
            this.gl,
            false,
            this.gl.R8,
            this.gl.RED,
            this.gl.UNSIGNED_BYTE
          )
        ],
        null
      );
      this.blurMaskRenderPass = new ScreenQuadPass(
        this.gl,
        new BlurMaskShaderProgram(this.gl),
        this.blurMaskFramebuffer.textures
      );
      this.volumetricLightingPass = new VolumetricLightingPass(
        this.gl,
        new VolumetricLightingShaderProgram(this.gl),
        new VolumetricCombineShaderProgram(this.gl),
        this.screenQuadShaderProgram,
        this.geometryRenderPass.outputFramebuffer.textures[0],
        this.textureStore.getTexture("CSS:rgb(255, 255, 255"),
        this.directionalShadowRenderPass.shadowBuffer.depthTexture
      );
      this.useVolumetric = false;
      this.shapesShaderProgram = new ShapesShaderProgram(this.gl);
      this.shapesRenderPass = new ShapesRenderPass(
        this.gl,
        this.shapesShaderProgram
      );
      this.finishedFramebuffer = new Framebuffer(
        this.gl,
        this.width,
        this.height,
        [new Texture(this.gl, false)],
        null
      );
      this.particleRenderPass.outputBuffer = this.blurMaskFramebuffer;
      this.blurMaskRenderPass.outputFramebuffer = this.finishedFramebuffer;
      this.volumetricLightingPass.outputBuffer = this.finishedFramebuffer;
      this.finishedOutputRenderPass = new ScreenQuadPass(
        this.gl,
        this.downsampleShaderProgram,
        this.finishedFramebuffer.textures
      );
    }
    setSize(x, y, updateStyle = false) {
      super.setSize(x, y, updateStyle);
      this.geometryRenderPass.setResolution(this.width, this.height);
      this.decalRenderPass.setResolution(this.width, this.height);
      this.finishedFramebuffer.setProportions(this.width, this.height);
      this.blurMaskFramebuffer.setProportions(this.width, this.height);
      this.volumetricLightingPass.setResolution(
        this.displayWidth,
        this.displayHeight
      );
      this.volumetricLightingPass.setOutputResolution(this.width, this.height);
      this.downsampleShaderProgram.use();
      this.gl.uniform1i(
        this.downsampleShaderProgram.getUniformLocation("ssaaSamples")[0],
        Math.max(1, Math.ceil(this.ssaaFactor))
      );
    }
    setSkybox(path) {
      if (path != void 0) {
        this.skyboxRenderPass.setSkybox(this.textureStore.getCubeMap(path));
        this.useSkybox = true;
      } else {
        this.useSkybox = false;
      }
    }
    setFogDensity(density) {
      this.volumetricLightingPass.fogDensity = density;
    }
    /**
     * Resolution of the directional shadow map, in texels per side.
     */
    setShadowMappingResolution(resolution) {
      this.directionalShadowRenderPass.setShadowMappingResolution(resolution);
    }
    getShadowMappingResolution() {
      return this.directionalShadowRenderPass.getShadowMappingResolution();
    }
    /**
     * How many frames pass between directional shadow map updates. 1 means
     * every frame.
     */
    setShadowUpdateInterval(frames2) {
      this.directionalShadowRenderPass.updateInterval = Math.max(
        1,
        Math.round(frames2)
      );
    }
    getShadowUpdateInterval() {
      return this.directionalShadowRenderPass.updateInterval;
    }
    getFogRenderScale() {
      return this.volumetricLightingPass.renderScale;
    }
    getFogDensity() {
      return this.volumetricLightingPass.fogDensity;
    }
    /**
     * Raymarch steps in the volumetric pass. Clamped to the shader's maximum.
     */
    setFogSteps(steps) {
      this.volumetricLightingPass.steps = Math.min(
        Math.max(Math.round(steps), 1),
        64
      );
    }
    getFogSteps() {
      return this.volumetricLightingPass.steps;
    }
    setFogRenderScale(scale102) {
      this.volumetricLightingPass.setRenderScale(scale102);
    }
    setFogMaxDistance(distance42) {
      this.volumetricLightingPass.fogMaxDistance = distance42;
    }
    setFogBlur(blur) {
      this.volumetricLightingPass.blur = blur;
    }
    setFogTexture(path) {
      this.volumetricLightingPass.setFogTexture(
        this.textureStore.getTexture(path)
      );
    }
    render(scene, camera, cameraFrustum, saveScreenshot = false, screenshotName = "screencapture") {
      this.gl.enable(this.gl.DEPTH_TEST);
      scene.calculateAllTransforms();
      scene.updateTrees();
      scene.updateFrustumCulling([cameraFrustum]);
      this.directionalShadowRenderPass.draw(scene);
      this.pointShadowRenderPass.draw(scene, cameraFrustum);
      this.geometryRenderPass.draw(scene, camera, cameraFrustum);
      this.decalRenderPass.draw(
        scene,
        this.geometryRenderPass.outputFramebuffer,
        camera
      );
      this.particleRenderPass.bindFramebuffers();
      this.gl.clearColor(
        this.clearColour.r,
        this.clearColour.g,
        this.clearColour.b,
        this.clearColour.a
      );
      this.gl.clear(
        this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT | this.gl.STENCIL_BUFFER_BIT
      );
      this.lightingRenderPass.draw(scene, camera);
      this.geometryRenderPass.outputFramebuffer.bind(this.gl.READ_FRAMEBUFFER);
      this.gl.blitFramebuffer(
        0,
        0,
        this.width,
        this.height,
        0,
        0,
        this.width,
        this.height,
        this.gl.DEPTH_BUFFER_BIT,
        this.gl.NEAREST
      );
      if (this.useSkybox) {
        this.skyboxRenderPass.draw(camera);
      }
      this.particleRenderPass.draw(scene, camera);
      this.blurMaskRenderPass.draw();
      if (this.useVolumetric) {
        this.volumetricLightingPass.draw(scene, camera);
      }
      this.shapesRenderPass.draw(scene, camera, this.showCullingShapes);
      this.gl.viewport(0, 0, this.displayWidth, this.displayHeight);
      this.finishedOutputRenderPass.draw();
      if (saveScreenshot) {
        this.takeScreenshot(screenshotName);
      }
    }
  };
  var guiVertexShaderSrc = `#version 300 es
layout (location = 0) in vec3 inPosition;
layout (location = 1) in vec3 inNormal;
layout (location = 2) in vec2 inTexCoords;

uniform mat4 modelMatrix;
uniform mat4 textureMatrix;
uniform mat3 normalMatrix;
uniform mat4 viewProjMatrix;

out vec3 fragPos;
out vec3 fragNormal;
out vec2 texCoords;

void main() {
    vec4 worldPos = modelMatrix * vec4(inPosition, 1.0);
	texCoords = vec2(textureMatrix * vec4(inTexCoords, 0.0, 1.0));

	fragNormal = normalize(normalMatrix * inNormal);
	fragPos = worldPos.xyz;
    gl_Position = viewProjMatrix * worldPos;
}`;
  var guiFragmentSrc = `#version 300 es
precision highp float;

out vec4 FragColor;

in vec3 fragPos;
in vec3 fragNormal;
in vec2 texCoords;

uniform float overlayYAxisCutoff;
uniform vec3 overlayColour;
uniform sampler2D diffuse;

void main() {
  FragColor = texture(diffuse, texCoords).rgba;
  if (texCoords.y < overlayYAxisCutoff) {
    FragColor.rgb = FragColor.rgb + overlayColour;
  }
}
`;
  var GUIShaderProgram = class extends ShaderProgram {
    constructor(gl) {
      super(gl, "GUIShaderProgram", guiVertexShaderSrc, guiFragmentSrc);
    }
  };
  var Renderer2D = class extends RendererBase {
    // ---- Multi use ----
    screenQuadShaderProgram;
    // -------------------
    guiShaderProgram;
    constructor() {
      super();
      this.guiShaderProgram = new GUIShaderProgram(this.gl);
    }
    /**
     * Renderer2D draws straight to the canvas with no intermediate framebuffer,
     * so it has no way to resolve a supersampled image back down. Keep it at 1x.
     */
    setSSAAFactor(_factor) {
      super.setSSAAFactor(1);
    }
    render(scene, camera, saveScreenshot = false, screenshotName = "screencapture") {
      this.gl.disable(this.gl.DEPTH_TEST);
      this.gl.enable(this.gl.BLEND);
      this.gl.blendFunc(this.gl.ONE, this.gl.ONE_MINUS_SRC_ALPHA);
      this.gl.cullFace(this.gl.FRONT);
      this.gl.enable(this.gl.CULL_FACE);
      scene.calculateAllTransforms();
      this.gl.viewport(0, 0, this.width, this.height);
      this.gl.clearColor(
        this.clearColour.r,
        this.clearColour.g,
        this.clearColour.b,
        this.clearColour.a
      );
      this.gl.clear(
        this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT | this.gl.STENCIL_BUFFER_BIT
      );
      this.gl.bindFramebuffer(this.gl.DRAW_FRAMEBUFFER, null);
      this.guiShaderProgram.use();
      camera.bindViewProjMatrix(
        this.gl,
        this.guiShaderProgram.getUniformLocation("viewProjMatrix")[0]
      );
      scene.renderSceneInLayerOrder(this.guiShaderProgram);
      if (saveScreenshot) {
        this.takeScreenshot(screenshotName);
      }
    }
  };
  var indices2 = new Int32Array([
    // Far top
    3,
    7,
    // Far left
    3,
    1,
    // Far bottom
    1,
    5,
    // Far right
    5,
    7,
    // Left top
    2,
    3,
    // Right top
    6,
    7,
    // Left bottom
    0,
    1,
    // Right bottom
    4,
    5,
    // Near top
    2,
    6,
    // Near left
    2,
    0,
    // Near bottom
    0,
    4,
    // Near right
    6,
    4
  ]);
  var OBB = class extends Shape {
    originalVertices;
    originalNormals;
    transformedVertices;
    transformedNormals;
    transformMatrix;
    inverseMatrix;
    constructor() {
      super();
      this.originalVertices = new Array();
      this.originalNormals = new Array();
      this.transformedVertices = new Array();
      this.transformedNormals = new Array();
      this.transformMatrix = mat4_exports.create();
      this.inverseMatrix = mat4_exports.create();
      this.verticesNeedsUpdate = false;
      this.normalsNeedsUpdate = false;
      this.setMinAndMaxVectors(
        vec3_exports.fromValues(-0.5, -0.5, -0.5),
        vec3_exports.fromValues(0.5, 0.5, 0.5)
      );
    }
    setVertices(vertices) {
      this.originalVertices.length = 0;
      for (let vert of vertices) {
        this.originalVertices.push(vert);
      }
      this.verticesNeedsUpdate = true;
    }
    setNormals(normals) {
      this.originalNormals.length = 0;
      for (let norm of normals) {
        this.originalNormals.push(norm);
      }
      this.normalsNeedsUpdate = true;
    }
    /**
     * Creates an axis aligned bounding box (AABB).
     * @param minVec Corner for the lower bound.
     * @param maxVec Corner for the upper bound.
     */
    setMinAndMaxVectors(minVec, maxVec) {
      this.originalNormals.length = 0;
      this.originalNormals.push(vec3_exports.fromValues(1, 0, 0));
      this.originalNormals.push(vec3_exports.fromValues(0, 1, 0));
      this.originalNormals.push(vec3_exports.fromValues(0, 0, 1));
      this.originalVertices.length = 0;
      for (let i = 0; i < 8; i++) {
        this.originalVertices.push(vec3_exports.create());
      }
      vec3_exports.copy(this.originalVertices[0], minVec);
      vec3_exports.set(this.originalVertices[1], minVec[0], minVec[1], maxVec[2]);
      vec3_exports.set(this.originalVertices[2], minVec[0], maxVec[1], minVec[2]);
      vec3_exports.set(this.originalVertices[3], minVec[0], maxVec[1], maxVec[2]);
      vec3_exports.set(this.originalVertices[4], maxVec[0], minVec[1], minVec[2]);
      vec3_exports.set(this.originalVertices[5], maxVec[0], minVec[1], maxVec[2]);
      vec3_exports.set(this.originalVertices[6], maxVec[0], maxVec[1], minVec[2]);
      vec3_exports.copy(this.originalVertices[7], maxVec);
      this.normalsNeedsUpdate = true;
      this.verticesNeedsUpdate = true;
    }
    setMinAndMaxFromPointArray(pointArray) {
      if (pointArray == void 0 || pointArray.length == 0) {
        return;
      }
      this.originalNormals.length = 0;
      this.originalNormals.push(vec3_exports.fromValues(1, 0, 0));
      this.originalNormals.push(vec3_exports.fromValues(0, 1, 0));
      this.originalNormals.push(vec3_exports.fromValues(0, 0, 1));
      this.originalVertices.length = 0;
      let minVec = vec3_exports.fromValues(Infinity, Infinity, Infinity);
      let maxVec = vec3_exports.fromValues(-Infinity, -Infinity, -Infinity);
      for (const point of pointArray) {
        vec3_exports.min(minVec, minVec, point);
        vec3_exports.max(maxVec, maxVec, point);
      }
      for (let i = 0; i < 8; i++) {
        this.originalVertices.push(vec3_exports.create());
      }
      vec3_exports.copy(this.originalVertices[0], minVec);
      vec3_exports.set(this.originalVertices[1], minVec[0], minVec[1], maxVec[2]);
      vec3_exports.set(this.originalVertices[2], minVec[0], maxVec[1], minVec[2]);
      vec3_exports.set(this.originalVertices[3], minVec[0], maxVec[1], maxVec[2]);
      vec3_exports.set(this.originalVertices[4], maxVec[0], minVec[1], minVec[2]);
      vec3_exports.set(this.originalVertices[5], maxVec[0], minVec[1], maxVec[2]);
      vec3_exports.set(this.originalVertices[6], maxVec[0], maxVec[1], minVec[2]);
      vec3_exports.copy(this.originalVertices[7], maxVec);
      this.normalsNeedsUpdate = true;
      this.verticesNeedsUpdate = true;
    }
    setUpdateNeeded() {
      this.verticesNeedsUpdate = true;
      this.normalsNeedsUpdate = true;
    }
    setTransformMatrix(matrix) {
      this.transformMatrix = matrix;
      this.verticesNeedsUpdate = true;
      this.normalsNeedsUpdate = true;
    }
    setInverseMatrix(matrix) {
      this.inverseMatrix = matrix;
      this.verticesNeedsUpdate = true;
      this.normalsNeedsUpdate = true;
    }
    getTransformedVertices() {
      if (this.verticesNeedsUpdate) {
        this.transformedVertices.length = 0;
        let resultingMatrix = mat4_exports.mul(
          mat4_exports.create(),
          this.inverseMatrix,
          this.transformMatrix
        );
        for (const originalVertex of this.originalVertices) {
          this.transformedVertices.push(
            vec3_exports.transformMat4(vec3_exports.create(), originalVertex, resultingMatrix)
          );
        }
        this.verticesNeedsUpdate = false;
      }
      return this.transformedVertices;
    }
    getTransformedNormals() {
      if (this.normalsNeedsUpdate) {
        this.transformedNormals.length = 0;
        let resultingMatrix = mat4_exports.mul(
          mat4_exports.create(),
          this.inverseMatrix,
          this.transformMatrix
        );
        for (const originalNormal of this.originalNormals) {
          this.transformedNormals.push(
            vec3_exports.normalize(
              vec3_exports.create(),
              vec3_exports.transformMat3(
                vec3_exports.create(),
                originalNormal,
                mat3_exports.normalFromMat4(mat3_exports.create(), resultingMatrix)
              )
            )
          );
        }
        this.normalsNeedsUpdate = false;
      }
      return this.transformedNormals;
    }
    getTransformedEdges() {
      return this.getTransformedNormals();
    }
    getTransformedEdgeNormals() {
      return this.getTransformedNormals();
    }
    getTransformMatrix() {
      return this.transformMatrix;
    }
    getDrawingInfo() {
      return { indices: indices2, mode: WebGL2RenderingContext.LINES };
    }
  };
  var DirectionalLight = class {
    direction;
    colour;
    ambientMultiplier;
    shadowFocusPos;
    shadowCameraDistance;
    lightProjectionBoxSideLength;
    shadowsEnabled = true;
    lightSpaceMatrix;
    frustum;
    constructor() {
      this.direction = vec3_exports.fromValues(0, -1, -0.5);
      this.colour = vec3_exports.fromValues(0.2, 0.2, 0.2);
      this.ambientMultiplier = 0.1;
      this.lightProjectionBoxSideLength = 60;
      this.shadowFocusPos = vec3_exports.create();
      this.shadowCameraDistance = 40;
      this.lightSpaceMatrix = mat4_exports.create();
      this.frustum = new OBB();
      this.frustum.setMinAndMaxVectors(
        vec3_exports.fromValues(-1, -1, -1),
        vec3_exports.fromValues(1, 1, 1)
      );
    }
    bind(gl, shaderProgram) {
      const directionUL = shaderProgram.getUniformLocation(
        "directionalLight.direction"
      );
      if (directionUL[1]) {
        gl.uniform3fv(
          directionUL[0],
          vec3_exports.normalize(this.direction, this.direction)
        );
      }
      const colourUL = shaderProgram.getUniformLocation(
        "directionalLight.colour"
      );
      if (colourUL[1]) {
        gl.uniform3fv(colourUL[0], this.colour);
      }
      const ambientMultiplierUL = shaderProgram.getUniformLocation(
        "directionalLight.ambientMultiplier"
      );
      if (ambientMultiplierUL[1]) {
        gl.uniform1f(ambientMultiplierUL[0], this.ambientMultiplier);
      }
    }
    sendLightSpaceMatrix(gl, uniformLocation) {
      gl.uniformMatrix4fv(uniformLocation, false, this.lightSpaceMatrix);
    }
    calcAndSendLightSpaceMatrix(gl, uniformLocation) {
      let cameraPos = vec3_exports.clone(this.shadowFocusPos);
      let offsetVec = vec3_exports.scale(
        vec3_exports.create(),
        vec3_exports.normalize(vec3_exports.create(), this.direction),
        this.shadowCameraDistance
      );
      this.lightSpaceMatrix = mat4_exports.ortho(
        mat4_exports.create(),
        -this.lightProjectionBoxSideLength,
        this.lightProjectionBoxSideLength,
        -this.lightProjectionBoxSideLength,
        this.lightProjectionBoxSideLength,
        0.1,
        this.shadowCameraDistance * 2
      );
      vec3_exports.subtract(cameraPos, cameraPos, offsetVec);
      let lightView = mat4_exports.lookAt(
        mat4_exports.create(),
        cameraPos,
        this.shadowFocusPos,
        vec3_exports.fromValues(0, 1, 0)
      );
      mat4_exports.mul(this.lightSpaceMatrix, this.lightSpaceMatrix, lightView);
      gl.uniformMatrix4fv(uniformLocation, false, this.lightSpaceMatrix);
      this.frustum.setTransformMatrix(
        mat4_exports.invert(mat4_exports.create(), this.lightSpaceMatrix)
      );
    }
    getFrustum() {
      return this.frustum;
    }
  };
  var PointLight = class {
    gl;
    position = vec3_exports.fromValues(0, 0, 0);
    offset = vec3_exports.fromValues(0, 0, 0);
    colour = vec3_exports.fromValues(1, 1, 1);
    constant = 1;
    linear = 0.07;
    quadratic = 0.017;
    castShadow = false;
    nearPlaneShadowCamera = 0.1;
    // depthMapGenerated: boolean;
    // private radius: number; // TODO: implement light volumes
    pointShadowBuffer;
    pointShadowDepthMap;
    constructor(gl) {
      this.gl = gl;
      this.pointShadowDepthMap = new CubeMap(
        this.gl,
        false,
        this.gl.DEPTH_COMPONENT32F,
        this.gl.DEPTH_COMPONENT,
        this.gl.FLOAT
      );
      this.pointShadowDepthMap.setTextureData(null, 501, 501);
      this.pointShadowBuffer = new Framebuffer(
        this.gl,
        501,
        501,
        [],
        this.pointShadowDepthMap
      );
    }
    reset() {
      this.position = vec3_exports.fromValues(0, 0, 0);
      this.offset = vec3_exports.fromValues(0, 0, 0);
      this.colour = vec3_exports.fromValues(1, 1, 1);
      this.constant = 1;
      this.linear = 0.07;
      this.quadratic = 0.017;
      this.castShadow = false;
    }
    setShadowBufferResolution(res) {
      this.pointShadowBuffer.setProportions(res, res);
    }
    bind(lightIndex, depthMapIndex, shaderProgram) {
      let ul = shaderProgram.getUniformLocation(
        "pointLights[" + lightIndex + "].position"
      );
      if (ul[1]) {
        this.gl.uniform3fv(
          ul[0],
          vec3_exports.add(vec3_exports.create(), this.position, this.offset)
        );
      }
      ul = shaderProgram.getUniformLocation(
        "pointLights[" + lightIndex + "].colour"
      );
      if (ul[1]) {
        this.gl.uniform3fv(ul[0], this.colour);
      }
      ul = shaderProgram.getUniformLocation(
        "pointLights[" + lightIndex + "].constant"
      );
      if (ul[1]) {
        this.gl.uniform1f(ul[0], this.constant);
      }
      ul = shaderProgram.getUniformLocation(
        "pointLights[" + lightIndex + "].linear"
      );
      if (ul[1]) {
        this.gl.uniform1f(ul[0], this.linear);
      }
      ul = shaderProgram.getUniformLocation(
        "pointLights[" + lightIndex + "].quadratic"
      );
      if (ul[1]) {
        this.gl.uniform1f(ul[0], this.quadratic);
      }
      ul = shaderProgram.getUniformLocation(
        "pointLights[" + lightIndex + "].pointDepthMapIndex"
      );
      if (ul[1]) {
        this.gl.uniform1i(ul[0], this.castShadow ? depthMapIndex : -1);
      }
    }
    getFrustum() {
      let radius = (-this.linear + Math.sqrt(
        this.linear * this.linear - 4 * this.quadratic * (this.constant - 256 / 5)
      )) / (2 * this.quadratic);
      let obb = new OBB();
      obb.setMinAndMaxVectors(
        vec3_exports.add(
          vec3_exports.create(),
          vec3_exports.add(vec3_exports.create(), this.position, this.offset),
          vec3_exports.fromValues(-radius, -radius, -radius)
        ),
        vec3_exports.add(
          vec3_exports.create(),
          vec3_exports.add(vec3_exports.create(), this.position, this.offset),
          vec3_exports.fromValues(radius, radius, radius)
        )
      );
      return obb;
    }
  };
  var GraphicsBundle = class {
    gl;
    transform;
    textureMatrix;
    diffuse;
    specular;
    emission;
    emissionColor;
    receivesDecals = true;
    graphicsObject;
    enabled;
    layer;
    // A number corresponding to which layer this will be drawn when using Scene.renderSceneInLayerOrder, should be >= 0 and a higher number means being drawn later
    instanced;
    instancedTransforms;
    transformsActive = 0;
    instanceVBO;
    minPositions = vec3_exports.create();
    maxPositions = vec3_exports.create();
    // This can be filled with custom uniforms that will be attempted to be applied when draw is called. The key is the name of the uniform, and the value is an object with the function to call to set the uniform, along with the arguments for that function.
    customUniformsMap = /* @__PURE__ */ new Map();
    constructor(gl, diffuse, specular, graphicsObject, emissionMap, instanced = false) {
      this.gl = gl;
      this.diffuse = diffuse;
      this.specular = specular;
      if (emissionMap != void 0) {
        this.emission = emissionMap;
      } else {
        this.emission = new Texture(this.gl);
        this.emission.setTextureData(new Uint8Array([0, 0, 0, 0]), 1, 1);
      }
      this.emissionColor = vec3_exports.fromValues(0, 0, 0);
      this.transform = new Transform();
      this.textureMatrix = mat4_exports.create();
      this.graphicsObject = graphicsObject;
      this.updateMinAndMaxPositions();
      this.enabled = true;
      this.instanced = instanced;
      this.instancedTransforms = new Array();
      this.instanceVBO = null;
      if (this.instanced && this.graphicsObject != void 0) {
        this.graphicsObject.bindVAO();
        this.instanceVBO = this.gl.createBuffer();
        this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.instanceVBO);
        this.gl.bufferData(this.gl.ARRAY_BUFFER, 0, this.gl.STATIC_DRAW);
        graphicsObject.setupInstancedVertexAttributePointers();
        this.graphicsObject.unbindVAO();
      }
      this.layer = 0;
    }
    updateInstanceBuffer() {
      if (!this.instanced) {
        console.warn(
          "Trying to update instance buffer for a non instanced object"
        );
        return;
      }
      this.graphicsObject.bindVAO();
      let data = new Array();
      this.transformsActive = 0;
      this.instancedTransforms.forEach((value, index) => {
        if (!value.enabled) {
          return;
        }
        data.push(...value.matrix);
        this.transformsActive++;
      });
      this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.instanceVBO);
      this.gl.bufferData(
        this.gl.ARRAY_BUFFER,
        new Float32Array(data),
        this.gl.DYNAMIC_DRAW
      );
      this.graphicsObject.unbindVAO();
    }
    updateMinAndMaxPositions() {
      if (this.graphicsObject != void 0) {
        const pointArray = this.graphicsObject.getVertexPositions();
        if (pointArray != void 0 && pointArray.length > 0) {
          vec3_exports.set(this.minPositions, Infinity, Infinity, Infinity);
          vec3_exports.set(this.maxPositions, -Infinity, -Infinity, -Infinity);
          for (const point of pointArray) {
            vec3_exports.min(this.minPositions, this.minPositions, point);
            vec3_exports.max(this.maxPositions, this.maxPositions, point);
          }
        }
      }
    }
    getMinAndMaxPositions() {
      return { min: this.minPositions, max: this.maxPositions };
    }
    draw(shaderProgram) {
      if (this.enabled) {
        this.diffuse.bind(
          shaderProgram.getTextureIndexFromSamplerUniformName("diffuse")
        );
        this.specular.bind(
          shaderProgram.getTextureIndexFromSamplerUniformName(
            "material.specular"
          )
        );
        this.emission.bind(
          shaderProgram.getTextureIndexFromSamplerUniformName(
            "material.emission"
          )
        );
        let emissionColorU = shaderProgram.getUniformLocation("emissionColor");
        if (emissionColorU[1]) {
          this.gl.uniform3fv(emissionColorU[0], this.emissionColor);
        }
        let decalMaskU = shaderProgram.getUniformLocation("decalMask");
        if (decalMaskU[1]) {
          this.gl.uniform1f(decalMaskU[0], this.receivesDecals ? 1 : 0.5);
        }
        let modelReturn = shaderProgram.getUniformLocation("modelMatrix");
        if (modelReturn[1]) {
          this.gl.uniformMatrix4fv(modelReturn[0], false, this.transform.matrix);
        }
        let textureReturn = shaderProgram.getUniformLocation("textureMatrix");
        if (textureReturn[1]) {
          this.gl.uniformMatrix4fv(textureReturn[0], false, this.textureMatrix);
        }
        let normalReturn = shaderProgram.getUniformLocation("normalMatrix");
        if (normalReturn[1]) {
          this.gl.uniformMatrix3fv(
            normalReturn[0],
            false,
            this.transform.normalMatrix
          );
        }
        for (let customUniform of this.customUniformsMap) {
          let customUniformReturn = shaderProgram.getUniformLocation(customUniform[0]);
          if (customUniformReturn[1]) {
            customUniform[1].setUniformFunction.call(
              null,
              customUniformReturn[0],
              ...customUniform[1].args
            );
          }
        }
        if (this.instanced) {
          if (this.instancedTransforms.length <= 0) {
            return;
          }
          if (this.transformsActive <= 0) {
            return;
          }
          this.graphicsObject.bindVAO();
          this.gl.drawArraysInstanced(
            this.gl.TRIANGLES,
            0,
            this.graphicsObject.getNumVertices(),
            this.transformsActive
          );
          this.graphicsObject.unbindVAO();
        } else {
          this.graphicsObject.draw(shaderProgram);
        }
        for (let customUniform of this.customUniformsMap) {
          let customUniformReturn = shaderProgram.getUniformLocation(customUniform[0]);
          if (customUniformReturn[1]) {
            customUniform[1].setUniformFunction.call(
              null,
              customUniformReturn[0],
              ...customUniform[1].defaultArgs
            );
          }
        }
      }
    }
  };
  function getDefaultModifier() {
    return {
      boxMin: vec3_exports.create(),
      boxMax: vec3_exports.create(),
      direction: vec3_exports.fromValues(0, 1, 0),
      degreesMin: 0,
      degreesMax: 360,
      amplitudeMin: 0,
      amplitudeMax: 0,
      keyframes: []
    };
  }
  function applyOptionalModifierOnModifier(modifier, optionalModifier) {
    modifier.boxMin = optionalModifier.boxMin ?? modifier.boxMin;
    modifier.boxMax = optionalModifier.boxMax ?? modifier.boxMax;
    modifier.direction = optionalModifier.direction ?? modifier.direction;
    modifier.degreesMin = optionalModifier.degreesMin ?? modifier.degreesMin;
    modifier.degreesMax = optionalModifier.degreesMax ?? modifier.degreesMax;
    modifier.amplitudeMin = optionalModifier.amplitudeMin ?? modifier.amplitudeMin;
    modifier.amplitudeMax = optionalModifier.amplitudeMax ?? modifier.amplitudeMax;
    modifier.keyframes = optionalModifier.keyframes ?? modifier.keyframes;
  }
  function randomizeBasedOnModifier(modifier, keyframeProgress) {
    let returnVector = vec3_exports.create();
    if (modifier.amplitudeMin != 0 || modifier.amplitudeMax != 0) {
      vec3_exports.transformQuat(
        returnVector,
        modifier.direction,
        quat_exports.setAxisAngle(
          quat_exports.create(),
          vec3_exports.random(vec3_exports.create(), 1),
          Math.PI / 180 * (Math.random() * (modifier.degreesMax - modifier.degreesMin) + modifier.degreesMin)
        )
      );
      vec3_exports.scale(
        returnVector,
        returnVector,
        Math.random() * (modifier.amplitudeMax - modifier.amplitudeMin) + modifier.amplitudeMin
      );
    }
    vec3_exports.add(
      returnVector,
      returnVector,
      vec3_exports.fromValues(
        (modifier.boxMax[0] - modifier.boxMin[0]) * Math.random() + modifier.boxMin[0],
        (modifier.boxMax[1] - modifier.boxMin[1]) * Math.random() + modifier.boxMin[1],
        (modifier.boxMax[2] - modifier.boxMin[2]) * Math.random() + modifier.boxMin[2]
      )
    );
    if (modifier.keyframes.length > 0) {
      let indexProgress = Math.max(0, keyframeProgress) % 1 * (modifier.keyframes.length - 1);
      let lower = Math.floor(indexProgress);
      let upper = lower + 1;
      let progressBetween = indexProgress - lower;
      if (upper >= modifier.keyframes.length) {
        upper = lower;
      }
      vec3_exports.scaleAndAdd(
        returnVector,
        returnVector,
        modifier.keyframes[lower],
        1 - progressBetween
      );
      vec3_exports.scaleAndAdd(
        returnVector,
        returnVector,
        modifier.keyframes[upper],
        progressBetween
      );
    }
    return returnVector;
  }
  var ParticleSpawner = class extends GraphicsObject {
    startTexture;
    endTexture;
    fadePerSecond = 0;
    fadePerSecondSquared = 0;
    textureChangePerSecond = 0;
    sizeChangePerSecond = 1;
    lifeTime = 1;
    position = vec3_exports.create();
    offset = vec3_exports.create();
    keyframeDuplicationFactor = 1;
    attachedPointLight = null;
    // Below modifiers are applied when particles respawn in the update function
    _randomPositionModifier = getDefaultModifier();
    // Relative to postion + offset
    get randomPositionModifier() {
      return this._randomPositionModifier;
    }
    set randomPositionModifier(modifier) {
      applyOptionalModifierOnModifier(this._randomPositionModifier, modifier);
    }
    _randomSizeModifier = { sizeMin: 0.1, sizeMax: 0.1 };
    get randomSizeModifier() {
      return this._randomSizeModifier;
    }
    set randomSizeModifier(modifier) {
      this._randomSizeModifier.sizeMin = modifier.sizeMin ?? this._randomSizeModifier.sizeMin;
      this._randomSizeModifier.sizeMax = modifier.sizeMax ?? this._randomSizeModifier.sizeMax;
    }
    _randomStartVelModifier = getDefaultModifier();
    get randomStartVelModifier() {
      return this._randomStartVelModifier;
    }
    set randomStartVelModifier(modifier) {
      applyOptionalModifierOnModifier(this._randomStartVelModifier, modifier);
    }
    _randomAccelerationModifier = getDefaultModifier();
    get randomAccelerationModifier() {
      return this._randomAccelerationModifier;
    }
    set randomAccelerationModifier(modifier) {
      applyOptionalModifierOnModifier(this._randomAccelerationModifier, modifier);
    }
    fadeOut = false;
    updateOnce = false;
    // Private
    numParticles = 0;
    vertices;
    indices;
    instanceVBO;
    resetTimer = 0;
    fadeOutTimer = 0;
    constructor(gl, texture, numberOfStartingParticles = 0) {
      super(gl);
      this.startTexture = texture;
      this.endTexture = texture;
      this.bindVAO();
      this.instanceVBO = this.gl.createBuffer();
      this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.instanceVBO);
      this.gl.bufferData(
        this.gl.ARRAY_BUFFER,
        numberOfStartingParticles * 11 * 4,
        this.gl.DYNAMIC_DRAW
      );
      this.setupInstancedVertexAttributePointers();
      this.unbindVAO();
      this.vertices = new Float32Array([
        // positions  // uv
        -0.5,
        0.5,
        0,
        1,
        -0.5,
        -0.5,
        0,
        0,
        0.5,
        -0.5,
        1,
        0,
        0.5,
        0.5,
        1,
        1
      ]);
      this.indices = new Int32Array([
        0,
        1,
        2,
        0,
        2,
        3
      ]);
      this.setVertexData(this.vertices);
      this.setIndexData(this.indices);
      this.numParticles = numberOfStartingParticles;
    }
    setupVertexAttributePointers() {
      const stride = 4 * 4;
      this.gl.vertexAttribPointer(0, 2, this.gl.FLOAT, false, stride, 0);
      this.gl.enableVertexAttribArray(0);
      this.gl.vertexAttribPointer(1, 2, this.gl.FLOAT, false, stride, 2 * 4);
      this.gl.enableVertexAttribArray(1);
    }
    setupInstancedVertexAttributePointers() {
      const stride = 11 * 4;
      this.gl.vertexAttribPointer(2, 3, this.gl.FLOAT, false, stride, 0);
      this.gl.enableVertexAttribArray(2);
      this.gl.vertexAttribDivisor(2, 1);
      this.gl.vertexAttribPointer(3, 1, this.gl.FLOAT, false, stride, 3 * 4);
      this.gl.enableVertexAttribArray(3);
      this.gl.vertexAttribDivisor(3, 1);
      this.gl.vertexAttribPointer(4, 3, this.gl.FLOAT, false, stride, 4 * 4);
      this.gl.enableVertexAttribArray(4);
      this.gl.vertexAttribDivisor(4, 1);
      this.gl.vertexAttribPointer(5, 1, this.gl.FLOAT, false, stride, 7 * 4);
      this.gl.enableVertexAttribArray(5);
      this.gl.vertexAttribDivisor(5, 1);
      this.gl.vertexAttribPointer(6, 3, this.gl.FLOAT, false, stride, 8 * 4);
      this.gl.enableVertexAttribArray(6);
      this.gl.vertexAttribDivisor(6, 1);
    }
    setNumParticles(amount) {
      this.numParticles = amount;
      this.bindVAO();
      this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.instanceVBO);
      this.gl.bufferData(
        this.gl.ARRAY_BUFFER,
        this.numParticles * 11 * 4,
        this.gl.DYNAMIC_DRAW
      );
      this.unbindVAO();
    }
    /**
     * Usese position, offset and randomModifier variables for initializing the particles
     */
    initAllParticles() {
      const tempFadeOut = this.fadeOut;
      const tempFadeOutTimer = this.fadeOutTimer;
      this.fadeOut = false;
      this.update(this.lifeTime);
      this.fadeOut = tempFadeOut;
      this.fadeOutTimer = tempFadeOutTimer;
    }
    getNumberOfParticles() {
      return this.numParticles;
    }
    setParticleData(particleIndex, startPosition, size, startVel, acceleration, startTime) {
      if (particleIndex > this.numParticles) {
        return false;
      }
      let time = (Date.now() - applicationStartTime) * 1e-3;
      if (startTime != void 0) {
        time = startTime;
      }
      let data = new Float32Array([
        startPosition[0],
        startPosition[1],
        startPosition[2],
        size,
        startVel[0],
        startVel[1],
        startVel[2],
        time,
        acceleration[0],
        acceleration[1],
        acceleration[2]
      ]);
      this.bufferSubDataUpdate(particleIndex * 11, data);
      if (this.attachedPointLight != void 0) {
        this.attachedPointLight.position = startPosition;
      }
      return true;
    }
    setParticleStartPosition(particleIndex, position) {
      if (particleIndex > this.numParticles) {
        return false;
      }
      this.bufferSubDataUpdate(particleIndex * 11, new Float32Array(position));
      return true;
    }
    setParticleSize(particleIndex, size) {
      if (particleIndex > this.numParticles) {
        return false;
      }
      this.bufferSubDataUpdate(particleIndex * 11 + 3, new Float32Array([size]));
      return true;
    }
    setParticleStartVelocity(particleIndex, vel) {
      if (particleIndex > this.numParticles) {
        return false;
      }
      this.bufferSubDataUpdate(particleIndex * 11 + 4, new Float32Array(vel));
      return true;
    }
    setParticleStartTime(particleIndex, time) {
      if (particleIndex > this.numParticles) {
        return false;
      }
      this.bufferSubDataUpdate(particleIndex * 11 + 7, new Float32Array([time]));
      return true;
    }
    resetParticleStartTime(particleIndex) {
      if (particleIndex > this.numParticles) {
        return false;
      }
      this.bufferSubDataUpdate(
        particleIndex * 11 + 7,
        new Float32Array([(Date.now() - applicationStartTime) * 1e-3])
      );
      return true;
    }
    setParticleAcceleration(particleIndex, acc) {
      if (particleIndex > this.numParticles) {
        return false;
      }
      this.bufferSubDataUpdate(particleIndex * 11 + 8, new Float32Array(acc));
      return true;
    }
    bufferSubDataUpdate(start, data) {
      if (start > this.numParticles * 11) {
        return false;
      }
      this.bindVAO();
      this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.instanceVBO);
      this.gl.bufferSubData(this.gl.ARRAY_BUFFER, start * 4, data);
      this.unbindVAO();
      return true;
    }
    getNumVertices() {
      return this.indices.length;
    }
    /**
     *
     * @param dt delta time
     * @returns if this particle should keep existing
     */
    update(dt) {
      if (this.fadeOut) {
        this.fadeOutTimer += dt;
        if (this.fadeOutTimer >= this.lifeTime) {
          return false;
        }
        return true;
      }
      let currentParticle = Math.floor(
        this.resetTimer / Math.max(this.lifeTime, 1e-5) * this.getNumberOfParticles()
      );
      this.resetTimer += dt;
      let endParticle = Math.floor(
        this.resetTimer / Math.max(this.lifeTime, 1e-5) * this.getNumberOfParticles()
      );
      this.fadeOutTimer = 0;
      if (endParticle > this.getNumberOfParticles() && this.updateOnce) {
        endParticle = this.getNumberOfParticles();
        this.fadeOut = true;
      }
      for (currentParticle; currentParticle < endParticle; currentParticle++) {
        const particleIndex = currentParticle % this.getNumberOfParticles();
        const keyframeProgress = particleIndex / this.getNumberOfParticles() * this.keyframeDuplicationFactor;
        this.setParticleData(
          particleIndex,
          vec3_exports.add(
            vec3_exports.create(),
            vec3_exports.add(vec3_exports.create(), this.position, this.offset),
            randomizeBasedOnModifier(
              this.randomPositionModifier,
              keyframeProgress
            )
          ),
          (this.randomSizeModifier.sizeMax - this.randomSizeModifier.sizeMin) * Math.random() + this.randomSizeModifier.sizeMin,
          randomizeBasedOnModifier(this.randomStartVelModifier, keyframeProgress),
          randomizeBasedOnModifier(
            this.randomAccelerationModifier,
            keyframeProgress
          )
        );
      }
      while (this.resetTimer > this.lifeTime) {
        this.resetTimer -= this.lifeTime;
      }
      return true;
    }
    draw(shaderProgram) {
      this.bindVAO();
      this.startTexture.bind(
        shaderProgram.getTextureIndexFromSamplerUniformName("texture0")
      );
      this.endTexture.bind(
        shaderProgram.getTextureIndexFromSamplerUniformName("texture1")
      );
      this.gl.uniform1f(
        shaderProgram.getUniformLocation("fadePerSecond")[0],
        this.fadePerSecond
      );
      this.gl.uniform1f(
        shaderProgram.getUniformLocation("fadePerSecondSquared")[0],
        this.fadePerSecondSquared
      );
      this.gl.uniform1f(
        shaderProgram.getUniformLocation("textureChangePerSecond")[0],
        this.textureChangePerSecond
      );
      this.gl.uniform1f(
        shaderProgram.getUniformLocation("sizeChangePerSecond")[0],
        this.sizeChangePerSecond
      );
      this.gl.uniform1f(
        shaderProgram.getUniformLocation("lifeTime")[0],
        this.lifeTime
      );
      this.gl.drawElementsInstanced(
        this.gl.TRIANGLES,
        6,
        this.gl.UNSIGNED_INT,
        0,
        this.getNumberOfParticles()
      );
      this.unbindVAO();
    }
  };
  var Decal = class {
    position = vec3_exports.create();
    rotation = quat_exports.create();
    size = vec3_exports.fromValues(1, 1, 1);
    texture;
    colour = vec3_exports.fromValues(1, 1, 1);
    opacity = 1;
    projectionAxis = vec3_exports.fromValues(0, 1, 0);
    normalThreshold = 0.15;
    excludeCentre = vec3_exports.create();
    excludeRadius = 0;
    lifeTime = Infinity;
    fadeDuration = 2;
    growDuration = 0;
    growFromScale = 0.25;
    age = 0;
    targetSize = vec3_exports.create();
    sizeInitialised = false;
    baseOpacity = 1;
    matrix = mat4_exports.create();
    invMatrix = mat4_exports.create();
    constructor(texture) {
      this.texture = texture;
    }
    setOpacity(opacity) {
      this.opacity = opacity;
      this.baseOpacity = opacity;
    }
    update(dt) {
      this.age += dt;
      if (this.growDuration > 0) {
        if (!this.sizeInitialised) {
          vec3_exports.copy(this.targetSize, this.size);
          this.sizeInitialised = true;
        }
        const t = Math.min(1, this.age / this.growDuration);
        const eased = 1 - (1 - t) * (1 - t);
        const scale102 = this.growFromScale + (1 - this.growFromScale) * eased;
        this.size[0] = this.targetSize[0] * scale102;
        this.size[2] = this.targetSize[2] * scale102;
      }
      if (this.lifeTime === Infinity) {
        return true;
      }
      this.lifeTime -= dt;
      if (this.lifeTime <= 0) {
        return false;
      }
      if (this.lifeTime < this.fadeDuration) {
        this.opacity = this.baseOpacity * (this.lifeTime / this.fadeDuration);
      }
      return true;
    }
    /**
     * World-to-decal-box matrix, where the box interior is -0.5..0.5 per axis.
     */
    getInverseMatrix() {
      this.updateMatrices();
      return this.invMatrix;
    }
    /** Decal-box-to-world matrix, the inverse of {@link getInverseMatrix}. */
    getMatrix() {
      this.updateMatrices();
      return this.matrix;
    }
    updateMatrices() {
      mat4_exports.fromRotationTranslation(this.matrix, this.rotation, this.position);
      mat4_exports.scale(this.matrix, this.matrix, this.size);
      mat4_exports.invert(this.invMatrix, this.matrix);
    }
    getScreenBounds(viewProjMatrix, outMin, outMax) {
      const m = this.getMatrix();
      mat4_exports.multiply(decalViewProj, viewProjMatrix, m);
      vec2_exports.set(outMin, Infinity, Infinity);
      vec2_exports.set(outMax, -Infinity, -Infinity);
      let anyInFront = false;
      let anyBehind = false;
      for (let i = 0; i < 8; i++) {
        const corner = boxCorners[i];
        const x = decalViewProj[0] * corner[0] + decalViewProj[4] * corner[1] + decalViewProj[8] * corner[2] + decalViewProj[12];
        const y = decalViewProj[1] * corner[0] + decalViewProj[5] * corner[1] + decalViewProj[9] * corner[2] + decalViewProj[13];
        const w = decalViewProj[3] * corner[0] + decalViewProj[7] * corner[1] + decalViewProj[11] * corner[2] + decalViewProj[15];
        if (w <= 1e-5) {
          anyBehind = true;
          continue;
        }
        anyInFront = true;
        const sx = x / w * 0.5 + 0.5;
        const sy = y / w * 0.5 + 0.5;
        outMin[0] = Math.min(outMin[0], sx);
        outMin[1] = Math.min(outMin[1], sy);
        outMax[0] = Math.max(outMax[0], sx);
        outMax[1] = Math.max(outMax[1], sy);
      }
      if (!anyInFront) {
        return false;
      }
      if (anyBehind) {
        vec2_exports.set(outMin, 0, 0);
        vec2_exports.set(outMax, 1, 1);
      }
      return true;
    }
  };
  var decalViewProj = mat4_exports.create();
  var boxCorners = [
    [-0.5, -0.5, -0.5],
    [0.5, -0.5, -0.5],
    [-0.5, 0.5, -0.5],
    [0.5, 0.5, -0.5],
    [-0.5, -0.5, 0.5],
    [0.5, -0.5, 0.5],
    [-0.5, 0.5, 0.5],
    [0.5, 0.5, 0.5]
  ];
  var AnimatedGraphicsBundle = class extends GraphicsBundle {
    boneTextures;
    noSkinBoneTexture;
    bindPoses;
    graphicsObjectAndGltfObject;
    animationTimer;
    diffuseTextures;
    constructor(gl, diffuse, specular, graphicsObjectAndGltfObject, emissionMap) {
      super(gl, diffuse, specular, null, emissionMap, false);
      this.boneTextures = [];
      this.bindPoses = [];
      for (let i = 0; i < graphicsObjectAndGltfObject.gltfObject.skins.length; i++) {
        this.boneTextures.push(
          new Texture(gl, false, gl.RGBA32F, gl.RGBA, gl.FLOAT)
        );
        this.bindPoses.push([]);
      }
      this.noSkinBoneTexture = new Texture(
        gl,
        false,
        gl.RGBA32F,
        gl.RGBA,
        gl.FLOAT
      );
      this.graphicsObjectAndGltfObject = graphicsObjectAndGltfObject;
      this.animationTimer = 0;
      this.updateMinAndMaxPositions();
    }
    updateMinAndMaxPositions() {
      if (this.graphicsObjectAndGltfObject == void 0) {
        return;
      }
      let pointArray = [];
      for (const go of this.graphicsObjectAndGltfObject.gos) {
        pointArray.push(...go.getVertexPositions());
      }
      if (pointArray != void 0 && pointArray.length > 0) {
        vec3_exports.set(this.minPositions, Infinity, Infinity, Infinity);
        vec3_exports.set(this.maxPositions, -Infinity, -Infinity, -Infinity);
        for (const point of pointArray) {
          vec3_exports.min(this.minPositions, this.minPositions, point);
          vec3_exports.max(this.maxPositions, this.maxPositions, point);
        }
      }
    }
    /**
     *
     * @param animationIndex
     * @param dt
     * @param originNode Name of the origin node
     * @param originTranslationMultiplierVector Vector to multiply the origin translation by, set this to 0 along the axises where you want to avoid movement from animation
     * @param lowerBound
     * @param upperBound
     * @returns
     */
    animate(animationIndex, dt, originNode = "", originTranslationMultiplierVector = vec3_exports.fromValues(1, 1, 1), lowerBound = 0, upperBound) {
      if (this.graphicsObjectAndGltfObject.gltfObject == void 0) {
        return -1;
      }
      this.animationTimer += dt;
      let timeIdx = 0;
      if (upperBound != void 0) {
        timeIdx = this.graphicsObjectAndGltfObject.gltfObject.animate(
          animationIndex,
          this.animationTimer % (upperBound - lowerBound) + lowerBound
        );
      } else {
        timeIdx = this.graphicsObjectAndGltfObject.gltfObject.animate(
          animationIndex,
          this.animationTimer
        );
      }
      for (let i = 0; i < this.bindPoses.length; i++) {
        if (this.bindPoses[i].length == 0) {
          this.bindPoses[i] = this.graphicsObjectAndGltfObject.gltfObject.getBindPose(i);
        }
      }
      if (originNode != "") {
        let nodeIndex = this.graphicsObjectAndGltfObject.gltfObject.nodeNameToIndexMap.get(
          originNode
        );
        if (nodeIndex != void 0) {
          let originPos = this.graphicsObjectAndGltfObject.gltfObject.nodes[nodeIndex].transform.position;
          vec3_exports.mul(originPos, originPos, originTranslationMultiplierVector);
        }
      }
      for (let i = 0; i < this.boneTextures.length; i++) {
        let boneMatrices = this.graphicsObjectAndGltfObject.gltfObject.getBoneMatrices(i);
        for (let j = 0; j < boneMatrices.length; j++) {
          mat4_exports.mul(boneMatrices[j], boneMatrices[j], this.bindPoses[i][j]);
        }
        this.boneTextures[i].setTextureData(
          this.createBoneTextureData(boneMatrices),
          4,
          boneMatrices.length
        );
      }
      return timeIdx;
    }
    createBoneTextureData(boneMatrices) {
      let bonesTextureData = new Float32Array(boneMatrices.length * 16);
      for (let i = 0; i < boneMatrices.length; i++) {
        for (let j = 0; j < 16; j++) {
          bonesTextureData[i * 16 + j] = boneMatrices[i][j];
        }
      }
      return bonesTextureData;
    }
    draw(shaderProgram) {
      if (!this.enabled) {
        return;
      }
      this.diffuse.bind(
        shaderProgram.getTextureIndexFromSamplerUniformName("diffuse")
      );
      this.specular.bind(
        shaderProgram.getTextureIndexFromSamplerUniformName("material.specular")
      );
      this.emission.bind(
        shaderProgram.getTextureIndexFromSamplerUniformName("material.emission")
      );
      let emissionColorU = shaderProgram.getUniformLocation("emissionColor");
      if (emissionColorU[1]) {
        this.gl.uniform3fv(emissionColorU[0], this.emissionColor);
      }
      let modelReturn = shaderProgram.getUniformLocation("modelMatrix");
      if (modelReturn[1]) {
        this.gl.uniformMatrix4fv(modelReturn[0], false, this.transform.matrix);
      }
      let textureReturn = shaderProgram.getUniformLocation("textureMatrix");
      if (textureReturn[1]) {
        this.gl.uniformMatrix4fv(textureReturn[0], false, this.textureMatrix);
      }
      let normalReturn = shaderProgram.getUniformLocation("normalMatrix");
      if (normalReturn[1]) {
        this.gl.uniformMatrix3fv(
          normalReturn[0],
          false,
          this.transform.normalMatrix
        );
      }
      for (let customUniform of this.customUniformsMap) {
        let customUniformReturn = shaderProgram.getUniformLocation(customUniform[0]);
        if (customUniformReturn[1]) {
          customUniform[1].setUniformFunction.call(
            null,
            customUniformReturn[0],
            ...customUniform[1].args
          );
        }
      }
      for (let goIndex = 0; goIndex < this.graphicsObjectAndGltfObject.gos.length; goIndex++) {
        if (this.diffuseTextures != void 0 && this.diffuseTextures.length == this.graphicsObjectAndGltfObject.gos.length) {
          this.diffuseTextures[goIndex].bind(
            shaderProgram.getTextureIndexFromSamplerUniformName("diffuse")
          );
        }
        let skinId = this.graphicsObjectAndGltfObject.gltfObject.primitiveToSkinMap.get(
          goIndex
        );
        if (skinId >= 0 && skinId < this.boneTextures.length && this.boneTextures[skinId] != void 0) {
          this.boneTextures[skinId].bind(
            shaderProgram.getTextureIndexFromSamplerUniformName(
              "boneMatrixTexture"
            )
          );
          if (modelReturn[1]) {
            this.gl.uniformMatrix4fv(
              modelReturn[0],
              false,
              this.transform.matrix
            );
          }
        } else if (skinId < 0) {
          const meshId = this.graphicsObjectAndGltfObject.gltfObject.primitiveToMeshMap.get(
            goIndex
          );
          if (meshId != void 0) {
            const nodeId = this.graphicsObjectAndGltfObject.gltfObject.meshToNodeMap.get(
              meshId
            );
            if (nodeId < this.graphicsObjectAndGltfObject.gltfObject.nodes.length) {
              if (modelReturn[1]) {
                this.noSkinBoneTexture.setTextureData(
                  this.createBoneTextureData([
                    this.graphicsObjectAndGltfObject.gltfObject.nodes[nodeId].transform.matrix
                  ]),
                  4,
                  1
                );
                this.noSkinBoneTexture.bind(
                  shaderProgram.getTextureIndexFromSamplerUniformName(
                    "boneMatrixTexture"
                  )
                );
              }
            }
          }
        }
        this.graphicsObjectAndGltfObject.gos[goIndex].draw(shaderProgram);
      }
      for (let customUniform of this.customUniformsMap) {
        let customUniformReturn = shaderProgram.getUniformLocation(customUniform[0]);
        if (customUniformReturn[1]) {
          customUniform[1].setUniformFunction.call(
            null,
            customUniformReturn[0],
            ...customUniform[1].defaultArgs
          );
        }
      }
    }
  };
  var indices3 = new Int32Array([
    // Far top
    3,
    7,
    // Far left
    3,
    1,
    // Far bottom
    1,
    5,
    // Far right
    5,
    7,
    // Left top
    2,
    3,
    // Right top
    6,
    7,
    // Left bottom
    0,
    1,
    // Right bottom
    4,
    5,
    // Near top
    2,
    6,
    // Near left
    2,
    0,
    // Near bottom
    0,
    4,
    // Near right
    6,
    4
  ]);
  var TreeAABB = class extends Shape {
    transformedVertices;
    transformedNormals;
    constructor() {
      super();
      this.transformedVertices = new Array();
      this.transformedNormals = new Array();
      this.verticesNeedsUpdate = false;
      this.normalsNeedsUpdate = false;
      this.setMinAndMaxVectors(
        vec3_exports.fromValues(-0.5, -0.5, -0.5),
        vec3_exports.fromValues(0.5, 0.5, 0.5)
      );
    }
    /**
     * Creates an axis aligned bounding box (AABB).
     * @param minVec Corner for the lower bound.
     * @param maxVec Corner for the upper bound.
     */
    setMinAndMaxVectors(minVec, maxVec) {
      this.transformedNormals.length = 0;
      this.transformedNormals.push(vec3_exports.fromValues(1, 0, 0));
      this.transformedNormals.push(vec3_exports.fromValues(0, 1, 0));
      this.transformedNormals.push(vec3_exports.fromValues(0, 0, 1));
      this.transformedVertices.length = 0;
      for (let i = 0; i < 8; i++) {
        this.transformedVertices.push(vec3_exports.create());
      }
      vec3_exports.copy(this.transformedVertices[0], minVec);
      vec3_exports.set(this.transformedVertices[1], minVec[0], minVec[1], maxVec[2]);
      vec3_exports.set(this.transformedVertices[2], minVec[0], maxVec[1], minVec[2]);
      vec3_exports.set(this.transformedVertices[3], minVec[0], maxVec[1], maxVec[2]);
      vec3_exports.set(this.transformedVertices[4], maxVec[0], minVec[1], minVec[2]);
      vec3_exports.set(this.transformedVertices[5], maxVec[0], minVec[1], maxVec[2]);
      vec3_exports.set(this.transformedVertices[6], maxVec[0], maxVec[1], minVec[2]);
      vec3_exports.copy(this.transformedVertices[7], maxVec);
    }
    getTransformedVertices() {
      return this.transformedVertices;
    }
    getTransformedNormals() {
      return this.transformedNormals;
    }
    getTransformedEdges() {
      return this.getTransformedNormals();
    }
    getTransformedEdgeNormals() {
      return this.getTransformedNormals();
    }
    getDrawingInfo() {
      return { indices: indices3, mode: WebGL2RenderingContext.LINES };
    }
  };
  var InfinityLike = 999999999;
  var TreeNodeContentElement = class {
    // You can inherit from this to create any content you want in the octree
    shape;
    constructor(detectionShape) {
      this.shape = detectionShape;
    }
  };
  var TreeNode = class _TreeNode {
    aabb;
    size;
    position;
    minNodeSize;
    maxContentPerNode;
    children;
    content;
    dimensions;
    // true for including a dimension, 0 for not
    constructor(size, position, minNodeSize, maxContentPerNode, dimensions) {
      this.dimensions = dimensions;
      this.aabb = new TreeAABB();
      this.size = size;
      this.position = position;
      this.maxContentPerNode = maxContentPerNode;
      this.minNodeSize = minNodeSize;
      let halfSize = size * 0.5;
      this.aabb.setMinAndMaxVectors(
        vec3_exports.add(
          vec3_exports.create(),
          vec3_exports.fromValues(
            dimensions[0] ? -halfSize : -InfinityLike,
            dimensions[1] ? -halfSize : -InfinityLike,
            dimensions[2] ? -halfSize : -InfinityLike
          ),
          this.position
        ),
        vec3_exports.add(
          vec3_exports.create(),
          vec3_exports.fromValues(
            dimensions[0] ? halfSize : InfinityLike,
            dimensions[1] ? halfSize : InfinityLike,
            dimensions[2] ? halfSize : InfinityLike
          ),
          this.position
        )
      );
      this.children = new Array();
      this.content = new Array();
    }
    /**
     * Create 8 child nodes
     * @returns if new children was created. Will be false if there already exists children for this node or the sizes of the children would be smaller than minNodeSize.
     */
    createChildren() {
      let halfSize = this.size * 0.5;
      if (this.children.length == 0 && halfSize >= this.minNodeSize) {
        let quarterSize = this.size * 0.25;
        for (let x = this.dimensions[0] ? -1 : 0; x < 2; x += 2) {
          for (let y = this.dimensions[1] ? -1 : 0; y < 2; y += 2) {
            for (let z = this.dimensions[2] ? -1 : 0; z < 2; z += 2) {
              this.children.push(
                new _TreeNode(
                  halfSize,
                  vec3_exports.add(
                    vec3_exports.create(),
                    vec3_exports.fromValues(
                      x * quarterSize,
                      y * quarterSize,
                      z * quarterSize
                    ),
                    this.position
                  ),
                  this.minNodeSize,
                  this.maxContentPerNode,
                  this.dimensions
                )
              );
            }
          }
        }
        return true;
      }
      return false;
    }
    checkIfContains(shape) {
      let shapeVertices = shape.getTransformedVertices();
      for (const vertex of shapeVertices) {
        for (let i = 0; i < 3; i++) {
          if (Math.abs(vertex[i] - this.position[i]) > this.size / 2) {
            return false;
          }
        }
      }
      return true;
    }
    getExpansionDirection(shape) {
      let shapeVertices = shape.getTransformedVertices();
      let distMax = vec3_exports.fromValues(-Infinity, -Infinity, -Infinity);
      let distMin = vec3_exports.fromValues(Infinity, Infinity, Infinity);
      for (let vertex of shapeVertices) {
        vec3_exports.max(
          distMax,
          distMax,
          vec3_exports.sub(vec3_exports.create(), vertex, this.position)
        );
        vec3_exports.min(
          distMin,
          distMin,
          vec3_exports.sub(vec3_exports.create(), vertex, this.position)
        );
      }
      let expansionDirection = vec3_exports.create();
      for (let i = 0; i < 3; i++) {
        if (Math.abs(distMax[i]) > Math.abs(distMin[i])) {
          expansionDirection[i] = distMax[i];
        } else {
          expansionDirection[i] = distMin[i];
        }
      }
      for (let i = 0; i < 3; i++) {
        if (!this.dimensions[i]) {
          expansionDirection[i] = 0;
          continue;
        }
        expansionDirection[i] = Math.sign(expansionDirection[i]);
        if (Math.abs(expansionDirection[i]) < 0.01) {
          expansionDirection[i] = 1;
        }
      }
      return expansionDirection;
    }
    expand(expansionDirection) {
      let newBaseNode = new _TreeNode(
        this.size * 2,
        vec3_exports.scaleAndAdd(
          vec3_exports.create(),
          this.position,
          expansionDirection,
          this.size * 0.5
        ),
        this.minNodeSize,
        this.maxContentPerNode,
        this.dimensions
      );
      if (!newBaseNode.createChildren()) {
        console.error("Octree couldn't create children when expanding");
        return null;
      }
      let childIndex = newBaseNode.children.findIndex((value) => {
        return vec3_exports.dist(value.position, this.position) < 1e-5;
      });
      if (childIndex == -1) {
        console.error(
          "Octree: Couldn't find child to replace with previous base node when expanding base node"
        );
      } else {
        newBaseNode.children[childIndex] = this;
      }
      return newBaseNode;
    }
    count() {
      let counter = this.content.length;
      for (const child of this.children) {
        counter += child.count();
      }
      return counter;
    }
    subdivideTree() {
      this.createChildren();
      for (let child of this.children) {
        child.subdivideTree();
      }
    }
    addContent(content) {
      if (this.checkIfContains(content.shape)) {
        if (this.children.length == 0) {
          if (this.content.length >= this.maxContentPerNode) {
            this.createChildren();
          }
          if (this.children.length == 0) {
            this.content.push(content);
            return true;
          } else {
            let toMove = this.content.splice(0, this.content.length);
            while (toMove.length > 0) {
              let element = toMove.pop();
              let added = false;
              for (const child of this.children) {
                if (child.addContent(element)) {
                  added = true;
                  break;
                }
              }
              if (!added) {
                this.content.push(element);
              }
            }
          }
        }
        for (const child of this.children) {
          if (child.addContent(content)) {
            return true;
          }
        }
        this.content.push(content);
        return true;
      }
      return false;
    }
    removeContent(searchPredicate) {
      let findIdx = this.content.findIndex(searchPredicate);
      if (findIdx != -1) {
        this.content.splice(findIdx, 1);
        return;
      }
      for (const child of this.children) {
        child.removeContent(searchPredicate);
      }
    }
    recalculate(recalculatedContentArray, performActionPerContent) {
      for (const child of this.children) {
        child.recalculate(recalculatedContentArray, performActionPerContent);
      }
      for (let i = 0; i < recalculatedContentArray.length; i++) {
        if (this.addContent(recalculatedContentArray[i])) {
          recalculatedContentArray.splice(i, 1);
          i--;
        }
      }
      for (let i = 0; i < this.content.length; i++) {
        performActionPerContent(this.content[i]);
        if (!this.checkIfContains(this.content[i].shape)) {
          recalculatedContentArray.push(this.content[i]);
          this.content.splice(i, 1);
          i--;
        }
      }
    }
    prune() {
      for (let i = 0; i < this.children.length; i++) {
        this.children[i].prune();
      }
      for (const child of this.children) {
        if (child.content.length > 0 || child.children.length > 0) {
          return;
        }
      }
      this.children.length = 0;
    }
    getContentFromIntersection(intersectionShapes, contentArray) {
      for (const intersectionShape of intersectionShapes) {
        if (!IntersectionTester.identifyIntersection(
          [intersectionShape],
          [this.aabb]
        )) {
          return;
        }
      }
      for (const child of this.children) {
        child.getContentFromIntersection(intersectionShapes, contentArray);
      }
      for (const content of this.content) {
        contentArray.push(content);
      }
    }
    getContentFromContinousIntersection(intesectionShape, velocity1, velocity2, contentArray, maxTime = Infinity) {
      if (IntersectionTester.doContinousIntersection(
        [intesectionShape],
        velocity1,
        [this.aabb],
        velocity2,
        maxTime
      )[0] >= 0) {
        for (const child of this.children) {
          child.getContentFromContinousIntersection(
            intesectionShape,
            velocity1,
            velocity2,
            contentArray,
            maxTime
          );
        }
        for (const content of this.content) {
          contentArray.push(content);
        }
      }
    }
    getContentForRayCast(ray, contentArray, maxDistance = Infinity) {
      if (IntersectionTester.doRayCast(ray, [this.aabb], maxDistance) < Infinity) {
        for (const child of this.children) {
          child.getContentForRayCast(ray, contentArray, maxDistance);
        }
        for (const content of this.content) {
          contentArray.push(content);
        }
      }
    }
    getAllContent(contentArray) {
      for (const child of this.children) {
        child.getAllContent(contentArray);
      }
      for (const content of this.content) {
        contentArray.push(content);
      }
    }
  };
  var Tree = class {
    baseNode;
    minVec;
    maxVec;
    /**
     * This is an Octree if the base node has all directions, a Quadtree if it has just two directions, and a binary tree if it has only one direction.
     * @param baseNode
     */
    constructor(baseNode) {
      this.baseNode = baseNode;
    }
    addContent(content) {
      if (!this.baseNode.addContent(content)) {
        const expansionDirection = this.baseNode.getExpansionDirection(
          content.shape
        );
        const newBaseNode = this.baseNode.expand(expansionDirection);
        if (newBaseNode != void 0) {
          this.baseNode = newBaseNode;
          this.addContent(content);
        }
      }
    }
    addContentArray(contents) {
      for (let content of contents) {
        this.addContent(content);
      }
    }
    removeContent(searchPredicate) {
      this.baseNode.removeContent(searchPredicate);
    }
    recalculate(performActionPerContent = (content) => {
    }) {
      let recalculatedContentArray = new Array();
      this.baseNode.recalculate(
        recalculatedContentArray,
        performActionPerContent
      );
      this.addContentArray(recalculatedContentArray);
    }
    prune() {
      this.baseNode.prune();
    }
    getContentFromIntersection(intesectionShapes, contentArray) {
      this.baseNode.getContentFromIntersection(intesectionShapes, contentArray);
    }
    getContentFromContinousIntersection(intesectionShape, velocity1, velocity2, contentArray, maxTime = Infinity) {
      this.baseNode.getContentFromContinousIntersection(
        intesectionShape,
        velocity1,
        velocity2,
        contentArray,
        maxTime
      );
    }
    getContentForRayCast(ray, contentArray, maxDistance = Infinity) {
      this.baseNode.getContentForRayCast(ray, contentArray, maxDistance);
    }
    getAllContent(contentArray) {
      this.baseNode.getAllContent(contentArray);
    }
  };
  var ShapeGraphicsObject = class extends GraphicsObject {
    // Private
    shape;
    colour = vec4_exports.fromValues(1, 0, 0, 1);
    constructor(gl, shape) {
      super(gl);
      this.shape = shape;
    }
    setupVertexAttributePointers() {
      const stride = 3 * 4;
      this.gl.vertexAttribPointer(0, 3, this.gl.FLOAT, false, stride, 0);
      this.gl.enableVertexAttribArray(0);
    }
    draw(shaderProgram) {
      const vertexPositions = this.shape.getTransformedVertices();
      let vertices = new Float32Array(vertexPositions.length * 3);
      for (let i = 0; i < vertexPositions.length; i++) {
        vertices[i * 3 + 0] = vertexPositions[i][0];
        vertices[i * 3 + 1] = vertexPositions[i][1];
        vertices[i * 3 + 2] = vertexPositions[i][2];
      }
      this.setVertexData(vertices);
      let drawingInfo = this.shape.getDrawingInfo();
      if (drawingInfo.indices != null) {
        this.setIndexData(drawingInfo.indices);
      }
      this.mode = drawingInfo.mode;
      this.bindVAO();
      let uniformPair = shaderProgram.getUniformLocation("colour");
      if (uniformPair[1]) {
        this.gl.uniform4fv(uniformPair[0], this.colour);
      }
      if (drawingInfo.indices != void 0 && drawingInfo.indices.length > 0) {
        this.gl.drawElements(
          this.mode,
          drawingInfo.indices.length,
          this.gl.UNSIGNED_INT,
          0
        );
      } else {
        this.gl.drawArrays(this.mode, 0, vertices.length / 3);
      }
    }
  };
  var TreeSceneContentElement = class extends TreeNodeContentElement {
    graphicsBundle;
    constructor(graphicsBundle) {
      let obb = new OBB();
      obb.setMinAndMaxVectors(
        graphicsBundle.getMinAndMaxPositions().min,
        graphicsBundle.getMinAndMaxPositions().max
      );
      obb.setTransformMatrix(graphicsBundle.transform.matrix);
      super(obb);
      this.graphicsBundle = graphicsBundle;
    }
  };
  var InstancedTreeSceneContentElement = class extends TreeNodeContentElement {
    graphicsBundle;
    transform;
    constructor(graphicsBundle, transform) {
      let obb = new OBB();
      obb.setMinAndMaxVectors(
        graphicsBundle.getMinAndMaxPositions().min,
        graphicsBundle.getMinAndMaxPositions().max
      );
      obb.setTransformMatrix(transform.matrix);
      super(obb);
      this.graphicsBundle = graphicsBundle;
      this.transform = transform;
    }
  };
  var Scene = class {
    renderer;
    // ---- Graphics objects ----
    graphicBundles;
    graphicBundlesInstanced;
    graphicBundlesAnimated;
    shapeGraphicsObjects;
    particleSpawners;
    decals;
    // --------------------------
    // ---- Lights ----
    directionalLight;
    pointLights;
    deactivatedPointLights = [];
    // ----------------
    stillTree;
    instancedTree;
    animatedTree;
    firstUpdate = true;
    useTrees = true;
    cullingShapeTransformsToMarkAsGreen = [];
    // Reused by renderCullingShapes so the debug view does not allocate GL
    // objects or arrays per frame.
    cullingShapeGraphicsObject = null;
    cullingShapeContentScratch = [];
    customFrustumCulling = null;
    constructor(renderer) {
      this.renderer = renderer;
      this.graphicBundles = new Array();
      this.graphicBundlesInstanced = new Array();
      this.graphicBundlesAnimated = new Array();
      this.shapeGraphicsObjects = new Array();
      this.particleSpawners = new Array();
      this.decals = new Array();
      this.directionalLight = new DirectionalLight();
      this.pointLights = new Array();
      this.stillTree = new Tree(
        new TreeNode(200, vec3_exports.fromValues(0, 0, 0), 100, 200, [
          true,
          false,
          true
        ])
      );
      this.instancedTree = new Tree(
        new TreeNode(200, vec3_exports.fromValues(0, 0, 0), 100, 200, [
          true,
          false,
          true
        ])
      );
      this.animatedTree = new Tree(
        new TreeNode(200, vec3_exports.fromValues(0, 0, 0), 100, 200, [
          true,
          false,
          true
        ])
      );
    }
    addNewMesh(meshPath, diffusePath, specularPath, displayShape = false) {
      const index = this.graphicBundles.push(
        new GraphicsBundle(
          this.renderer.gl,
          this.renderer.textureStore.getTexture(diffusePath),
          this.renderer.textureStore.getTexture(specularPath),
          this.renderer.meshStore.getMesh(meshPath)
        )
      ) - 1;
      const treeEntry = new TreeSceneContentElement(this.graphicBundles[index]);
      this.stillTree.addContent(treeEntry);
      if (displayShape) {
        this.addNewShape(treeEntry.shape);
      }
      return this.graphicBundles[index];
    }
    addNewHeightmap(heightmapPath, diffusePath, specularPath, displayShape = false) {
      const index = this.graphicBundles.push(
        new GraphicsBundle(
          this.renderer.gl,
          this.renderer.textureStore.getTexture(diffusePath),
          this.renderer.textureStore.getTexture(specularPath),
          this.renderer.meshStore.getHeightmap(heightmapPath)
        )
      ) - 1;
      const treeEntry = new TreeSceneContentElement(this.graphicBundles[index]);
      this.stillTree.addContent(treeEntry);
      if (displayShape) {
        this.addNewShape(treeEntry.shape);
      }
      return this.graphicBundles[index];
    }
    addNewFlatHeightmap(xResolution, zResolution, xQuadSize, zQuadSize, diffusePath, specularPath, displayShape = false) {
      let heightmapMesh = new Heightmap(this.renderer.gl);
      const index = this.graphicBundles.push(
        new GraphicsBundle(
          this.renderer.gl,
          this.renderer.textureStore.getTexture(diffusePath),
          this.renderer.textureStore.getTexture(specularPath),
          heightmapMesh
        )
      ) - 1;
      heightmapMesh.createPlane(xResolution, zResolution, xQuadSize, zQuadSize);
      this.graphicBundles[index].updateMinAndMaxPositions();
      const treeEntry = new TreeSceneContentElement(this.graphicBundles[index]);
      this.stillTree.addContent(treeEntry);
      if (displayShape) {
        this.addNewShape(treeEntry.shape);
      }
      return this.graphicBundles[index];
    }
    addNewInstancedMesh(meshPath, diffusePath, specularPath) {
      let meshCopy = new Mesh(
        this.renderer.gl,
        this.renderer.meshStore.getMesh(meshPath).getVertices()
      );
      const index = this.graphicBundlesInstanced.push(
        new GraphicsBundle(
          this.renderer.gl,
          this.renderer.textureStore.getTexture(diffusePath),
          this.renderer.textureStore.getTexture(specularPath),
          meshCopy,
          null,
          true
        )
      ) - 1;
      return this.graphicBundlesInstanced[index];
    }
    addNewInstanceOfInstancedMesh(instancedMesh) {
      const index = instancedMesh.instancedTransforms.push(new Transform()) - 1;
      this.instancedTree.addContent(
        new InstancedTreeSceneContentElement(
          instancedMesh,
          instancedMesh.instancedTransforms[index]
        )
      );
      return instancedMesh.instancedTransforms[index];
    }
    addNewAnimatedMesh(meshPath, diffusePath, specularPath, useColoursFromGltfFileIfExists = true) {
      const mesh = this.renderer.meshStore.getAnimatedMesh(meshPath);
      const index = this.graphicBundlesAnimated.push(
        new AnimatedGraphicsBundle(
          this.renderer.gl,
          this.renderer.textureStore.getTexture(diffusePath),
          this.renderer.textureStore.getTexture(specularPath),
          mesh
        )
      ) - 1;
      if (mesh.diffuseTextures != void 0 && useColoursFromGltfFileIfExists) {
        this.graphicBundlesAnimated[index].diffuseTextures = mesh.diffuseTextures;
      }
      const treeEntry = new TreeSceneContentElement(
        this.graphicBundlesAnimated[index]
      );
      this.animatedTree.addContent(treeEntry);
      return this.graphicBundlesAnimated[index];
    }
    addNewParticleSpawner(texturePath, numberOfStartingParticles = 0) {
      let length62 = this.particleSpawners.push(
        new ParticleSpawner(
          this.renderer.gl,
          this.renderer.textureStore.getTexture(texturePath),
          numberOfStartingParticles
        )
      );
      return this.particleSpawners[length62 - 1];
    }
    addNewPointLight() {
      if (this.deactivatedPointLights.length > 0) {
        const length72 = this.pointLights.push(this.deactivatedPointLights.pop());
        this.pointLights[length72 - 1].reset();
        return this.pointLights[length72 - 1];
      }
      const length62 = this.pointLights.push(new PointLight(this.renderer.gl));
      return this.pointLights[length62 - 1];
    }
    addNewShape(shape) {
      let index = this.shapeGraphicsObjects.push(
        new ShapeGraphicsObject(this.renderer.gl, shape)
      ) - 1;
      this.shapeGraphicsObjects[index];
      return this.shapeGraphicsObjects[index];
    }
    getDirectionalLight() {
      return this.directionalLight;
    }
    deleteGraphicsBundle(bundle) {
      this.stillTree.removeContent((value) => {
        return value.graphicsBundle == bundle;
      });
      this.graphicBundles = this.graphicBundles.filter((value) => {
        return bundle !== value;
      });
    }
    deleteInstanceOfInstancedMesh(bundle, transform) {
    }
    deleteAnimatedGraphicsBundle(bundle) {
      this.animatedTree.removeContent((value) => {
        return value.graphicsBundle == bundle;
      });
      this.graphicBundlesAnimated = this.graphicBundlesAnimated.filter(
        (value) => {
          return bundle !== value;
        }
      );
    }
    deletePointLight(light) {
      const index = this.pointLights.findIndex((l) => light == l);
      if (index > 0) {
        this.deactivatedPointLights.push(this.pointLights.splice(index, 1)[0]);
      }
    }
    deleteShape(shape) {
      this.shapeGraphicsObjects = this.shapeGraphicsObjects.filter((value) => {
        return value.shape != shape;
      });
    }
    deleteParticleSpawner(particleSpawner) {
      this.particleSpawners = this.particleSpawners.filter((value) => {
        return value != particleSpawner;
      });
    }
    calculateAllTransforms() {
      for (const bundle of this.graphicBundles) {
        bundle.transform.calculateMatrices();
      }
      for (const bundle of this.graphicBundlesAnimated) {
        bundle.transform.calculateMatrices();
      }
    }
    addNewDecal(texturePath) {
      const length62 = this.decals.push(
        new Decal(this.renderer.textureStore.getTexture(texturePath))
      );
      return this.decals[length62 - 1];
    }
    deleteDecal(decal) {
      this.decals = this.decals.filter((value) => {
        return value !== decal;
      });
    }
    /** Advances decal fades and drops the ones that have expired. */
    updateDecals(dt) {
      for (let i = 0; i < this.decals.length; i++) {
        if (!this.decals[i].update(dt)) {
          this.deleteDecal(this.decals[i]);
          i--;
        }
      }
    }
    updateParticleSpawners(dt) {
      for (let i = 0; i < this.particleSpawners.length; i++) {
        if (!this.particleSpawners[i].update(dt)) {
          this.deleteParticleSpawner(this.particleSpawners[i]);
          i--;
        }
      }
    }
    updateTrees() {
      if (!this.useTrees) {
        return;
      }
      this.stillTree.recalculate((content) => {
        content.shape.setMinAndMaxVectors(
          content.graphicsBundle.getMinAndMaxPositions().min,
          content.graphicsBundle.getMinAndMaxPositions().max
        );
        content.shape.setTransformMatrix(
          content.graphicsBundle.transform.matrix
        );
      });
      this.stillTree.prune();
      this.instancedTree.recalculate((content) => {
        content.shape.setUpdateNeeded();
      });
      this.instancedTree.prune();
      this.animatedTree.recalculate((content) => {
        content.shape.setMinAndMaxVectors(
          content.graphicsBundle.getMinAndMaxPositions().min,
          content.graphicsBundle.getMinAndMaxPositions().max
        );
        content.shape.setTransformMatrix(
          content.graphicsBundle.transform.matrix
        );
      });
      this.animatedTree.prune();
    }
    /**
     * Will mark everything as disabled, but won't update instance buffers for instanced bundles
     */
    disableAllBundles() {
      for (const bundle of this.graphicBundles) {
        bundle.enabled = false;
      }
      for (const bundle of this.graphicBundlesAnimated) {
        bundle.enabled = false;
      }
      this.disableInstancedBundles();
    }
    /**
     * Will mark all instanced bundles as disabled, won't updated instance buffers
     */
    disableInstancedBundles() {
      for (const bundle of this.graphicBundlesInstanced) {
        for (let transform of bundle.instancedTransforms) {
          transform.enabled = false;
        }
      }
    }
    /**
     * Will update all instance buffers for instanced bundles
     */
    updateInstanceBuffers() {
      for (const instancedBundle of this.graphicBundlesInstanced) {
        instancedBundle.updateInstanceBuffer();
      }
    }
    updateFrustumCulling(frustums) {
      if (this.customFrustumCulling != void 0) {
        this.customFrustumCulling(frustums);
        return;
      }
      for (const bundle of this.graphicBundles) {
        bundle.enabled = false;
      }
      const contentFromTree = new Array();
      this.stillTree.getContentFromIntersection(frustums, contentFromTree);
      for (const content of contentFromTree) {
        content.graphicsBundle.enabled = true;
      }
      for (const bundle of this.graphicBundlesAnimated) {
        bundle.enabled = false;
      }
      const animatedContentFromTree = new Array();
      this.animatedTree.getContentFromIntersection(
        frustums,
        animatedContentFromTree
      );
      for (const content of animatedContentFromTree) {
        content.graphicsBundle.enabled = true;
      }
      for (const bundle of this.graphicBundlesInstanced) {
        for (let transform of bundle.instancedTransforms) {
          transform.enabled = false;
        }
      }
      const instancedContentFromTree = new Array();
      this.instancedTree.getContentFromIntersection(
        frustums,
        instancedContentFromTree
      );
      for (const content of instancedContentFromTree) {
        let enable = true;
        for (const frustum2 of frustums) {
          if (!IntersectionTester.identifyIntersection([frustum2], [content.shape])) {
            enable = false;
            break;
          }
        }
        content.transform.enabled = enable;
      }
      for (const instancedBundle of this.graphicBundlesInstanced) {
        instancedBundle.updateInstanceBuffer();
      }
    }
    renderScene(shaderProgram) {
      for (const bundle of this.graphicBundles) {
        bundle.draw(shaderProgram);
      }
    }
    renderSceneInstanced(shaderProgram) {
      for (const bundle of this.graphicBundlesInstanced) {
        bundle.draw(shaderProgram);
      }
    }
    renderSceneAnimated(shaderProgram) {
      for (const bundle of this.graphicBundlesAnimated) {
        bundle.draw(shaderProgram);
      }
    }
    /**
     * This is mostly for Renderer2D and isn't up to date with fancy things like trees etc.
     */
    renderSceneInLayerOrder(shaderProgram) {
      let layer = -1;
      let layersLeft = true;
      while (layersLeft) {
        let previousLayer = layer;
        for (const bundle of this.graphicBundles) {
          if (bundle.layer > previousLayer) {
            if (layer == previousLayer || bundle.layer < layer) {
              layer = bundle.layer;
            }
          }
        }
        if (previousLayer == layer) {
          layersLeft = false;
        } else {
          for (let bundle of this.graphicBundles) {
            if (bundle.layer == layer) {
              bundle.draw(shaderProgram);
            }
          }
        }
      }
    }
    renderCullingShapes(shaderProgram) {
      if (this.cullingShapeGraphicsObject == void 0) {
        this.cullingShapeGraphicsObject = new ShapeGraphicsObject(
          this.renderer.gl,
          null
        );
      }
      const shapeGraphicsObject = this.cullingShapeGraphicsObject;
      const drawBox = (shape, transform) => {
        shapeGraphicsObject.shape = shape;
        if (this.cullingShapeTransformsToMarkAsGreen.find(
          (candidate) => candidate == transform
        ) != void 0) {
          vec4_exports.set(shapeGraphicsObject.colour, 0, 1, 0, 1);
        } else {
          vec4_exports.set(shapeGraphicsObject.colour, 1, 0, 0, 1);
        }
        shapeGraphicsObject.draw(shaderProgram);
      };
      this.cullingShapeContentScratch.length = 0;
      this.stillTree.getAllContent(this.cullingShapeContentScratch);
      for (const content of this.cullingShapeContentScratch) {
        const element = content;
        if (element.graphicsBundle.enabled) {
          drawBox(element.shape, element.graphicsBundle.transform);
        }
      }
      this.cullingShapeContentScratch.length = 0;
      this.animatedTree.getAllContent(this.cullingShapeContentScratch);
      for (const content of this.cullingShapeContentScratch) {
        const element = content;
        if (element.graphicsBundle.enabled) {
          drawBox(element.shape, element.graphicsBundle.transform);
        }
      }
      this.cullingShapeContentScratch.length = 0;
      this.instancedTree.getAllContent(this.cullingShapeContentScratch);
      for (const content of this.cullingShapeContentScratch) {
        const element = content;
        if (element.transform.enabled) {
          drawBox(element.shape, element.graphicsBundle.transform);
        }
      }
    }
    renderShapes(shaderProgram) {
      for (const shapeObject of this.shapeGraphicsObjects) {
        shapeObject.draw(shaderProgram);
      }
    }
    hasShapes() {
      return this.shapeGraphicsObjects.length > 0;
    }
  };
  var GuiObject = class {
    position2D;
    fontSize;
    scaleWithWindow;
    textString;
    center;
    transformString;
    scrollToBottom = false;
    ignoreEngineModifiers;
    removed;
    domElement;
    div;
    hasParent;
    constructor(domElement, parentDiv) {
      this.removed = false;
      this.position2D = vec2_exports.create();
      this.fontSize = 42;
      this.scaleWithWindow = true;
      this.textString = "";
      this.center = false;
      this.transformString = "";
      this.ignoreEngineModifiers = false;
      this.domElement = domElement;
      this.div = document.createElement("div");
      this.div.style.position = "absolute";
      this.div.style.width = "fit-content";
      this.div.style.height = "fit-content";
      this.div.style.userSelect = "none";
      if (parentDiv != void 0) {
        parentDiv.appendChild(this);
        this.hasParent = true;
      } else {
        domElement.appendChild(this.div);
        this.hasParent = false;
      }
    }
    getElement() {
      return this.div;
    }
    getHidden() {
      return this.div.hidden === true;
    }
    setHidden(hidden) {
      this.div.hidden = hidden;
    }
    toggleHidden() {
      this.div.hidden = !this.div.hidden;
      return this.div.hidden;
    }
    remove() {
      this.div.remove();
      this.removed = true;
    }
    drawObject() {
      if (this.ignoreEngineModifiers) {
        return;
      }
      this.div.style.left = this.position2D[0] * 100 + "%";
      this.div.style.top = this.position2D[1] * 100 + "%";
      if (this.scaleWithWindow) {
        this.div.style.fontSize = this.fontSize * (this.domElement.clientHeight / 1080) + "px";
      } else {
        this.div.style.fontSize = this.fontSize + "px";
      }
      if (this.transformString != "") {
        this.div.style.transform = this.transformString;
      } else if (this.center) {
        this.div.style.transform = "translate(-50%,-50%)";
      }
      if (this.scrollToBottom) {
        this.div.scrollTop = this.div.scrollHeight;
        this.scrollToBottom = false;
      }
    }
    draw() {
    }
  };
  var Button = class extends GuiObject {
    position;
    textSize;
    inputNode;
    onClickFunction;
    constructor(domElement, parentDiv) {
      super(domElement, parentDiv);
      this.position = vec2_exports.create();
      this.textSize = 42;
      this.inputNode = document.createElement("button");
      this.inputNode.type = "button";
      this.inputNode.className = "button";
      this.div.appendChild(this.inputNode);
    }
    getElement() {
      return this.div;
    }
    getInputElement() {
      return this.inputNode;
    }
    onClick(fn) {
      this.onClickFunction = fn;
      this.inputNode.addEventListener("click", this.onClickFunction);
    }
    remove() {
      if (this.onClickFunction != void 0) {
        this.inputNode.removeEventListener("click", this.onClickFunction);
      }
      super.remove();
    }
    draw() {
      this.position2D = this.position;
      this.fontSize = this.textSize;
      if (this.textString.length > 0) {
        this.inputNode.innerText = this.textString;
      }
      this.drawObject();
    }
  };
  var Checkbox = class extends GuiObject {
    position;
    textSize;
    inputNode;
    label;
    onChangeFunction;
    constructor(domElement, parentDiv) {
      super(domElement, parentDiv);
      this.position = vec2_exports.create();
      this.textSize = 42;
      let container = document.createElement("label");
      container.className = "checkboxContainer";
      this.label = document.createElement("label");
      this.label.style.fontSize = "inherit";
      this.inputNode = document.createElement("input");
      this.inputNode.type = "checkbox";
      let checkmarkNode = document.createElement("span");
      checkmarkNode.className = "checkmark";
      container.appendChild(this.label);
      container.appendChild(this.inputNode);
      container.appendChild(checkmarkNode);
      this.div.appendChild(container);
    }
    getElement() {
      return this.div;
    }
    getInputElement() {
      return this.inputNode;
    }
    getChecked() {
      return this.inputNode.checked;
    }
    onChange(fn) {
      this.onChangeFunction = fn;
      this.inputNode.addEventListener("change", this.onChangeFunction);
    }
    remove() {
      if (this.onChangeFunction != void 0) {
        this.inputNode.removeEventListener("change", this.onChangeFunction);
      }
      super.remove();
    }
    draw() {
      this.position2D = this.position;
      this.fontSize = this.textSize;
      if (this.textString != "") {
        this.label.textContent = this.textString;
      }
      this.drawObject();
    }
  };
  var Div = class extends GuiObject {
    position;
    size;
    children;
    constructor(domElement, parentDiv) {
      super(domElement, parentDiv);
      this.position = vec2_exports.create();
      this.size = 42;
      this.children = new Array();
    }
    appendChild(childObj) {
      this.children.push(childObj);
      this.div.appendChild(childObj.getElement());
    }
    draw() {
      this.position2D = this.position;
      this.fontSize = this.size;
      this.drawObject();
    }
  };
  var Progress = class extends GuiObject {
    position;
    size;
    progressNode;
    constructor(domElement, parentDiv) {
      super(domElement, parentDiv);
      this.position = vec2_exports.create();
      this.size = 42;
      this.progressNode = document.createElement("progress");
      this.div.appendChild(this.progressNode);
    }
    getProgressElement() {
      return this.progressNode;
    }
    draw() {
      this.position2D = this.position;
      this.fontSize = this.size;
      this.progressNode.textContent = this.textString;
      this.drawObject();
    }
  };
  var Slider = class extends GuiObject {
    position;
    textSize;
    inputNode;
    label;
    onChangeFunction;
    constructor(domElement, parentDiv) {
      super(domElement, parentDiv);
      this.position = vec2_exports.create();
      this.textSize = 42;
      this.inputNode = document.createElement("input");
      this.inputNode.type = "range";
      this.inputNode.className = "slider";
      this.label = document.createElement("label");
      this.label.textContent = this.textString;
      this.label.className = "sliderLabel";
      this.div.appendChild(this.label);
      this.div.appendChild(this.inputNode);
    }
    getElement() {
      return this.div;
    }
    getInputElement() {
      return this.inputNode;
    }
    getValue() {
      return Number(this.inputNode.value);
    }
    onChange(fn) {
      this.onChangeFunction = fn;
      this.inputNode.addEventListener("change", this.onChangeFunction);
    }
    remove() {
      if (this.onChangeFunction != void 0) {
        this.inputNode.removeEventListener("change", this.onChangeFunction);
      }
      super.remove();
    }
    draw() {
      this.position2D = this.position;
      this.fontSize = this.textSize;
      this.label.textContent = this.textString;
      super.drawObject();
    }
  };
  var EditText = class extends GuiObject {
    position;
    textSize;
    inputNode;
    label;
    onChangeFn;
    constructor(domElement, parentDiv) {
      super(domElement, parentDiv);
      this.position = vec2_exports.create();
      this.textSize = 42;
      this.inputNode = document.createElement("input");
      this.inputNode.type = "text";
      this.label = document.createElement("label");
      this.label.textContent = this.textString;
      this.div.appendChild(this.label);
      this.div.appendChild(this.inputNode);
    }
    getElement() {
      return this.div;
    }
    getInputElement() {
      return this.inputNode;
    }
    onChange(fn) {
      this.onChangeFn = fn;
      this.inputNode.addEventListener("change", this.onChangeFn);
    }
    remove() {
      if (this.onChangeFn != void 0) {
        this.inputNode.removeEventListener("change", this.onChangeFn);
      }
      super.remove();
    }
    draw() {
      this.position2D = this.position;
      this.fontSize = this.textSize;
      this.label.textContent = this.textString;
      this.drawObject();
    }
  };
  var TextObject2D = class extends GuiObject {
    position;
    size;
    constructor(domElement, parentDiv) {
      super(domElement, parentDiv);
      this.position = vec2_exports.create();
      this.size = 42;
    }
    draw() {
      this.position2D = this.position;
      this.fontSize = this.size;
      if (this.textString.length > 0) {
        this.div.textContent = this.textString;
      }
      this.drawObject();
    }
  };
  var TextObject3D = class extends GuiObject {
    position;
    size;
    scaleFontWithDistance;
    hidden;
    constructor(domElement, parentDiv) {
      super(domElement, parentDiv);
      this.position = vec3_exports.create();
      this.size = 42;
      this.scaleFontWithDistance = true;
    }
    setHidden(hidden) {
      super.setHidden(hidden);
      this.hidden = hidden;
    }
    draw3D(viewProj) {
      let pos = vec4_exports.fromValues(
        this.position[0],
        this.position[1],
        this.position[2],
        1
      );
      let screenCoords = vec4_exports.transformMat4(vec4_exports.create(), pos, viewProj);
      screenCoords[0] = (screenCoords[0] / screenCoords[3] + 1) / 2;
      screenCoords[1] = 1 - (screenCoords[1] / screenCoords[3] + 1) / 2;
      if (screenCoords[2] > 0 && !this.hidden) {
        this.position2D[0] = screenCoords[0];
        this.position2D[1] = screenCoords[1];
        let size = this.size;
        if (this.scaleFontWithDistance) {
          size = this.size / screenCoords[2];
        }
        this.fontSize = size;
        this.div.hidden = false;
        this.div.textContent = this.textString;
        this.drawObject();
      } else {
        this.div.hidden = true;
      }
    }
  };
  var GUIRenderer = class {
    // ---- GUI rendering ----
    guiObjects3D;
    guiObjects2D;
    // -----------------------
    domElement;
    constructor() {
      this.guiObjects3D = new Array();
      this.guiObjects2D = new Array();
      this.domElement = document.createElement("div");
      this.domElement.style.overflow = "hidden";
    }
    setSize(width, height) {
      this.domElement.style.width = width + "px";
      this.domElement.style.height = height + "px";
    }
    clear() {
      for (let guiObject2D of this.guiObjects2D) {
        guiObject2D.remove();
      }
      for (let guiObject3D of this.guiObjects3D) {
        guiObject3D.remove();
      }
    }
    hide() {
      for (let guiObject2D of this.guiObjects2D) {
        if (!guiObject2D.hasParent) {
          guiObject2D.setHidden(true);
        }
      }
      for (let guiObject3D of this.guiObjects3D) {
        guiObject3D.setHidden(true);
      }
    }
    show() {
      for (let guiObject2D of this.guiObjects2D) {
        if (!guiObject2D.hasParent) {
          guiObject2D.setHidden(false);
        }
      }
      for (let guiObject3D of this.guiObjects3D) {
        guiObject3D.setHidden(false);
      }
    }
    getNew3DText(parentDiv) {
      const length62 = this.guiObjects3D.push(
        new TextObject3D(this.domElement, parentDiv)
      );
      return this.guiObjects3D[length62 - 1];
    }
    getNew2DText(parentDiv) {
      const length62 = this.guiObjects2D.push(
        new TextObject2D(this.domElement, parentDiv)
      );
      return this.guiObjects2D[length62 - 1];
    }
    getNewCheckbox(parentDiv) {
      const length62 = this.guiObjects2D.push(
        new Checkbox(this.domElement, parentDiv)
      );
      return this.guiObjects2D[length62 - 1];
    }
    getNewButton(parentDiv) {
      const length62 = this.guiObjects2D.push(
        new Button(this.domElement, parentDiv)
      );
      return this.guiObjects2D[length62 - 1];
    }
    getNewSlider(parentDiv) {
      const length62 = this.guiObjects2D.push(
        new Slider(this.domElement, parentDiv)
      );
      return this.guiObjects2D[length62 - 1];
    }
    getNewEditText(parentDiv) {
      const length62 = this.guiObjects2D.push(
        new EditText(this.domElement, parentDiv)
      );
      return this.guiObjects2D[length62 - 1];
    }
    getNewProgress(parentDiv) {
      const length62 = this.guiObjects2D.push(
        new Progress(this.domElement, parentDiv)
      );
      return this.guiObjects2D[length62 - 1];
    }
    getNewDiv(parentDiv) {
      const length62 = this.guiObjects2D.push(new Div(this.domElement, parentDiv));
      return this.guiObjects2D[length62 - 1];
    }
    draw(camera) {
      if (camera != void 0) {
        for (let i = 0; i < this.guiObjects3D.length; i++) {
          if (!this.guiObjects3D[i].removed) {
            this.guiObjects3D[i].draw3D(camera.getViewProjMatrix());
          } else {
            this.guiObjects3D.splice(i, 1);
            i--;
          }
        }
      }
      for (let i = 0; i < this.guiObjects2D.length; i++) {
        if (!this.guiObjects2D[i].removed) {
          this.guiObjects2D[i].draw();
        } else {
          this.guiObjects2D.splice(i, 1);
          i--;
        }
      }
    }
  };
  var skin_width = 0.02;
  var CollisionSolver;
  ((CollisionSolver2) => {
    function getTranslationNeeded(intersectionInformation) {
      if (intersectionInformation.length == 0) {
        return vec3_exports.create();
      }
      let final_mtv = vec3_exports.fromValues(0, 0, 0);
      let max_depth = 0;
      for (let inf of intersectionInformation) {
        if (inf.depth < skin_width) {
          continue;
        }
        const depth = inf.depth - skin_width;
        if (depth > max_depth) {
          max_depth = depth;
        }
        vec3_exports.scaleAndAdd(
          final_mtv,
          final_mtv,
          vec3_exports.normalize(vec3_exports.create(), inf.axis),
          depth
        );
      }
      if (vec3_exports.length(final_mtv) > 0) {
        vec3_exports.scale(final_mtv, vec3_exports.normalize(final_mtv, final_mtv), max_depth);
      }
      return final_mtv;
    }
    CollisionSolver2.getTranslationNeeded = getTranslationNeeded;
    function getInverseMass(object) {
      if (object.isStatic || object.isImmovable || object.mass <= 0) {
        return 0;
      }
      return 1 / object.mass;
    }
    function getWorldMassCenter(object) {
      return vec3_exports.transformMat4(
        vec3_exports.create(),
        object.massCenter,
        object.transform.matrix
      );
    }
    function getAngularVelocityChange(object, angularImpulse) {
      if (object.isStatic || object.isImmovable || object.mass <= 0 || !object.dynamicCollisionResponses) {
        return vec3_exports.create();
      }
      const inverseRotation = quat_exports.invert(
        quat_exports.create(),
        object.transform.rotation
      );
      const localImpulse = vec3_exports.transformQuat(
        vec3_exports.create(),
        angularImpulse,
        inverseRotation
      );
      localImpulse[0] *= object.inverseInertiaLocal[0];
      localImpulse[1] *= object.inverseInertiaLocal[1];
      localImpulse[2] *= object.inverseInertiaLocal[2];
      return vec3_exports.transformQuat(
        vec3_exports.create(),
        localImpulse,
        object.transform.rotation
      );
    }
    function getEffectiveInverseMass(object, contactPoint, direction) {
      const invMass = getInverseMass(object);
      if (invMass === 0) {
        return 0;
      }
      if (!object.dynamicCollisionResponses) {
        return invMass;
      }
      const worldCenter = getWorldMassCenter(object);
      const r = vec3_exports.subtract(vec3_exports.create(), contactPoint, worldCenter);
      const angularImpulse = vec3_exports.cross(vec3_exports.create(), r, direction);
      const angularVelocityChange = getAngularVelocityChange(
        object,
        angularImpulse
      );
      const rotationalVelocityChange = vec3_exports.cross(
        vec3_exports.create(),
        angularVelocityChange,
        r
      );
      return invMass + vec3_exports.dot(direction, rotationalVelocityChange);
    }
    function getVelocityAtPoint(object, contactPoint) {
      const worldCenter = getWorldMassCenter(object);
      const r = vec3_exports.subtract(vec3_exports.create(), contactPoint, worldCenter);
      const rotationalVelocity = vec3_exports.cross(
        vec3_exports.create(),
        object.angularVelocity,
        r
      );
      return vec3_exports.add(vec3_exports.create(), object.velocity, rotationalVelocity);
    }
    function applyAngularImpulse(object, contactPoint, impulse) {
      if (object.isStatic || object.isImmovable || object.mass <= 0 || !object.dynamicCollisionResponses || vec3_exports.len(impulse) < 0.1) {
        return;
      }
      let worldMassCenter = vec3_exports.transformMat4(
        vec3_exports.create(),
        object.massCenter,
        object.transform.matrix
      );
      const r = vec3_exports.subtract(vec3_exports.create(), contactPoint, worldMassCenter);
      const angularImpulse = vec3_exports.cross(vec3_exports.create(), r, impulse);
      const inverseRotation = quat_exports.invert(
        quat_exports.create(),
        object.transform.rotation
      );
      const localAngularImpulse = vec3_exports.transformQuat(
        vec3_exports.create(),
        angularImpulse,
        inverseRotation
      );
      localAngularImpulse[0] *= object.inverseInertiaLocal[0];
      localAngularImpulse[1] *= object.inverseInertiaLocal[1];
      localAngularImpulse[2] *= object.inverseInertiaLocal[2];
      const worldAngularVelocityChange = vec3_exports.transformQuat(
        vec3_exports.create(),
        localAngularImpulse,
        object.transform.rotation
      );
      vec3_exports.add(
        object.angularVelocity,
        object.angularVelocity,
        worldAngularVelocityChange
      );
    }
    function handleCollision(intersectionInformation, po1, po2) {
      for (let inf of intersectionInformation) {
        if (inf.depth < skin_width) {
          continue;
        }
        const contactPoint = inf.point;
        const axis = vec3_exports.normalize(vec3_exports.create(), inf.axis);
        const invMass1 = getInverseMass(po1);
        const invMass2 = getInverseMass(po2);
        if (invMass1 + invMass2 === 0) {
          continue;
        }
        const velocity1 = getVelocityAtPoint(po1, contactPoint);
        const velocity2 = getVelocityAtPoint(po2, contactPoint);
        const relativeVelocity = vec3_exports.subtract(
          vec3_exports.create(),
          velocity1,
          velocity2
        );
        const normalSpeed = vec3_exports.dot(relativeVelocity, axis);
        if (normalSpeed < 0) {
          const restitution = Math.max(
            0,
            Math.max(po1.collisionCoefficient, po2.collisionCoefficient)
          );
          const normalMass = getEffectiveInverseMass(po1, contactPoint, axis) + getEffectiveInverseMass(po2, contactPoint, axis);
          if (normalMass > 1e-8) {
            const normalImpulseMagnitude = -(1 + restitution) * normalSpeed / normalMass;
            const normalImpulse = vec3_exports.scale(
              vec3_exports.create(),
              axis,
              normalImpulseMagnitude
            );
            const tangentVelocity = vec3_exports.scaleAndAdd(
              vec3_exports.create(),
              relativeVelocity,
              axis,
              -normalSpeed
            );
            const tangentSpeed = vec3_exports.length(tangentVelocity);
            let frictionImpulse = vec3_exports.create();
            if (tangentSpeed > 1e-8) {
              const tangent = vec3_exports.scale(
                vec3_exports.create(),
                tangentVelocity,
                1 / tangentSpeed
              );
              const tangentMass = getEffectiveInverseMass(po1, contactPoint, tangent) + getEffectiveInverseMass(po2, contactPoint, tangent);
              if (tangentMass > 1e-8) {
                const frictionCoefficient = Math.max(
                  0,
                  Math.min(po1.frictionCoefficient, po2.frictionCoefficient)
                );
                const desiredFrictionMagnitude = tangentSpeed / tangentMass;
                const maxFrictionMagnitude = frictionCoefficient * normalImpulseMagnitude;
                const frictionMagnitude = Math.min(
                  desiredFrictionMagnitude,
                  maxFrictionMagnitude
                );
                frictionImpulse = vec3_exports.scale(
                  vec3_exports.create(),
                  tangent,
                  -frictionMagnitude
                );
              }
            }
            const impulse = vec3_exports.add(
              vec3_exports.create(),
              normalImpulse,
              frictionImpulse
            );
            const oppositeImpulse = vec3_exports.negate(vec3_exports.create(), impulse);
            vec3_exports.scaleAndAdd(po1.velocity, po1.velocity, impulse, invMass1);
            vec3_exports.scaleAndAdd(
              po2.velocity,
              po2.velocity,
              oppositeImpulse,
              invMass2
            );
            applyAngularImpulse(po1, contactPoint, impulse);
            applyAngularImpulse(po2, contactPoint, oppositeImpulse);
          }
        }
        if (axis[1] > 0.4) {
          po1.onGround = true;
        }
        if (axis[1] < -0.4) {
          po2.onGround = true;
        }
        let displacement = CollisionSolver2.getTranslationNeeded(
          intersectionInformation
        );
        let totalMass = po1.mass + po2.mass;
        let po1Part = 0.5;
        let po2Part = 0.5;
        if (totalMass >= 0) {
          po1Part = po1.mass / totalMass;
          po2Part = po2.mass / totalMass;
        }
        if (po2.isImmovable || po2.isStatic) {
          po1Part = 1;
        }
        if (po1.isImmovable || po1.isStatic) {
          po2Part = 1;
        }
        if (!po1.isImmovable && !po1.isStatic) {
          vec3_exports.scaleAndAdd(
            po1.unearthVelocity,
            po1.unearthVelocity,
            displacement,
            po1Part * 10
          );
        }
        if (!po2.isImmovable && !po2.isStatic) {
          vec3_exports.scaleAndAdd(
            po2.unearthVelocity,
            po2.unearthVelocity,
            displacement,
            -po2Part * 10
          );
        }
      }
    }
    CollisionSolver2.handleCollision = handleCollision;
  })(CollisionSolver || (CollisionSolver = {}));
  var Triangle = class extends Shape {
    originalVertices;
    originalNormal;
    transformedVertices;
    transformedNormals;
    transformedEdges;
    transformedEdgeNormals;
    transformMatrix;
    constructor() {
      super();
      this.originalVertices = new Array();
      this.originalNormal = vec3_exports.create();
      this.transformedVertices = new Array();
      this.transformedNormals = new Array(1);
      this.transformedEdges = new Array();
      this.transformedEdgeNormals = new Array();
      this.transformMatrix = mat4_exports.create();
    }
    setVertices(vertex1, vertex2, vertex3) {
      this.originalVertices.length = 0;
      this.transformedEdges.length = 0;
      this.originalVertices.push(vertex1);
      this.originalVertices.push(vertex2);
      this.originalVertices.push(vertex3);
      vec3_exports.normalize(
        this.originalNormal,
        vec3_exports.cross(
          this.originalNormal,
          vec3_exports.subtract(vec3_exports.create(), vertex1, vertex2),
          vec3_exports.subtract(vec3_exports.create(), vertex3, vertex2)
        )
      );
      this.verticesNeedsUpdate = true;
      this.normalsNeedsUpdate = true;
      this.edgesNeedsUpdate = true;
      this.edgeNormalsNeedsUpdate = true;
    }
    setUpdateNeeded() {
      this.verticesNeedsUpdate = true;
      this.normalsNeedsUpdate = true;
      this.edgesNeedsUpdate = true;
      this.edgeNormalsNeedsUpdate = true;
    }
    setTransformMatrix(matrix) {
      this.transformMatrix = matrix;
      this.verticesNeedsUpdate = true;
      this.normalsNeedsUpdate = true;
      this.edgesNeedsUpdate = true;
      this.edgeNormalsNeedsUpdate = true;
    }
    getOriginalVertices() {
      return this.originalVertices;
    }
    getTransformedVertices() {
      if (this.verticesNeedsUpdate) {
        this.transformedVertices.length = 0;
        for (const originalVertex of this.originalVertices) {
          let transformedVertex = vec3_exports.transformMat4(
            vec3_exports.create(),
            vec3_exports.fromValues(
              originalVertex[0],
              originalVertex[1],
              originalVertex[2]
            ),
            this.transformMatrix
          );
          this.transformedVertices.push(transformedVertex);
        }
        this.verticesNeedsUpdate = false;
      }
      return this.transformedVertices;
    }
    getTransformedNormals() {
      if (this.normalsNeedsUpdate) {
        this.transformedNormals.length = 0;
        this.transformedNormals.push(
          vec3_exports.normalize(
            vec3_exports.create(),
            vec3_exports.transformMat3(
              vec3_exports.create(),
              this.originalNormal,
              mat3_exports.normalFromMat4(mat3_exports.create(), this.transformMatrix)
            )
          )
        );
        this.normalsNeedsUpdate = false;
      }
      return this.transformedNormals;
    }
    getTransformedEdges() {
      if (this.edgesNeedsUpdate) {
        this.getTransformedVertices();
        this.transformedEdges.length = 0;
        this.transformedEdges.push(
          vec3_exports.normalize(
            vec3_exports.create(),
            vec3_exports.subtract(
              vec3_exports.create(),
              this.transformedVertices[1],
              this.transformedVertices[0]
            )
          )
        );
        this.transformedEdges.push(
          vec3_exports.normalize(
            vec3_exports.create(),
            vec3_exports.subtract(
              vec3_exports.create(),
              this.transformedVertices[2],
              this.transformedVertices[1]
            )
          )
        );
        this.transformedEdges.push(
          vec3_exports.normalize(
            vec3_exports.create(),
            vec3_exports.subtract(
              vec3_exports.create(),
              this.transformedVertices[0],
              this.transformedVertices[2]
            )
          )
        );
        this.edgesNeedsUpdate = false;
      }
      return this.transformedEdges;
    }
    getTransformedEdgeNormals() {
      if (this.edgeNormalsNeedsUpdate) {
        this.getTransformedEdges();
        this.getTransformedNormals();
        this.transformedEdgeNormals.length = 0;
        this.transformedEdgeNormals.push(
          vec3_exports.normalize(
            vec3_exports.create(),
            vec3_exports.cross(
              vec3_exports.create(),
              this.transformedEdges[0],
              this.transformedNormals[0]
            )
          )
        );
        this.transformedEdgeNormals.push(
          vec3_exports.normalize(
            vec3_exports.create(),
            vec3_exports.cross(
              vec3_exports.create(),
              this.transformedEdges[1],
              this.transformedNormals[0]
            )
          )
        );
        this.transformedEdgeNormals.push(
          vec3_exports.normalize(
            vec3_exports.create(),
            vec3_exports.cross(
              vec3_exports.create(),
              this.transformedEdges[2],
              this.transformedNormals[0]
            )
          )
        );
        this.edgeNormalsNeedsUpdate = false;
      }
      return this.transformedEdgeNormals;
    }
  };
  var pathInternalTreeMap = /* @__PURE__ */ new Map();
  var PhysicsObject = class _PhysicsObject {
    static idCounter = 0;
    mass = 1;
    massCenter = vec3_exports.create();
    frictionCoefficient = 0;
    collisionCoefficient = 0;
    drag = 0;
    angularDamping = 2;
    velocity = vec3_exports.create();
    impulse = vec3_exports.create();
    force = vec3_exports.create();
    physicsObjectId;
    angularVelocity = vec3_exports.create();
    inverseInertiaLocal = vec3_exports.create();
    unearthVelocity = vec3_exports.create();
    maxVelocityMag = Infinity;
    /**
     * True if this object never moves
     */
    isStatic = false;
    /**
     * True if this object is not effected by collisions (but could potentially effect other objects through collision)
     */
    isImmovable = false;
    /**
     * True if this object should effect other objects on collision
     */
    isCollidable = true;
    /**
     * True if this object should look for objects to collide with
     * False means this will only collide with objects if the other object looks for the collision
     */
    checksForCollisions = true;
    /**
     * True if this object shouldn't be effected by gravity
     */
    ignoreGravity = false;
    /**
     * True if this object should have dynamic collisions (rotations)
     */
    dynamicCollisionResponses = false;
    /**
     * Tree holding the triangles of the mesh, if mesh collision has been set up for this object
     */
    internalTree;
    onGround = false;
    /**
     * Tracks ids of physics objects collided with last update
     */
    collisionsLastUpdate = /* @__PURE__ */ new Set();
    boundingBox;
    transform;
    constructor(transform) {
      this.physicsObjectId = _PhysicsObject.idCounter++;
      if (transform == void 0) {
        this.transform = new Transform();
      } else {
        this.transform = transform;
      }
      this.boundingBox = new OBB();
      this.boundingBox.setTransformMatrix(this.transform.matrix);
    }
    // fullSize object size in local coordinates
    calculateBoxInertia(fullSize) {
      if (this.isStatic || this.isImmovable || this.mass <= 0) {
        vec3_exports.zero(this.inverseInertiaLocal);
        return;
      }
      const w = fullSize[0];
      const h2 = fullSize[1];
      const d = fullSize[2];
      const m = this.mass;
      const ix = m / 12 * (h2 * h2 + d * d);
      const iy = m / 12 * (w * w + d * d);
      const iz = m / 12 * (w * w + h2 * h2);
      this.inverseInertiaLocal[0] = ix > 1e-8 ? 1 / ix : 0;
      this.inverseInertiaLocal[1] = iy > 1e-8 ? 1 / iy : 0;
      this.inverseInertiaLocal[2] = iz > 1e-8 ? 1 / iz : 0;
    }
    setupBoundingBoxFromGraphicsBundle(bundle) {
      bundle.updateMinAndMaxPositions();
      const min42 = bundle.getMinAndMaxPositions().min;
      const max42 = bundle.getMinAndMaxPositions().max;
      this.boundingBox.setMinAndMaxVectors(min42, max42);
      this.calculateBoxInertia(vec3_exports.sub(vec3_exports.create(), max42, min42));
    }
    setupInternalTree(shapes) {
      this.internalTree = new Tree(
        new TreeNode(1, vec3_exports.create(), 0.05, 10, [true, true, true])
      );
      this.internalTree.addContentArray(
        shapes.map((shape) => {
          return new TreeNodeContentElement(shape);
        })
      );
    }
    setupInternalTreeFromGraphicsObject(graphicsObject, path) {
      if (path != void 0 && pathInternalTreeMap.has(path)) {
        this.internalTree = pathInternalTreeMap.get(path);
        return;
      }
      let positions = graphicsObject.getVertexPositions();
      let treeNodes = [];
      for (let i = 0; i < positions.length; i += 3) {
        let index = treeNodes.push(new TreeNodeContentElement(new Triangle())) - 1;
        treeNodes[index].shape.setVertices(
          positions[i],
          positions[i + 1],
          positions[i + 2]
        );
      }
      this.internalTree = new Tree(
        new TreeNode(1, vec3_exports.create(), 0.05, 10, [true, true, true])
      );
      this.internalTree.addContentArray(treeNodes);
      if (path != void 0) {
        pathInternalTreeMap.set(path, this.internalTree);
      }
    }
  };
  var TreePhysicsContentElement = class extends TreeNodeContentElement {
    physicsObject;
    constructor(physicsObject) {
      super(physicsObject.boundingBox);
      this.physicsObject = physicsObject;
    }
  };
  var PhysicsScene = class {
    gravity;
    physicsObjects;
    constraints;
    tree;
    constructor() {
      this.gravity = vec3_exports.fromValues(0, -9.8, 0);
      this.physicsObjects = new Array();
      this.constraints = new Array();
      this.tree = new Tree(
        new TreeNode(100, vec3_exports.fromValues(0, 0, 0), 40, 50, [true, false, true])
      );
    }
    /**
     * Will add a physics object to the PhysicsScene. Will create a new object if none is passed as a parameter.
     * @param physicsObject Optional: Already existing physics object, maybe from another physics scene
     * @returns the physics object
     */
    addNewPhysicsObject(transform, physicsObject) {
      let length62 = -1;
      if (physicsObject != void 0) {
        length62 = this.physicsObjects.push(physicsObject);
      } else {
        length62 = this.physicsObjects.push(new PhysicsObject(transform));
      }
      const treeContent = new TreePhysicsContentElement(
        this.physicsObjects[length62 - 1]
      );
      this.tree.addContent(treeContent);
      return this.physicsObjects[length62 - 1];
    }
    removePhysicsObject(physicsObject) {
      this.tree.removeContent((value) => {
        return physicsObject.physicsObjectId == value.physicsObject.physicsObjectId;
      });
      this.physicsObjects = this.physicsObjects.filter((o) => {
        return physicsObject.physicsObjectId !== o.physicsObjectId;
      });
    }
    addConstraint(constraint) {
      this.constraints.push(constraint);
    }
    doRayCast(ray, ignoreNonCollidableObjects = false, ignoreObjectsList = [], maxDistance = Infinity) {
      let treeContentToTestAgainst = new Array();
      this.tree.getContentForRayCast(ray, treeContentToTestAgainst, maxDistance);
      let closestHit = Infinity;
      let closestObj = null;
      for (let treeContent of treeContentToTestAgainst) {
        if (ignoreObjectsList.find((value) => {
          return value && value.physicsObjectId == treeContent.physicsObject.physicsObjectId;
        }) != void 0) {
          continue;
        }
        if (ignoreNonCollidableObjects && !treeContent.physicsObject.isCollidable) {
          continue;
        }
        let hit = IntersectionTester.doRayCast(
          ray,
          [treeContent.physicsObject.boundingBox],
          Math.min(maxDistance, closestHit)
        );
        if (closestHit > hit) {
          if (treeContent.physicsObject.internalTree != void 0) {
            ray.setInverseMatrix(
              mat4_exports.invert(
                mat4_exports.create(),
                treeContent.physicsObject.transform.matrix
              )
            );
            let internalTreeContentToTestAgainst = new Array();
            treeContent.physicsObject.internalTree.getContentForRayCast(
              ray,
              internalTreeContentToTestAgainst,
              Math.min(maxDistance, closestHit)
            );
            hit = IntersectionTester.doRayCast(
              ray,
              internalTreeContentToTestAgainst.map((value) => {
                return value.shape;
              }),
              Math.min(maxDistance, closestHit)
            );
            ray.setInverseMatrix(mat4_exports.create());
          }
          if (closestHit > hit) {
            closestHit = hit;
            closestObj = treeContent.physicsObject;
          }
        }
      }
      return { distance: closestHit, object: closestObj };
    }
    update(dt, updateStaticObjects = false, calculatePhysics = true) {
      for (let physicsObject of this.physicsObjects) {
        physicsObject.collisionsLastUpdate.clear();
        if (!physicsObject.isStatic || updateStaticObjects) {
          physicsObject.transform.calculateMatrices();
          physicsObject.boundingBox.setUpdateNeeded();
          physicsObject.onGround = false;
        }
      }
      this.tree.recalculate();
      this.tree.prune();
      if (!calculatePhysics) {
        return;
      }
      for (const constraint of this.constraints) {
        constraint.update(dt);
      }
      for (let i = 0; i < this.physicsObjects.length; i++) {
        let physicsObject = this.physicsObjects[i];
        if (physicsObject.isStatic) {
          continue;
        }
        const oldVelocity = vec3_exports.clone(physicsObject.velocity);
        if (!physicsObject.isImmovable && physicsObject.checksForCollisions) {
          let otherObjects = new Array();
          this.tree.getContentFromIntersection(
            [physicsObject.boundingBox],
            otherObjects
          );
          for (let otherObject of otherObjects) {
            if (physicsObject.physicsObjectId == otherObject.physicsObject.physicsObjectId) {
              continue;
            }
            if (!IntersectionTester.identifyIntersection(
              [physicsObject.boundingBox],
              [otherObject.physicsObject.boundingBox]
            )) {
              continue;
            }
            let physicsObjectTestShapes = [
              new TreeNodeContentElement(physicsObject.boundingBox)
            ];
            let otherObjectTestShapes = [
              new TreeNodeContentElement(otherObject.physicsObject.boundingBox)
            ];
            if (physicsObject.internalTree != void 0) {
              physicsObjectTestShapes.length = 0;
              otherObject.physicsObject.boundingBox.setInverseMatrix(
                mat4_exports.invert(mat4_exports.create(), physicsObject.transform.matrix)
              );
              physicsObject.internalTree.getContentFromIntersection(
                [otherObject.physicsObject.boundingBox],
                physicsObjectTestShapes
              );
              for (let internalTreeNode of physicsObjectTestShapes) {
                internalTreeNode.shape.setTransformMatrix(
                  physicsObject.transform.matrix
                );
              }
              otherObject.physicsObject.boundingBox.setInverseMatrix(
                mat4_exports.create()
              );
            }
            if (otherObject.physicsObject.internalTree != void 0) {
              otherObjectTestShapes.length = 0;
              physicsObject.boundingBox.setInverseMatrix(
                mat4_exports.invert(
                  mat4_exports.create(),
                  otherObject.physicsObject.transform.matrix
                )
              );
              otherObject.physicsObject.internalTree.getContentFromIntersection(
                [physicsObject.boundingBox],
                otherObjectTestShapes
              );
              for (let internalTreeNode of otherObjectTestShapes) {
                internalTreeNode.shape.setTransformMatrix(
                  otherObject.physicsObject.transform.matrix
                );
              }
              physicsObject.boundingBox.setInverseMatrix(mat4_exports.create());
            }
            let inf = new Array();
            IntersectionTester.identifyIntersectionInformation(
              physicsObjectTestShapes.map((value) => {
                return value.shape;
              }),
              otherObjectTestShapes.map((value) => {
                return value.shape;
              }),
              inf
            );
            if (physicsObject.internalTree != void 0) {
              for (let shape of physicsObjectTestShapes) {
                shape.shape.setTransformMatrix(mat4_exports.create());
              }
            }
            if (otherObject.physicsObject.internalTree != void 0) {
              for (let shape of otherObjectTestShapes) {
                shape.shape.setTransformMatrix(mat4_exports.create());
              }
            }
            if (inf.length > 0) {
              physicsObject.collisionsLastUpdate.add(
                otherObject.physicsObject.physicsObjectId
              );
              otherObject.physicsObject.collisionsLastUpdate.add(
                physicsObject.physicsObjectId
              );
              if (!physicsObject.isCollidable || !otherObject.physicsObject.isCollidable) {
                continue;
              }
              CollisionSolver.handleCollision(
                inf,
                physicsObject,
                otherObject.physicsObject
              );
            }
          }
        }
        if (!physicsObject.isStatic) {
          if (!physicsObject.ignoreGravity) {
            vec3_exports.scaleAndAdd(
              physicsObject.velocity,
              physicsObject.velocity,
              this.gravity,
              dt
            );
          }
          vec3_exports.scaleAndAdd(
            physicsObject.velocity,
            physicsObject.velocity,
            physicsObject.force,
            dt / physicsObject.mass
          );
          vec3_exports.scaleAndAdd(
            physicsObject.velocity,
            physicsObject.velocity,
            physicsObject.impulse,
            1 / physicsObject.mass
          );
          let xzVelocity = vec3_exports.clone(physicsObject.velocity);
          xzVelocity[1] = 0;
          vec3_exports.scaleAndAdd(
            physicsObject.velocity,
            physicsObject.velocity,
            xzVelocity,
            -1 * physicsObject.drag * dt
          );
          if (vec3_exports.len(physicsObject.velocity) > physicsObject.maxVelocityMag) {
            vec3_exports.scale(
              physicsObject.velocity,
              vec3_exports.normalize(physicsObject.velocity, physicsObject.velocity),
              physicsObject.maxVelocityMag
            );
          }
          vec3_exports.zero(physicsObject.force);
          vec3_exports.zero(physicsObject.impulse);
          let translation = vec3_exports.scale(
            vec3_exports.create(),
            vec3_exports.add(vec3_exports.create(), oldVelocity, physicsObject.velocity),
            0.5 * dt
          );
          vec3_exports.scaleAndAdd(
            translation,
            translation,
            physicsObject.unearthVelocity,
            dt
          );
          vec3_exports.scale(
            physicsObject.unearthVelocity,
            physicsObject.unearthVelocity,
            0.9
          );
          if (vec3_exports.len(translation) > 1e-3 || vec3_exports.len(physicsObject.angularVelocity) > 1e-3) {
            physicsObject.transform.translate(translation);
            const angularSpeed = vec3_exports.length(physicsObject.angularVelocity);
            if (angularSpeed > 1e-8) {
              const axis = vec3_exports.scale(
                vec3_exports.create(),
                physicsObject.angularVelocity,
                1 / angularSpeed
              );
              const deltaRotation = quat_exports.setAxisAngle(
                quat_exports.create(),
                axis,
                angularSpeed * dt
              );
              quat_exports.multiply(
                physicsObject.transform.rotation,
                deltaRotation,
                physicsObject.transform.rotation
              );
              quat_exports.normalize(
                physicsObject.transform.rotation,
                physicsObject.transform.rotation
              );
              vec3_exports.scale(
                physicsObject.angularVelocity,
                physicsObject.angularVelocity,
                Math.exp(-physicsObject.angularDamping * dt)
              );
              if (vec3_exports.squaredLength(physicsObject.angularVelocity) < 1e-6) {
                vec3_exports.set(physicsObject.angularVelocity, 0, 0, 0);
              }
            }
            physicsObject.transform.calculateMatrices();
          }
        }
      }
    }
  };
  var Ray = class extends Shape {
    start;
    dir;
    inverseMatrix;
    constructor() {
      super();
      this.start = vec3_exports.create();
      this.dir = vec3_exports.fromValues(0, 0, 1);
      this.inverseMatrix = mat4_exports.create();
      this.verticesNeedsUpdate = true;
    }
    setStart(start) {
      vec3_exports.copy(this.start, start);
    }
    setDir(dir) {
      vec3_exports.normalize(this.dir, dir);
    }
    getDir() {
      let start = this.getTransformedVertices()[0];
      let end = vec3_exports.transformMat4(
        vec3_exports.create(),
        vec3_exports.add(vec3_exports.create(), this.start, this.dir),
        this.inverseMatrix
      );
      return vec3_exports.subtract(vec3_exports.create(), end, start);
    }
    setStartAndDir(start, dir) {
      vec3_exports.copy(this.start, start);
      vec3_exports.normalize(this.dir, dir);
    }
    setInverseMatrix(matrix) {
      this.inverseMatrix = matrix;
    }
    getTransformedVertices() {
      return [vec3_exports.transformMat4(vec3_exports.create(), this.start, this.inverseMatrix)];
    }
    getTransformedNormals() {
      return [];
    }
    getTransformedEdges() {
      return [vec3_exports.normalize(vec3_exports.create(), this.getDir())];
    }
    getTransformedEdgeNormals() {
      return [];
    }
  };
  var MousePicking;
  ((MousePicking22) => {
    function GetRayHitPosition(camera, renderer, mousePosition, physicsScene, ignoreNonCollidableObjects = true) {
      let rect = renderer.domElement.getClientRects()[0];
      let ndc = vec2_exports.fromValues(
        (mousePosition[0] - rect.left) / rect.width,
        (mousePosition[1] - rect.top) / rect.height
      );
      ndc[0] = ndc[0] * 2 - 1;
      ndc[1] = ndc[1] * -2 + 1;
      let ray = MousePicking22.GetRay(camera, ndc);
      let dist42 = physicsScene.doRayCast(ray, ignoreNonCollidableObjects).distance;
      if (dist42 < Infinity) {
        return vec3_exports.scaleAndAdd(
          vec3_exports.create(),
          camera.getPosition(),
          ray.getDir(),
          dist42
        );
      }
      return null;
    }
    MousePicking22.GetRayHitPosition = GetRayHitPosition;
    function GetRayHit(camera, renderer, mousePosition, physicsScene, ignoreNonCollidableObjects = true) {
      let rect = renderer.domElement.getClientRects()[0];
      let ndc = vec2_exports.fromValues(
        (mousePosition[0] - rect.left) / rect.width,
        (mousePosition[1] - rect.top) / rect.height
      );
      ndc[0] = ndc[0] * 2 - 1;
      ndc[1] = ndc[1] * -2 + 1;
      let ray = MousePicking22.GetRay(camera, ndc);
      return physicsScene.doRayCast(ray, ignoreNonCollidableObjects);
    }
    MousePicking22.GetRayHit = GetRayHit;
    function GetRay(camera, mouseNDC) {
      let mouseRayClip = vec4_exports.fromValues(mouseNDC[0], mouseNDC[1], -1, 1);
      let mouseRayCamera = vec4_exports.transformMat4(
        vec4_exports.create(),
        mouseRayClip,
        mat4_exports.invert(mat4_exports.create(), camera.getProjectionMatrix())
      );
      mouseRayCamera[2] = -1;
      mouseRayCamera[3] = 0;
      let mouseRayWorld4D = vec4_exports.transformMat4(
        vec4_exports.create(),
        mouseRayCamera,
        mat4_exports.invert(mat4_exports.create(), camera.getViewMatrix())
      );
      let dir = vec3_exports.normalize(
        vec3_exports.create(),
        vec3_exports.fromValues(
          mouseRayWorld4D[0],
          mouseRayWorld4D[1],
          mouseRayWorld4D[2]
        )
      );
      let ray = new Ray();
      ray.setDir(dir);
      ray.setStart(vec3_exports.clone(camera.getPosition()));
      return ray;
    }
    MousePicking22.GetRay = GetRay;
  })(MousePicking || (MousePicking = {}));
  var axisDirections = {
    [
      1
      /* X */
    ]: vec3_exports.fromValues(1, 0, 0),
    [
      2
      /* Y */
    ]: vec3_exports.fromValues(0, 1, 0),
    [
      3
      /* Z */
    ]: vec3_exports.fromValues(0, 0, 1)
  };
  var planeAxes = {
    [
      4
      /* XY */
    ]: {
      first: vec3_exports.fromValues(1, 0, 0),
      second: vec3_exports.fromValues(0, 1, 0),
      normal: vec3_exports.fromValues(0, 0, 1)
    },
    [
      5
      /* XZ */
    ]: {
      first: vec3_exports.fromValues(1, 0, 0),
      second: vec3_exports.fromValues(0, 0, 1),
      normal: vec3_exports.fromValues(0, 1, 0)
    },
    [
      6
      /* YZ */
    ]: {
      first: vec3_exports.fromValues(0, 1, 0),
      second: vec3_exports.fromValues(0, 0, 1),
      normal: vec3_exports.fromValues(1, 0, 0)
    }
  };
  var colourX = vec4_exports.fromValues(1, 0.25, 0.25, 1);
  var colourY = vec4_exports.fromValues(0.35, 1, 0.35, 1);
  var colourZ = vec4_exports.fromValues(0.35, 0.6, 1, 1);
  var colourScreen = vec4_exports.fromValues(1, 1, 1, 1);
  var colourHighlight = vec4_exports.fromValues(1, 0.95, 0.2, 1);
  var Command = class _Command {
    childCommands = /* @__PURE__ */ new Map();
    logic;
    updatePhysics;
    addCommand(commandChain, commandLogic, updatePhysics = false) {
      const commands = commandChain.split(" ").filter((part) => part.length > 0);
      if (commands.length == 0) {
        if (this.logic != void 0) {
          console.warn("Overwriting logic for console command!");
        }
        this.logic = commandLogic;
        this.updatePhysics = updatePhysics;
        return;
      }
      const identifiers = commands[0].split("/");
      for (const identifier of identifiers) {
        let remainingCommandChain = "";
        for (let i = 1; i < commands.length; i++) {
          remainingCommandChain += commands[i] + " ";
        }
        let child;
        if (this.childCommands.has(identifier)) {
          child = this.childCommands.get(identifier);
        } else {
          this.childCommands.set(identifier, new _Command());
        }
        this.childCommands.get(identifier).addCommand(remainingCommandChain.trim(), commandLogic);
      }
    }
    getCommand(commandChain) {
      const commands = commandChain.split(" ").filter((part) => part.length > 0);
      if (commands.length == 0) {
        return { command: this, remainingArgs: "" };
      }
      if (!this.childCommands.has(commands[0])) {
        return { command: this, remainingArgs: commandChain };
      }
      let remainingCommandChain = "";
      for (let i = 1; i < commands.length; i++) {
        remainingCommandChain += commands[i] + " ";
      }
      return this.childCommands.get(commands[0]).getCommand(remainingCommandChain.trim());
    }
    getAutocomplete(commandChain) {
      const commands = commandChain.split(" ").filter((part) => part.length > 0);
      if (commands.length == 0) {
        return {
          complete: "",
          suggestions: Array.from(this.childCommands.keys())
        };
      }
      const matches = Array.from(this.childCommands.keys()).filter(
        (key) => key.startsWith(commands[0])
      );
      const exactMatch = matches.find((match) => match == commands[0]);
      const endsWithSpace = commandChain.endsWith(" ");
      if (commands.length == 1) {
        if (exactMatch != void 0 && endsWithSpace) {
          let childCompleteAndSuggestion = this.childCommands.get(commands[0]).getAutocomplete("");
          childCompleteAndSuggestion.complete = commands[0] + " ";
          if (childCompleteAndSuggestion.suggestions.length == 1) {
            childCompleteAndSuggestion.complete = commands[0] + " " + childCompleteAndSuggestion.suggestions[0] + " ";
            childCompleteAndSuggestion.suggestions.length = 0;
          }
          return childCompleteAndSuggestion;
        }
        if (matches.length == 1) {
          if (exactMatch != void 0) {
            return { complete: exactMatch + " ", suggestions: [] };
          }
          if (endsWithSpace) {
            return { complete: "", suggestions: [] };
          }
          return { complete: matches[0] + " ", suggestions: [] };
        }
        return { complete: "", suggestions: matches };
      }
      if (exactMatch != void 0) {
        let childCompleteAndSuggestion = this.childCommands.get(commands[0]).getAutocomplete(
          commandChain.trimStart().substring(commands[0].length).trimStart()
        );
        if (childCompleteAndSuggestion.complete.length > 0) {
          childCompleteAndSuggestion.complete = commands[0] + " " + childCompleteAndSuggestion.complete;
        }
        return childCompleteAndSuggestion;
      }
      return { complete: "", suggestions: [] };
    }
  };
  var baseCommand = new Command();
  var Vec3Lerp = class {
    duration;
    start;
    diff;
    timer = 0;
    constructor(duration, start, end) {
      this.reset(duration, start, end);
    }
    reset(duration, start, end) {
      this.duration = Math.max(duration, 1e-5);
      this.start = vec3_exports.clone(start);
      this.diff = vec3_exports.sub(vec3_exports.create(), end, this.start);
      this.timer = 0;
    }
    /**
     *
     * @param dt delta time
     * @param interpolatedOutput output updated in place
     * Returns if the interpolation is done
     */
    update(dt, interpolatedOutput) {
      this.timer += dt;
      vec3_exports.scaleAndAdd(
        interpolatedOutput,
        this.start,
        this.diff,
        Math.min(this.timer, this.duration) / this.duration
      );
      return this.timer > this.duration;
    }
  };
  var applicationStartTime = Date.now();
  common_exports.setMatrixArrayType(Array);

  // src/Generators/LabyrinthGenerator.ts
  var import_seedrandom = __toESM(require_seedrandom2(), 1);
  var DisjointSets = class {
    size;
    set;
    constructor(size) {
      this.size = size;
      this.set = new Array(size).fill(-1);
    }
    find(x) {
      if (this.set[x] == void 0) {
        return null;
      }
      if (this.set[x] < 0) {
        return x;
      } else {
        return this.find(this.set[x]);
      }
    }
    findCompress(x) {
      if (this.set[x] == void 0) {
        return null;
      }
      if (this.set[x] < 0) {
        return x;
      } else {
        this.set[x] = this.findCompress(this.set[x]);
        return this.set[x];
      }
    }
    unionSetsRank(root1, root2) {
      if (this.set[root1] < this.set[root2]) {
        this.set[root2] = root1;
      } else if (this.set[root1] > this.set[root2]) {
        this.set[root1] = root2;
      } else {
        this.set[root2] = root1;
        this.set[root1]--;
      }
    }
    numberOfTrees() {
      let returnValue = 0;
      for (let i = 0; i < this.size; i++) {
        if (this.set != void 0 && this.set[i] < 0) {
          returnValue++;
        }
      }
      return returnValue;
    }
    printSet() {
      console.log(this.set);
    }
  };
  var LabyrinthGenerator;
  ((LabyrinthGenerator2) => {
    function getLabyrinth(xSize, ySize, mustGoRooms, noGoRooms, connectionRooms, keepWallChance = 1, rand = import_seedrandom.default.alea()) {
      if (mustGoRooms.some((room) => {
        noGoRooms.includes(room);
      })) {
        console.error("Labyrinth generator: Some mustGoRoom is a noGoRoom");
        return null;
      }
      for (const room of mustGoRooms) {
        if (room[0] < 0 || room[0] >= xSize || room[1] < 0 || room[1] >= ySize) {
          console.error(
            "Labyrinth generator: mustGoRooms includes a room outside of the grid"
          );
          return null;
        }
      }
      xSize = xSize * 2 + 1;
      ySize = ySize * 2 + 1;
      let map = new Array(xSize);
      for (let i = 0; i < xSize; i++) {
        map[i] = new Array();
      }
      generateMap(map, xSize, ySize);
      generateMaze(
        map,
        xSize,
        ySize,
        mustGoRooms,
        noGoRooms,
        connectionRooms,
        rand,
        keepWallChance
      );
      return map;
    }
    LabyrinthGenerator2.getLabyrinth = getLabyrinth;
    function generateMap(map, xSize, ySize) {
      let counter = 3;
      for (let j = 0; j < ySize; j++) {
        for (let i = 0; i < xSize; i++) {
          if (i % 2 == 0 || j % 2 == 0) {
            if (i % 2 == 0 && j % 2 == 0) {
              map[i][j] = 2;
            } else {
              map[i][j] = 1;
            }
          } else {
            map[i][j] = counter;
            counter++;
          }
        }
      }
    }
    function calculateWallNumbersNextToRooom(x, y, xSize, ySize, nrWalls) {
      let returnObject = { up: null, down: null, left: null, right: null };
      returnObject.left = x + ((xSize - 1) / 2 * 2 - 1) * y - 1;
      returnObject.right = returnObject.left + 1;
      returnObject.up = returnObject.right - (xSize - 1) / 2;
      returnObject.down = returnObject.left + (xSize - 1) / 2;
      if (returnObject.left < 0 || returnObject.left >= nrWalls || x <= 0) {
        returnObject.left = null;
      }
      if (returnObject.right < 0 || returnObject.right >= nrWalls || x >= (xSize - 1) / 2 - 1) {
        returnObject.right = null;
      }
      if (returnObject.up < 0 || returnObject.up >= nrWalls || y <= 0) {
        returnObject.up = null;
      }
      if (returnObject.down < 0 || returnObject.down >= nrWalls || y >= (ySize - 1) / 2 - 1) {
        returnObject.down = null;
      }
      return returnObject;
    }
    function generateMaze(map, xSize, ySize, mustGoRooms, noGoRooms, connectionRooms, rand, keepWallChance = 1) {
      let spaces = new DisjointSets((xSize - 1) / 2 * ((ySize - 1) / 2));
      for (const noGoRoom of noGoRooms) {
        if (noGoRoom[0] >= 0 && noGoRoom[0] < (xSize - 1) / 2 && noGoRoom[1] >= 0 && noGoRoom[1] < (ySize - 1) / 2) {
          spaces.set[noGoRoom[1] * ((xSize - 1) / 2) + noGoRoom[0]] = null;
        }
      }
      let nrOfWalls = (xSize - 1) / 2 * ((ySize - 1) / 2) * 2 - (xSize - 1) / 2 - (ySize - 1) / 2;
      let tested = new Array(nrOfWalls);
      for (let i = 0; i < nrOfWalls; i++) {
        tested[i] = 0;
      }
      let walls = new Array(nrOfWalls);
      for (let i = 0; i < nrOfWalls; i++) {
        walls[i] = 1;
      }
      let firstMustGoRoomNr = -1;
      if (mustGoRooms.length > 0) {
        firstMustGoRoomNr = mustGoRooms[0][1] * ((xSize - 1) / 2) + mustGoRooms[0][0];
        let done = false;
        while (!done) {
          done = true;
          for (let i = 0; i < mustGoRooms.length; i++) {
            if (spaces.find(
              mustGoRooms[0][1] * ((xSize - 1) / 2) + mustGoRooms[0][0]
            ) != spaces.find(
              mustGoRooms[i][1] * ((xSize - 1) / 2) + mustGoRooms[i][0]
            )) {
              done = false;
              break;
            }
          }
          if (!done) {
            removeRandomWall(
              map,
              xSize,
              ySize,
              spaces,
              walls,
              tested,
              nrOfWalls,
              rand
            );
          }
        }
      } else {
        while (spaces.numberOfTrees() > 1) {
          removeRandomWall(
            map,
            xSize,
            ySize,
            spaces,
            walls,
            tested,
            nrOfWalls,
            rand
          );
        }
      }
      for (const connectionRoom of connectionRooms) {
        if (connectionRoom[0] >= 0 && connectionRoom[0] < (xSize - 1) / 2 && connectionRoom[1] >= 0 && connectionRoom[1] < (ySize - 1) / 2) {
          for (let x = -1; x < 2; x++) {
            for (let y = -1; y < 2; y++) {
              if (x != 0 && y != 0) {
                continue;
              }
              if (x == 0 && y == 0) {
                continue;
              }
              if (connectionRoom[0] + x >= 0 && connectionRoom[0] + x < (xSize - 1) / 2 && connectionRoom[1] + y >= 0 && connectionRoom[1] + y < (ySize - 1) / 2) {
                let connectionRoomNr = connectionRoom[1] * ((xSize - 1) / 2) + connectionRoom[0];
                let adjecentRoomNr = (connectionRoom[1] + y) * ((xSize - 1) / 2) + connectionRoom[0] + x;
                if (spaces.set[adjecentRoomNr] != void 0) {
                  if (spaces.findCompress(connectionRoomNr) != spaces.findCompress(adjecentRoomNr)) {
                    if (firstMustGoRoomNr >= 0 && spaces.find(connectionRoomNr) == spaces.find(firstMustGoRoomNr)) {
                      spaces.set[adjecentRoomNr] = connectionRoomNr;
                    } else {
                      spaces.set[connectionRoomNr] = adjecentRoomNr;
                    }
                  }
                  let wallNrs = calculateWallNumbersNextToRooom(
                    connectionRoom[0],
                    connectionRoom[1],
                    xSize,
                    ySize,
                    nrOfWalls
                  );
                  if (x == -1 && wallNrs.left != void 0) {
                    walls[wallNrs.left] = 0;
                  }
                  if (x == 1 && wallNrs.right != void 0) {
                    walls[wallNrs.right] = 0;
                  }
                  if (y == -1 && wallNrs.up != void 0) {
                    walls[wallNrs.up] = 0;
                  }
                  if (y == 1 && wallNrs.down != void 0) {
                    walls[wallNrs.down] = 0;
                  }
                }
              }
            }
          }
        }
      }
      markEmptySpaces(map, xSize, ySize, spaces, mustGoRooms);
      removeWalls(map, xSize, ySize, walls);
      const checkIfNextToInaccessible = function(x, y) {
        for (let i = -1; i < 2; i++) {
          for (let j = -1; j < 2; j++) {
            if (i == 0 && j == 0) {
              continue;
            }
            if (x + i < 0 || y + j < 0 || x + i >= xSize || y + j >= ySize) {
              return true;
            }
            if (map[x + i][y + j] == -1) {
              return true;
            }
          }
        }
        return false;
      };
      const checkIfWallIsUnnecessary = function(x, y) {
        for (let i = -1; i < 2; i++) {
          for (let j = -1; j < 2; j++) {
            if (i == 0 && j == 0) {
              continue;
            }
            if (x + i < 0 || y + j < 0 || x + i >= xSize || y + j >= ySize) {
              continue;
            }
            if (map[x + i][y + j] == 0) {
              return false;
            }
          }
        }
        return true;
      };
      for (let column = 0; column < xSize; column++) {
        for (let row = 0; row < ySize; row++) {
          if (map[column][row] == 0 && checkIfNextToInaccessible(column, row)) {
            map[column][row] = -1;
          }
        }
      }
      for (let column = 0; column < xSize; column++) {
        for (let row = 0; row < ySize; row++) {
          if (map[column][row] > 0 && checkIfWallIsUnnecessary(column, row)) {
            map[column][row] = -1;
          }
        }
      }
      for (let column = 0; column < xSize; column++) {
        for (let row = 0; row < ySize; row++) {
          if (map[column][row] == 1 && !checkIfNextToInaccessible(column, row) && rand() > keepWallChance) {
            map[column][row] = 0;
          }
        }
      }
      const checkAbove = function(x, y) {
        if (y == 0) {
          return false;
        }
        if (map[x][y - 1] <= 0) {
          return false;
        }
        return true;
      };
      const checkLeft = function(x, y) {
        if (x == 0) {
          return false;
        }
        if (map[x - 1][y] <= 0) {
          return false;
        }
        return true;
      };
      const checkBelow = function(x, y) {
        if (y == ySize - 1) {
          return false;
        }
        if (map[x][y + 1] <= 0) {
          return false;
        }
        return true;
      };
      const checkRight = function(x, y) {
        if (x == xSize - 1) {
          return false;
        }
        if (map[x + 1][y] <= 0) {
          return false;
        }
        return true;
      };
      for (let column = 0; column < xSize; column++) {
        for (let row = 0; row < ySize; row++) {
          if (map[column][row] <= 0) {
            continue;
          }
          if (!checkAbove(column, row) && !checkBelow(column, row) && checkLeft(column, row) && checkRight(column, row)) {
            map[column][row] = 1;
          }
          if (checkAbove(column, row) && checkBelow(column, row) && !checkLeft(column, row) && !checkRight(column, row)) {
            map[column][row] = 2;
          }
          if (!checkAbove(column, row) && checkBelow(column, row) && !checkLeft(column, row) && checkRight(column, row)) {
            map[column][row] = 3;
          }
          if (!checkAbove(column, row) && checkBelow(column, row) && checkLeft(column, row) && !checkRight(column, row)) {
            map[column][row] = 4;
          }
          if (checkAbove(column, row) && !checkBelow(column, row) && checkLeft(column, row) && !checkRight(column, row)) {
            map[column][row] = 5;
          }
          if (checkAbove(column, row) && !checkBelow(column, row) && !checkLeft(column, row) && checkRight(column, row)) {
            map[column][row] = 6;
          }
          if (!checkAbove(column, row) && checkBelow(column, row) && checkLeft(column, row) && checkRight(column, row)) {
            map[column][row] = 7;
          }
          if (checkAbove(column, row) && checkBelow(column, row) && checkLeft(column, row) && !checkRight(column, row)) {
            map[column][row] = 8;
          }
          if (checkAbove(column, row) && !checkBelow(column, row) && checkLeft(column, row) && checkRight(column, row)) {
            map[column][row] = 9;
          }
          if (checkAbove(column, row) && checkBelow(column, row) && !checkLeft(column, row) && checkRight(column, row)) {
            map[column][row] = 10;
          }
          if (checkAbove(column, row) && checkBelow(column, row) && checkLeft(column, row) && checkRight(column, row)) {
            map[column][row] = 11;
          }
          if (!checkAbove(column, row) && !checkBelow(column, row) && checkLeft(column, row) && !checkRight(column, row)) {
            map[column][row] = 12;
          }
          if (!checkAbove(column, row) && !checkBelow(column, row) && !checkLeft(column, row) && checkRight(column, row)) {
            map[column][row] = 13;
          }
          if (checkAbove(column, row) && !checkBelow(column, row) && !checkLeft(column, row) && !checkRight(column, row)) {
            map[column][row] = 14;
          }
          if (!checkAbove(column, row) && checkBelow(column, row) && !checkLeft(column, row) && !checkRight(column, row)) {
            map[column][row] = 15;
          }
          if (!checkAbove(column, row) && !checkBelow(column, row) && !checkLeft(column, row) && !checkRight(column, row)) {
            map[column][row] = 16;
          }
          if (checkIfNextToInaccessible(column, row)) {
            map[column][row] += 16;
          }
        }
      }
    }
    function markEmptySpaces(map, xSize, ySize, spaces, mustGoRooms) {
      let startSet = null;
      if (mustGoRooms.length > 0) {
        startSet = map[mustGoRooms[0][0] * 2 + 1][mustGoRooms[0][1] * 2 + 1] - 3;
      }
      for (let y = 0; y < ySize; y++) {
        for (let x = 0; x < xSize; x++) {
          if (map[x][y] > 2) {
            if (startSet != void 0 && spaces.find(map[x][y] - 3) == spaces.find(startSet)) {
              map[x][y] = 0;
            } else if (startSet == void 0 && spaces.find(map[x][y] - 3) != void 0) {
              map[x][y] = 0;
            } else {
              map[x][y] = -1;
            }
          }
        }
      }
    }
    function removeWalls(map, xSize, ySize, walls) {
      let wallCounter = 0;
      for (let j = 1; j < ySize - 1; j++) {
        for (let k = 1; k < xSize - 1; k++) {
          if (map[k][j] == 1) {
            wallCounter++;
            map[k][j] = walls[wallCounter - 1];
          }
          if (map[k][j] > 2) {
            map[k][j] = 0;
          }
        }
      }
    }
    function removeRandomWall(map, xSize, ySize, spaces, walls, tested, nrOfWalls, rand) {
      let randWallSeed = Math.floor(rand() * getUnTested(tested, nrOfWalls));
      let randWall = getIdxUnTested(tested, nrOfWalls, randWallSeed);
      if (walls[randWall] != 0 && tested[randWall] != 1) {
        let elements = new Array();
        getElements(map, xSize, ySize, randWall, elements);
        if (spaces.findCompress(elements[0]) != void 0 && spaces.findCompress(elements[1]) != void 0 && spaces.findCompress(elements[0]) != spaces.findCompress(elements[1])) {
          spaces.unionSetsRank(
            spaces.find(elements[0]),
            spaces.find(elements[1])
          );
          walls[randWall] = 0;
        }
      }
      tested[randWall] = 1;
    }
    function getElements(map, xSize, ySize, randWall, elements) {
      let wallCounter = 0;
      let e1 = 0;
      let e2 = 0;
      for (let j = 0; j < ySize - 1; j++) {
        for (let k = 0; k < xSize - 1; k++) {
          if (map[k][j] == 1 && k != 0 && j != 0) {
            wallCounter++;
          }
          if (wallCounter == randWall + 1) {
            if (j % 2 == 0) {
              e1 = map[k][j - 1] - 3;
              e2 = map[k][j + 1] - 3;
            } else {
              e1 = map[k - 1][j] - 3;
              e2 = map[k + 1][j] - 3;
            }
            j = ySize - 1;
            k = xSize - 1;
          }
        }
      }
      elements.push(e1);
      elements.push(e2);
    }
    function getUnTested(tested, nrOfWalls) {
      let returnValue = 0;
      for (let i = 0; i < nrOfWalls; i++) {
        if (tested[i] == 0) {
          returnValue++;
        }
      }
      return returnValue;
    }
    function getIdxUnTested(tested, nrOfWalls, nr) {
      let returnValue = 0;
      let counter = 0;
      for (let i = 0; i < nrOfWalls; i++) {
        if (tested[i] == 0) {
          if (counter == nr) {
            returnValue = i;
            i = nrOfWalls;
          }
          counter++;
        }
      }
      return returnValue;
    }
    function getAsciiMap(map, visitedRooms) {
      if (map == void 0) {
        return;
      }
      const asciiRepresentations = new Array(
        "   ",
        "\u2500\u2500\u2500",
        " | ",
        " \u250C\u2500",
        "\u2500\u2510 ",
        "\u2500\u2518 ",
        " \u2514\u2500",
        "\u2500\u252C\u2500",
        "\u2500\u2524 ",
        "\u2500\u2534\u2500",
        " \u251C\u2500",
        "\u2500\u253C\u2500",
        "\u2500  ",
        // End piece with wall on left
        "  \u2500",
        // End piece with wall on right
        " | ",
        // End piece with wall above
        " | ",
        // End piece with wall below
        " \xA4 ",
        // Pillar
        "\u2550\u2550\u2550",
        " \u2551 ",
        " \u2554\u2550",
        "\u2550\u2557 ",
        "\u2550\u255D ",
        " \u255A\u2550",
        "\u2550\u2566\u2550",
        "\u2550\u2563 ",
        "\u2550\u2569\u2550",
        " \u2560\u2550",
        "\u2550\u256C\u2550",
        "\u2550  ",
        // End piece with wall on left
        "  \u2550",
        // End piece with wall on right
        " \u2551 ",
        // End piece with wall above
        " \u2551 ",
        // End piece with wall below
        " \xA4 "
        // Pillar
      );
      const narrowMap = false;
      const xSize = map.length;
      const ySize = map[0].length;
      let output = "";
      for (let j = 0; j < ySize; j++) {
        for (let i = 0; i < xSize; i++) {
          if (visitedRooms != void 0) {
            let visited = false;
            for (let xOffset = -2; xOffset < 3 && !visited; xOffset++) {
              for (let yOffset = -2; yOffset < 3 && !visited; yOffset++) {
                if (visitedRooms.has(
                  (i + xOffset - 1) / 2 + ";" + (j + yOffset - 1) / 2
                )) {
                  visited = true;
                }
              }
            }
            if (!visited) {
              if (narrowMap) {
                output += " ";
              } else {
                output += "   ";
              }
              continue;
            }
          }
          if (map[i][j] >= 0 && map[i][j] < asciiRepresentations.length) {
            if (narrowMap) {
              output += asciiRepresentations[map[i][j]][1];
            } else {
              output += asciiRepresentations[map[i][j]];
            }
          } else {
            if (narrowMap) {
              output += "\u2591";
            } else {
              output += "\u2591\u2591\u2591";
            }
          }
        }
        output += "\n";
      }
      return output;
    }
    LabyrinthGenerator2.getAsciiMap = getAsciiMap;
  })(LabyrinthGenerator || (LabyrinthGenerator = {}));

  // src/Generators/Map/ProceduralMapGenerator.ts
  var import_seedrandom2 = __toESM(require_seedrandom2(), 1);
  var floorLayouts = [
    `
  44d4e
  44444
  44544
  `,
    `
  54s44
  `,
    `
  54011
  44111
  01101
  11114
  `,
    `
  54111
  44111
  11111
  11114
  `,
    `
  5411114
  4411111
  1111111
  1111111
  4111111
  `
    // `
    // 000111121111000
    // 523211111112321
    // 110001111100011
    // 111000111000111
    // 1c11000100011a1
    // 111110444011111
    // 2111114441b1112
    // 11d110444011111
    // 111110010011111
    // 111000111000111
    // 110001111100011
    // 123211111112321
    // 000111121111000
    // `,
    // `
    // 11111331111111011011111111111111111111111111111
    // 11011011110131111111110133101111131111101110111
    // 11111011111333111111011033111111101111111331111
    // 11111111110131111111011111011011111111111331111
    // 11111111111111110111133111111111113101110110111
    // 11133111111101111111333311111110111111111111111
    // 11101110111111111111133111111111111111011110111
    // 11111111111111011111111111110131111110110111111
    // 11010111101111111110111101111111111101111111111
    // 11111311111011111111111111111113311110101111111
    // 11111111111111111111111111111113111111111111111
    // `,
  ];
  var wallPieceModels = new Array(
    {
      paths: [
        "Assets/objs/MyDungeon/FloorNoGrate.obj",
        "Assets/objs/MyDungeon/FloorGrate.obj",
        "Assets/objs/MyDungeon/Bridge.obj"
      ],
      rot: [0],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    },
    {
      paths: [
        "Assets/objs/dungeonPack/wall_gated.obj",
        "Assets/objs/dungeonPack/wall_archedwindow_gated_scaffold.obj",
        "Assets/objs/dungeonPack/wall_shelves.obj"
      ],
      rot: [0, 180],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    },
    {
      paths: [
        "Assets/objs/dungeonPack/wall_gated.obj",
        "Assets/objs/dungeonPack/wall_archedwindow_gated_scaffold.obj",
        "Assets/objs/dungeonPack/wall_shelves.obj"
      ],
      rot: [90, 270],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_corner_gated.obj"],
      rot: [90],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_corner_gated.obj"],
      rot: [0],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_corner_gated.obj"],
      rot: [270],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_corner_gated.obj"],
      rot: [180],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_Tsplit.obj"],
      rot: [0],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_Tsplit.obj"],
      rot: [270],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_Tsplit.obj"],
      rot: [180],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_Tsplit.obj"],
      rot: [90],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_crossing.obj"],
      rot: [0],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_endcap.obj"],
      rot: [0],
      posOffset: vec3_exports.fromValues(-2, 0, 0)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_endcap.obj"],
      rot: [180],
      posOffset: vec3_exports.fromValues(2, 0, 0)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_endcap.obj"],
      rot: [270],
      posOffset: vec3_exports.fromValues(0, 0, -2)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_endcap.obj"],
      rot: [90],
      posOffset: vec3_exports.fromValues(0, 0, 2)
    },
    {
      paths: [
        "Assets/objs/dungeonPack/pillar.obj",
        "Assets/objs/dungeonPack/pillar_decorated.obj",
        "Assets/objs/dungeonPack/crates_stacked.obj"
      ],
      rot: [0, 45, 90, 135, 180, 225, 270, 315],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    },
    {
      paths: [
        "Assets/objs/dungeonPack/wall.obj",
        "Assets/objs/dungeonPack/wall_cracked.obj"
      ],
      rot: [0],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    },
    {
      paths: [
        "Assets/objs/dungeonPack/wall.obj",
        "Assets/objs/dungeonPack/wall_cracked.obj"
      ],
      rot: [90],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_corner.obj"],
      rot: [90],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_corner.obj"],
      rot: [0],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_corner.obj"],
      rot: [270],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_corner.obj"],
      rot: [180],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_Tsplit.obj"],
      rot: [0],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_Tsplit.obj"],
      rot: [270],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_Tsplit.obj"],
      rot: [180],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_Tsplit.obj"],
      rot: [90],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_crossing.obj"],
      rot: [0],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_endcap.obj"],
      rot: [0],
      posOffset: vec3_exports.fromValues(-2, 0, 0)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_endcap.obj"],
      rot: [180],
      posOffset: vec3_exports.fromValues(2, 0, 0)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_endcap.obj"],
      rot: [270],
      posOffset: vec3_exports.fromValues(0, 0, -2)
    },
    {
      paths: ["Assets/objs/dungeonPack/wall_endcap.obj"],
      rot: [90],
      posOffset: vec3_exports.fromValues(0, 0, 2)
    },
    {
      paths: ["Assets/objs/dungeonPack/pillar.obj"],
      rot: [0],
      posOffset: vec3_exports.fromValues(0, 0, 0)
    }
  );
  var roomSize = 10;
  var physicsObjectScales = [
    vec3_exports.fromValues(2, 5, 2),
    // Pillar / top left
    vec3_exports.fromValues(roomSize - 1, 5, 2),
    // Top wall
    vec3_exports.fromValues(2, 5, roomSize - 1)
    // Left wall
  ];
  var ProceduralMap = class {
    scene;
    instancedMeshes;
    physicsScene;
    floorPhysicsObject;
    map;
    exploredAsciiMap;
    visitedRooms;
    playerSpawnRoom;
    exitRoom;
    currentFloor = 1;
    pointLight = null;
    floorPhysicsObjects = [];
    focusRoom;
    columns;
    rows;
    npcsStartInfo = [];
    graphicsContent = [];
    cullingUpdateNeeded = true;
    mapGenerationRand;
    randomRoomRand;
    startDropRand;
    constructor(scene, physicsScene, floorNumber, level, gameSeed) {
      this.mapGenerationRand = import_seedrandom2.default.alea(gameSeed + floorNumber.toFixed(0));
      this.randomRoomRand = import_seedrandom2.default.alea(
        gameSeed + floorNumber.toFixed(0) + "roomRand"
      );
      this.startDropRand = import_seedrandom2.default.alea(
        gameSeed + floorNumber.toFixed(0) + "dropRand"
      );
      this.scene = scene;
      this.physicsScene = physicsScene;
      this.instancedMeshes = /* @__PURE__ */ new Map();
      this.playerSpawnRoom = vec2_exports.fromValues(0, 0);
      this.currentFloor = floorNumber;
      this.generateFloor(this.currentFloor, level);
    }
    generateFloor(floorNumber, level) {
      this.visitedRooms = /* @__PURE__ */ new Set();
      this.exploredAsciiMap = "";
      this.focusRoom = vec2_exports.fromValues(-1, -1);
      const mapLayout = this.getMapLayoutForFloor(floorNumber);
      let mustGoRooms = [];
      let noGoRooms = [];
      let connectionRooms = [];
      let dropRooms = [];
      this.npcsStartInfo.length = 0;
      this.columns = 0;
      let rowNr = 0;
      for (let row of mapLayout.split("\n")) {
        row = row.trim();
        if (row.length == 0) {
          continue;
        }
        this.columns = Math.max(this.columns, row.length);
        for (let columnNr = 0; columnNr < row.length; columnNr++) {
          if (row[columnNr] == "0") {
            noGoRooms.push([columnNr, rowNr]);
          }
          if (row[columnNr] == "2") {
            mustGoRooms.push([columnNr, rowNr]);
          }
          if (row[columnNr] == "3") {
            noGoRooms.push([columnNr, rowNr]);
            connectionRooms.push([columnNr, rowNr]);
          }
          if (row[columnNr] == "4") {
            mustGoRooms.push([columnNr, rowNr]);
            connectionRooms.push([columnNr, rowNr]);
          }
          if (row[columnNr] == "5") {
            mustGoRooms.push([columnNr, rowNr]);
            connectionRooms.push([columnNr, rowNr]);
            vec2_exports.set(this.playerSpawnRoom, columnNr, rowNr);
          }
          if (row[columnNr] == "d") {
            mustGoRooms.push([columnNr, rowNr]);
            dropRooms.push(vec2_exports.fromValues(columnNr, rowNr));
          } else if (row[columnNr] == "e") {
            mustGoRooms.push([columnNr, rowNr]);
            this.exitRoom = vec2_exports.set(
              vec2_exports.create(),
              columnNr * 2 + 1,
              rowNr * 2 + 1
            );
          } else if (row[columnNr] >= "a" && row[columnNr] <= "z" || row[columnNr] >= "A" && row[columnNr] <= "Z") {
            mustGoRooms.push([columnNr, rowNr]);
            this.npcsStartInfo.push({
              startPos: vec2_exports.fromValues(columnNr, rowNr),
              static: row[columnNr] == "s"
            });
          }
        }
        rowNr++;
      }
      this.rows = rowNr;
      this.map = LabyrinthGenerator.getLabyrinth(
        this.columns,
        this.rows,
        mustGoRooms,
        noGoRooms,
        connectionRooms,
        0.85,
        this.mapGenerationRand
      );
      this.floorPhysicsObject = this.physicsScene.addNewPhysicsObject();
      this.floorPhysicsObject.isStatic = true;
      this.floorPhysicsObject.frictionCoefficient = 10;
      vec3_exports.set(
        this.floorPhysicsObject.transform.position,
        this.columns * roomSize / 2,
        -0.5,
        this.rows * roomSize / 2
      );
      vec3_exports.set(
        this.floorPhysicsObject.transform.scale,
        this.columns * roomSize * 2,
        1,
        this.rows * roomSize * 2
      );
      this.createMeshes(this.scene, this.mapGenerationRand);
      let resolutionFactor = 10;
      let heightMapColumns = this.columns * 3 * resolutionFactor;
      let heightMapRows = this.rows * 3 * resolutionFactor;
      let heightmap = this.scene.addNewFlatHeightmap(
        heightMapColumns,
        heightMapRows,
        roomSize / resolutionFactor,
        roomSize / resolutionFactor,
        "CSS:rgb(0, 0, 0)",
        "CSS:rgb(0, 0, 0)"
      );
      const heightmapDepth = 110;
      const heightmapHeight = 113;
      vec3_exports.set(
        heightmap.transform.position,
        -this.columns * roomSize + 0.5,
        -heightmapDepth,
        -this.rows * roomSize + 0.5
      );
      vec3_exports.set(heightmap.transform.scale, 1, heightmapHeight, 1);
      let heightsArray = [];
      const getHeightmapHeight = (i, j) => {
        let roomX = Math.floor(i / resolutionFactor - this.columns);
        let roomY = Math.floor(j / resolutionFactor - this.rows);
        if (roomX < 0 || roomY < 0 || roomX >= this.columns || roomY >= this.rows) {
          return 1;
        } else if (
          // Check if this is ground and not below a bridge or a grate
          !this.identifyGrates(roomX, roomY) && this.map[roomX * 2 + 1][roomY * 2 + 1] == 0 && this.identifyBridge(roomX, roomY) == 0 /* NOT_A_BRIDGE */
        ) {
          return (heightmapDepth - 0.03) / heightmapHeight;
        } else if (this.identifyGrates(roomX, roomY) && (i % resolutionFactor < 1 || i % resolutionFactor > resolutionFactor - 2 || j % resolutionFactor < 1 || j % resolutionFactor > resolutionFactor - 2)) {
          return (heightmapDepth - 0.03) / heightmapHeight;
        }
        return 0;
      };
      for (let j = 0; j < heightMapRows; j++) {
        for (let i = 0; i < heightMapColumns; i++) {
          let heightToPush = 0;
          for (let altJ = -2; altJ < 3; altJ++) {
            for (let altI = -2; altI < 3; altI++) {
              let testHeight = getHeightmapHeight(i + altI, j + altJ);
              if (testHeight < 1 || altI == 0 && altJ == 0) {
                heightToPush = Math.max(heightToPush, testHeight);
              }
            }
          }
          heightsArray.push(heightToPush);
        }
      }
      heightmap.graphicsObject.readHeightDataFromHeightArray(
        heightsArray
      );
      heightmap.updateMinAndMaxPositions();
      if (this.exitRoom == void 0) {
        this.exitRoom = this.findExitRoom(this.playerSpawnRoom);
      }
      this.createExitLight(this.scene);
      for (const dropRoom of dropRooms) {
        const dropPosition = vec3_exports.fromValues(
          dropRoom[0] * roomSize + roomSize * 0.5,
          0.5,
          dropRoom[1] * roomSize + roomSize * 0.5
        );
        level.itemHandler.dropStartingItems(3, dropPosition, this.startDropRand);
      }
    }
    getMapLayoutForFloor(floorNumber) {
      floorNumber -= 1;
      if (floorNumber < floorLayouts.length) {
        return floorLayouts[floorNumber];
      }
      return floorLayouts[floorLayouts.length - 1];
    }
    identifyBridge(mapColumn, mapRow) {
      if (mapColumn <= 1 || mapColumn >= this.columns - 1 || mapRow <= 1 || mapRow >= this.rows - 1) {
        return 0 /* NOT_A_BRIDGE */;
      }
      if (this.map[(mapColumn - 1) * 2 + 1][mapRow * 2 + 1] == 0 && this.map[(mapColumn + 1) * 2 + 1][mapRow * 2 + 1] == 0 && this.map[mapColumn * 2 + 1][(mapRow - 1) * 2 + 1] == -1 && this.map[mapColumn * 2 + 1][(mapRow + 1) * 2 + 1] == -1) {
        return 1 /* HORIZONTAL_BRIDGE */;
      }
      if (this.map[(mapColumn - 1) * 2 + 1][mapRow * 2 + 1] == -1 && this.map[(mapColumn + 1) * 2 + 1][mapRow * 2 + 1] == -1 && this.map[mapColumn * 2 + 1][(mapRow - 1) * 2 + 1] == 0 && this.map[mapColumn * 2 + 1][(mapRow + 1) * 2 + 1] == 0) {
        return 2 /* VERTICAL_BRIGE */;
      }
      return 0 /* NOT_A_BRIDGE */;
    }
    // Only put tiles with grates if no more than one wall is adjacent
    identifyGrates(mapColumn, mapRow) {
      return Number(this.map[mapColumn * 2 + 1 - 1][mapRow * 2 + 1] == 0) + Number(this.map[mapColumn * 2 + 1 + 1][mapRow * 2 + 1] == 0) + Number(this.map[mapColumn * 2 + 1][mapRow * 2 + 1 - 1] == 0) + Number(this.map[mapColumn * 2 + 1][mapRow * 2 + 1 + 1] == 0) >= 3;
    }
    createMeshes(scene, rand) {
      for (let piece of wallPieceModels) {
        for (let path of piece.paths)
          if (path != "") {
            if (!this.instancedMeshes.has(path)) {
              this.instancedMeshes.set(
                path,
                scene.addNewInstancedMesh(
                  path,
                  "Assets/Textures/dungeon_texture.png",
                  "CSS:rgb(0, 0, 0)"
                )
              );
            }
          }
      }
      this.instancedMeshes.set(
        "Assets/objs/dungeonPack/floor_tile_big_grate_open.obj",
        scene.addNewInstancedMesh(
          "Assets/objs/dungeonPack/floor_tile_big_grate_open.obj",
          "CSS:rgb(40, 40, 40)",
          "CSS:rgb(0, 0, 0)"
        )
      );
      this.instancedMeshes.set(
        "Assets/objs/dungeonPack/wall_half.obj",
        scene.addNewInstancedMesh(
          "Assets/objs/dungeonPack/wall_half.obj",
          "Assets/Textures/dungeon_texture.png",
          "CSS:rgb(0, 0, 0)"
        )
      );
      for (let column = 0; column < this.columns + 1; column++) {
        this.graphicsContent.push([]);
        for (let row = 0; row < this.rows + 1; row++) {
          this.graphicsContent[column].push([]);
          if (column < this.columns && row < this.rows) {
            if (this.map[column * 2 + 1][row * 2 + 1] == 0) {
              const paths = wallPieceModels[0].paths;
              let isBridge = false;
              let transform = null;
              const bridgeType = this.identifyBridge(column, row);
              if (bridgeType != 0 /* NOT_A_BRIDGE */) {
                let mesh = this.instancedMeshes.get(paths[2]);
                transform = this.scene.addNewInstanceOfInstancedMesh(mesh);
                vec3_exports.set(transform.scale, 0.83, 0.83, 0.83);
                if (bridgeType == 2 /* VERTICAL_BRIGE */) {
                  quat_exports.fromEuler(
                    transform.rotation,
                    0,
                    column * 90 + row * 90,
                    0
                  );
                }
                isBridge = true;
              } else if (this.identifyGrates(column, row)) {
                let mesh = this.instancedMeshes.get(paths[1]);
                transform = this.scene.addNewInstanceOfInstancedMesh(mesh);
                vec3_exports.set(transform.scale, 0.9, 0.9, 0.9);
              } else {
                let mesh = this.instancedMeshes.get(paths[0]);
                transform = this.scene.addNewInstanceOfInstancedMesh(mesh);
                vec3_exports.set(transform.scale, 0.9, 0.9, 0.9);
              }
              vec3_exports.set(
                transform.position,
                roomSize * column + roomSize * 0.5,
                0,
                roomSize * row + roomSize * 0.5
              );
              if (!isBridge) {
                quat_exports.fromEuler(
                  transform.rotation,
                  0,
                  column * 90 + row * 90,
                  0
                );
              }
              transform.calculateMatrices();
              this.graphicsContent[column][row].push(transform);
            } else if (this.map[column * 2 + 1][row * 2 + 1] == -1) {
              let mesh = this.instancedMeshes.get(
                "Assets/objs/dungeonPack/floor_tile_big_grate_open.obj"
              );
              let transform = this.scene.addNewInstanceOfInstancedMesh(mesh);
              vec3_exports.set(
                transform.position,
                roomSize * column + roomSize * 0.5,
                -10,
                roomSize * row + roomSize * 0.5
              );
              quat_exports.fromEuler(
                transform.rotation,
                0,
                column * 90 + row * 90,
                0
              );
              vec3_exports.set(transform.scale, 2.5, 2.5, 2.5);
              transform.calculateMatrices();
              this.graphicsContent[column][row].push(transform);
            }
          }
          if (column < this.columns && this.map[column * 2 + 1][row * 2] > 0 && this.map[column * 2 + 1][row * 2] < wallPieceModels.length) {
            let isBridge = false;
            const paths = wallPieceModels[this.map[column * 2 + 1][row * 2]].paths;
            const rots = wallPieceModels[this.map[column * 2 + 1][row * 2]].rot;
            let mesh = this.instancedMeshes.get(
              paths[Math.floor(rand() * paths.length)]
            );
            let transform = this.scene.addNewInstanceOfInstancedMesh(mesh);
            vec3_exports.set(
              transform.position,
              roomSize * column + roomSize * 0.5 - 1,
              0,
              roomSize * row
            );
            if (this.identifyBridge(column, row - 1) != 0 /* NOT_A_BRIDGE */ || this.identifyBridge(column, row) != 0 /* NOT_A_BRIDGE */) {
              isBridge = true;
              vec3_exports.set(transform.scale, 1, 0.3, 1);
            } else {
              vec3_exports.set(transform.scale, 1, 1, 1);
            }
            quat_exports.fromEuler(
              transform.rotation,
              0,
              rots[Math.floor(rand() * rots.length)],
              0
            );
            transform.calculateMatrices();
            this.graphicsContent[column][row].push(transform);
            mesh = this.instancedMeshes.get(
              "Assets/objs/dungeonPack/wall_half.obj"
            );
            transform = this.scene.addNewInstanceOfInstancedMesh(mesh);
            vec3_exports.set(
              transform.position,
              roomSize * column + roomSize * 0.5 + 1,
              0,
              roomSize * row
            );
            if (isBridge) {
              vec3_exports.set(transform.scale, 1, 0.3, 1);
            } else {
              vec3_exports.set(transform.scale, 1, 1, 1);
            }
            quat_exports.fromEuler(transform.rotation, 0, rots[0], 0);
            transform.calculateMatrices();
            this.graphicsContent[column][row].push(transform);
            let phyTrans = new Transform();
            vec3_exports.set(
              phyTrans.position,
              column * roomSize + roomSize * 0.5,
              0,
              row * roomSize
            );
            phyTrans.scale = vec3_exports.clone(physicsObjectScales[1]);
            if (isBridge) {
              phyTrans.scale[1] *= 0.3;
            }
            let physObj = this.physicsScene.addNewPhysicsObject(phyTrans);
            physObj.isStatic = true;
            physObj.frictionCoefficient = 0;
            this.floorPhysicsObjects.push(physObj);
          }
          if (row < this.rows && this.map[column * 2][row * 2 + 1] > 0 && this.map[column * 2][row * 2 + 1] < wallPieceModels.length) {
            let isBridge = false;
            const paths = wallPieceModels[this.map[column * 2][row * 2 + 1]].paths;
            const rots = wallPieceModels[this.map[column * 2][row * 2 + 1]].rot;
            let mesh = this.instancedMeshes.get(
              paths[Math.floor(rand() * paths.length)]
            );
            let transform = this.scene.addNewInstanceOfInstancedMesh(mesh);
            vec3_exports.set(
              transform.position,
              roomSize * column,
              0,
              roomSize * row + roomSize * 0.5 + 1
            );
            if (this.identifyBridge(column - 1, row) != 0 /* NOT_A_BRIDGE */ || this.identifyBridge(column, row) != 0 /* NOT_A_BRIDGE */) {
              vec3_exports.set(transform.scale, 1, 0.3, 1);
              isBridge = true;
            } else {
              vec3_exports.set(transform.scale, 1, 1, 1);
            }
            quat_exports.fromEuler(
              transform.rotation,
              0,
              rots[Math.floor(rand() * rots.length)],
              0
            );
            transform.calculateMatrices();
            this.graphicsContent[column][row].push(transform);
            mesh = this.instancedMeshes.get(
              "Assets/objs/dungeonPack/wall_half.obj"
            );
            transform = this.scene.addNewInstanceOfInstancedMesh(mesh);
            vec3_exports.set(
              transform.position,
              roomSize * column,
              0,
              roomSize * row + roomSize * 0.5 - 1
            );
            if (isBridge) {
              vec3_exports.set(transform.scale, 1, 0.3, 1);
            } else {
              vec3_exports.set(transform.scale, 1, 1, 1);
            }
            quat_exports.fromEuler(transform.rotation, 0, rots[0], 0);
            transform.calculateMatrices();
            this.graphicsContent[column][row].push(transform);
            let phyTrans = new Transform();
            vec3_exports.set(
              phyTrans.position,
              column * roomSize,
              0,
              row * roomSize + roomSize * 0.5
            );
            phyTrans.scale = vec3_exports.clone(physicsObjectScales[2]);
            if (isBridge) {
              phyTrans.scale[1] *= 0.3;
            }
            let physObj = this.physicsScene.addNewPhysicsObject(phyTrans);
            physObj.isStatic = true;
            physObj.frictionCoefficient = 0;
            this.floorPhysicsObjects.push(physObj);
          }
          if (this.map[column * 2][row * 2] > 0 && this.map[column * 2][row * 2] < wallPieceModels.length) {
            const paths = wallPieceModels[this.map[column * 2][row * 2]].paths;
            const rots = wallPieceModels[this.map[column * 2][row * 2]].rot;
            let path = paths[Math.floor(rand() * paths.length)];
            let mesh = this.instancedMeshes.get(path);
            let transform = this.scene.addNewInstanceOfInstancedMesh(mesh);
            vec3_exports.set(transform.position, roomSize * column, 0, roomSize * row);
            vec3_exports.set(transform.scale, 1, 1, 1);
            quat_exports.fromEuler(
              transform.rotation,
              0,
              rots[Math.floor(rand() * rots.length)],
              0
            );
            vec3_exports.add(
              transform.position,
              transform.position,
              wallPieceModels[this.map[column * 2][row * 2]].posOffset
            );
            transform.calculateMatrices();
            this.graphicsContent[column][row].push(transform);
            if (this.map[column * 2][row * 2] % 16 < 12 || this.map[column * 2][row * 2] % 16 > 15) {
              let phyTrans = new Transform();
              vec3_exports.set(phyTrans.position, column * roomSize, 0, row * roomSize);
              phyTrans.scale = vec3_exports.clone(physicsObjectScales[0]);
              let physObj = this.physicsScene.addNewPhysicsObject(phyTrans);
              physObj.isStatic = true;
              physObj.frictionCoefficient = 0;
              this.floorPhysicsObjects.push(physObj);
            }
          }
        }
      }
      this.cullingUpdateNeeded = true;
      this.physicsScene.update(0, true, false);
    }
    isFrustumCullingNeeded() {
      return this.cullingUpdateNeeded;
    }
    doFrustumCulling() {
      for (let col = 0; col < this.graphicsContent.length; col++) {
        if (Math.abs(col - this.focusRoom[0]) > 4) {
          continue;
        }
        for (let row = 0; row < this.graphicsContent[col].length; row++) {
          if (Math.abs(row - this.focusRoom[1]) > 4) {
            continue;
          }
          for (const objectToEnable of this.graphicsContent[col][row]) {
            objectToEnable.enabled = true;
          }
        }
      }
      this.cullingUpdateNeeded = false;
    }
    checkIfVoid(position) {
      let room = vec2_exports.floor(
        vec2_exports.create(),
        vec2_exports.scale(
          vec2_exports.create(),
          vec2_exports.fromValues(position[0], position[2]),
          1 / roomSize
        )
      );
      if (room[0] < 0 || room[0] >= this.columns || room[1] < 0 || room[1] >= this.rows) {
        return true;
      }
      if (this.map[room[0] * 2 + 1][room[1] * 2 + 1] == -1) {
        return true;
      }
      return false;
    }
    checkIfOutsideOfMap(position) {
      let room = vec2_exports.floor(
        vec2_exports.create(),
        vec2_exports.scale(
          vec2_exports.create(),
          vec2_exports.fromValues(position[0], position[2]),
          1 / roomSize
        )
      );
      if (room[0] < 0 || room[0] >= this.columns || room[1] < 0 || room[1] >= this.rows) {
        return true;
      }
      return false;
    }
    updateFocusRoom(characterPosition) {
      let room = vec2_exports.floor(
        vec2_exports.create(),
        vec2_exports.scale(vec2_exports.create(), characterPosition, 1 / roomSize)
      );
      if (room[0] < 0 || room[0] >= this.columns || room[1] < 0 || room[1] >= this.rows) {
        return;
      }
      if (!vec2_exports.equals(room, this.focusRoom)) {
        this.focusRoom = room;
        this.visitedRooms.add(room[0] + ";" + room[1]);
        this.exploredAsciiMap = LabyrinthGenerator.getAsciiMap(
          this.map,
          this.visitedRooms
        );
      }
    }
    reconstructPath(previous, target) {
      const path = [];
      let current = target;
      while (current !== null) {
        path.push(vec2_exports.clone(current));
        current = previous[current[0]][current[1]];
      }
      return path.reverse();
    }
    findPath(start, target) {
      const rows = this.map.length;
      const cols = this.map[0].length;
      const directions2 = [
        vec2_exports.fromValues(0, 1),
        // Right
        vec2_exports.fromValues(1, 0),
        // Down
        vec2_exports.fromValues(0, -1),
        // Left
        vec2_exports.fromValues(-1, 0)
        // Up
      ];
      const distance6 = Array.from(
        { length: rows },
        () => Array(cols).fill(Infinity)
      );
      const previous = Array.from(
        { length: rows },
        () => Array(cols).fill(null)
      );
      class PriorityQueue {
        elements = [];
        enqueue(item, priority) {
          this.elements.push({ item, priority });
          this.elements.sort((a, b) => a.priority - b.priority);
        }
        dequeue() {
          return this.elements.shift()?.item;
        }
        isEmpty() {
          return this.elements.length === 0;
        }
      }
      const queue = new PriorityQueue();
      distance6[start[0]][start[1]] = 0;
      queue.enqueue(start, 0);
      while (!queue.isEmpty()) {
        const current = queue.dequeue();
        const [x, y] = current;
        if (vec2_exports.equals(current, target)) {
          return this.reconstructPath(previous, target);
        }
        for (const dir of directions2) {
          const neighbor = vec2_exports.add(vec2_exports.create(), current, dir);
          const nx = neighbor[0];
          const ny = neighbor[1];
          if (nx >= 0 && nx < rows && ny >= 0 && ny < cols && this.map[nx][ny] == 0) {
            const newDist = distance6[x][y] + 1;
            if (newDist < distance6[nx][ny]) {
              distance6[nx][ny] = newDist;
              previous[nx][ny] = vec2_exports.clone(current);
              queue.enqueue(neighbor, newDist);
            }
          }
        }
      }
      return null;
    }
    getRandomAccessibleRoomCoords(notAllowed) {
      let coordsSet = new Array();
      for (let x = 0; x < this.map.length; x++) {
        for (let y = 0; y < this.map[x].length; y++) {
          if (this.map[x][y] == 0) {
            if (notAllowed && notAllowed.includes(vec2_exports.fromValues(x, y))) {
              continue;
            }
            coordsSet.push(vec2_exports.fromValues(x, y));
          }
        }
      }
      return coordsSet[Math.floor(this.randomRoomRand() * coordsSet.length)];
    }
    getRoomCenterWorldPos(room) {
      let x = (room[0] - 1) / 2 * roomSize + roomSize / 2;
      let y = (room[1] - 1) / 2 * roomSize + roomSize / 2;
      return vec3_exports.fromValues(x, 0, y);
    }
    getRoomCoordsFromWorldPos(worldPos) {
      return vec2_exports.fromValues(
        Math.floor(worldPos[0] / roomSize) * 2 + 1,
        Math.floor(worldPos[2] / roomSize) * 2 + 1
      );
    }
    getAsciiMapOfVisitedRooms() {
      return this.exploredAsciiMap;
    }
    getMapSize() {
      return vec2_exports.fromValues(
        (this.map.length - 1) / 2 * roomSize,
        (this.map[0].length - 1) / 2 * roomSize
      );
    }
    // Find avalible spawn as far away from player as possible
    // TODO Right now it will always be the same position (bottom right corner)
    // figure out a more fun exit finder that is also not too close to spawn
    findExitRoom(playerSpawnRoom) {
      const accessibleRooms = [];
      for (let x = 1; x < this.map.length; x += 2) {
        for (let y = 1; y < this.map[0].length; y += 2) {
          if (this.map[x][y] === 0) {
            accessibleRooms.push(vec2_exports.fromValues(x, y));
          }
        }
      }
      let maxDistance = 0;
      let exitRoom = playerSpawnRoom;
      const startRoom = vec2_exports.fromValues(
        playerSpawnRoom[0] * 2 + 1,
        playerSpawnRoom[1] * 2 + 1
      );
      for (const room of accessibleRooms) {
        const path = this.findPath(room, startRoom);
        if (path == void 0) {
          continue;
        }
        const distance6 = path.length;
        if (distance6 > maxDistance) {
          maxDistance = distance6;
          exitRoom = room;
        }
      }
      return exitRoom;
    }
    getCurrentFloor() {
      return this.currentFloor;
    }
    getPlayerSpawnRoom() {
      return this.playerSpawnRoom;
    }
    getExitRoom() {
      return this.exitRoom;
    }
    getExitRoomPos() {
      return this.getRoomCenterWorldPos(this.exitRoom);
    }
    createExitLight(scene) {
      this.pointLight = scene.addNewPointLight();
      if (this.pointLight) {
        vec3_exports.copy(this.pointLight.position, this.getExitRoomPos());
        this.pointLight.position[1] = 2;
        vec3_exports.set(this.pointLight.colour, 0, 1.5, 0);
        this.pointLight.linear = 0.09;
        this.pointLight.quadratic = 0.132;
        this.pointLight.constant = 1;
        this.pointLight.castShadow = false;
      }
    }
  };

  // src/GUI/GameGUI.ts
  var GameGUI = class {
    gameGuiDiv;
    mapDisplay;
    characterDisplay;
    floorDisplay;
    constructor(guiRenderer) {
      this.gameGuiDiv = guiRenderer.getNewDiv();
      this.gameGuiDiv.getElement().style.width = "100%";
      this.gameGuiDiv.getElement().style.height = "100%";
      this.floorDisplay = guiRenderer.getNew2DText(this.gameGuiDiv);
      this.floorDisplay.position[0] = 0.91;
      this.floorDisplay.position[1] = 0.92;
      this.floorDisplay.getElement().style.color = "white";
      this.floorDisplay.textString = "Floor 1";
      this.floorDisplay.getElement().style.zIndex = "1";
      this.mapDisplay = guiRenderer.getNew3DText(this.gameGuiDiv);
      this.mapDisplay.getElement().style.color = "#ffffff30";
      this.mapDisplay.getElement().style.whiteSpace = "pre";
      this.mapDisplay.scaleWithWindow = true;
      this.mapDisplay.scaleFontWithDistance = true;
      this.mapDisplay.size = 800;
      this.mapDisplay.getElement().style.zIndex = "1";
      this.characterDisplay = guiRenderer.getNew3DText(this.gameGuiDiv);
      this.characterDisplay.getElement().style.color = "#00FF0040";
      this.characterDisplay.textString = "o";
      this.characterDisplay.scaleWithWindow = true;
      this.characterDisplay.scaleFontWithDistance = true;
      this.characterDisplay.center = true;
      this.characterDisplay.size = 400;
      this.characterDisplay.getElement().style.zIndex = "0";
    }
  };

  // src/Input.js
  var InputHandler = class {
    constructor() {
      this.keys = [];
      this.buttons = /* @__PURE__ */ new Map();
      this.gamepads = new Array();
      this.mousePosition = { x: 0, y: 0, previousX: 0, previousY: 0 };
      this.mouseClicked = false;
      this.mouseRightClicked = false;
      this.mouseMovementSinceLast = [0, 0];
      this.simulateTouchBasedOnMouse = false;
      this.touchUsed = false;
      let self2 = this;
      document.addEventListener("keydown", function(event) {
        self2.keys[event.key.toUpperCase()] = true;
        self2.touchUsed = false;
      });
      document.addEventListener("keyup", function(event) {
        self2.keys[event.key.toUpperCase()] = false;
        self2.touchUsed = false;
      });
      document.addEventListener("mousemove", function(event) {
        self2.mouseMoveCallBack(event);
        self2.mouseMovementSinceLast[0] += event.movementX;
        self2.mouseMovementSinceLast[1] += event.movementY;
        self2.mousePosition = {
          x: event.clientX,
          y: event.clientY,
          previousX: self2.mousePosition.x,
          previousY: self2.mousePosition.y
        };
        if (self2.simulateTouchBasedOnMouse && self2.mouseClicked) {
          self2.handleTouch([event]);
        }
      });
      document.addEventListener("mousedown", (event) => {
        if (event.button == 0) {
          self2.mouseClicked = true;
          if (self2.simulateTouchBasedOnMouse) {
            self2.handleTouch([event]);
          }
        } else if (event.button == 2) {
          self2.mouseRightClicked = true;
        }
      });
      document.addEventListener("mouseup", (event) => {
        if (event.button == 0) {
          self2.mouseClicked = false;
          if (self2.simulateTouchBasedOnMouse) {
            self2.handleTouch([]);
          }
        } else if (event.button == 2) {
          self2.mouseRightClicked = false;
        }
      });
      document.addEventListener("touchstart", function(event) {
        self2.handleTouch(event.touches);
      });
      document.addEventListener("touchmove", function(event) {
        event.preventDefault();
        self2.handleTouch(event.touches);
      });
      document.addEventListener("touchend", function(event) {
        self2.handleTouch(event.touches);
      });
      this.joystickLeftDirection = [0, 0];
      this.joystickRightDirection = [0, 0];
    }
    mouseMoveCallBack(event) {
    }
    handleTouch(touches) {
      this.touchUsed = true;
    }
    getMouseMovement() {
      let diff = [this.mouseMovementSinceLast[0], this.mouseMovementSinceLast[1]];
      this.mouseMovementSinceLast = [0, 0];
      return diff;
    }
    updateGamepad() {
      if (window.isSecureContext) {
        this.gamepads = navigator.getGamepads();
        for (const gp of this.gamepads) {
          if (!gp) {
            continue;
          }
          this.touchUsed = false;
          if (Math.abs(gp.axes[0]) > 0.1) {
            this.joystickLeftDirection[0] = gp.axes[0];
          } else {
            this.joystickLeftDirection[0] = 0;
          }
          if (Math.abs(gp.axes[1]) > 0.1) {
            this.joystickLeftDirection[1] = gp.axes[1];
          } else {
            this.joystickLeftDirection[1] = 0;
          }
          this.touchUsed = false;
          if (Math.abs(gp.axes[2]) > 0.1) {
            this.joystickRightDirection[0] = gp.axes[2];
          } else {
            this.joystickRightDirection[0] = 0;
          }
          if (Math.abs(gp.axes[3]) > 0.1) {
            this.joystickRightDirection[1] = gp.axes[3];
          } else {
            this.joystickRightDirection[1] = 0;
          }
          for (const key of this.buttons.keys()) {
            this.buttons.set(key, false);
          }
          if (gp.buttons[0].value > 0.5) {
            this.buttons.set("A", true);
          }
          if (gp.buttons[1].value > 0.5) {
            this.buttons.set("B", true);
          }
          if (gp.buttons[2].value > 0.5) {
            this.buttons.set("C", true);
          }
        }
      }
    }
  };
  var Input = new InputHandler();

  // ../node_modules/gl-matrix/esm/common.js
  var EPSILON2 = 1e-6;
  var ARRAY_TYPE2 = typeof Float32Array !== "undefined" ? Float32Array : Array;
  var RANDOM2 = Math.random;
  var degree2 = Math.PI / 180;
  if (!Math.hypot) Math.hypot = function() {
    var y = 0, i = arguments.length;
    while (i--) {
      y += arguments[i] * arguments[i];
    }
    return Math.sqrt(y);
  };

  // ../node_modules/gl-matrix/esm/mat2.js
  var mat2_exports2 = {};
  __export(mat2_exports2, {
    LDU: () => LDU2,
    add: () => add10,
    adjoint: () => adjoint4,
    clone: () => clone10,
    copy: () => copy10,
    create: () => create10,
    determinant: () => determinant5,
    equals: () => equals11,
    exactEquals: () => exactEquals10,
    frob: () => frob5,
    fromRotation: () => fromRotation6,
    fromScaling: () => fromScaling5,
    fromValues: () => fromValues10,
    identity: () => identity7,
    invert: () => invert7,
    mul: () => mul10,
    multiply: () => multiply10,
    multiplyScalar: () => multiplyScalar5,
    multiplyScalarAndAdd: () => multiplyScalarAndAdd5,
    rotate: () => rotate6,
    scale: () => scale10,
    set: () => set10,
    str: () => str10,
    sub: () => sub8,
    subtract: () => subtract8,
    transpose: () => transpose4
  });
  function create10() {
    var out = new ARRAY_TYPE2(4);
    if (ARRAY_TYPE2 != Float32Array) {
      out[1] = 0;
      out[2] = 0;
    }
    out[0] = 1;
    out[3] = 1;
    return out;
  }
  function clone10(a) {
    var out = new ARRAY_TYPE2(4);
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    out[3] = a[3];
    return out;
  }
  function copy10(out, a) {
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    out[3] = a[3];
    return out;
  }
  function identity7(out) {
    out[0] = 1;
    out[1] = 0;
    out[2] = 0;
    out[3] = 1;
    return out;
  }
  function fromValues10(m00, m01, m10, m11) {
    var out = new ARRAY_TYPE2(4);
    out[0] = m00;
    out[1] = m01;
    out[2] = m10;
    out[3] = m11;
    return out;
  }
  function set10(out, m00, m01, m10, m11) {
    out[0] = m00;
    out[1] = m01;
    out[2] = m10;
    out[3] = m11;
    return out;
  }
  function transpose4(out, a) {
    if (out === a) {
      var a1 = a[1];
      out[1] = a[2];
      out[2] = a1;
    } else {
      out[0] = a[0];
      out[1] = a[2];
      out[2] = a[1];
      out[3] = a[3];
    }
    return out;
  }
  function invert7(out, a) {
    var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
    var det = a0 * a3 - a2 * a1;
    if (!det) {
      return null;
    }
    det = 1 / det;
    out[0] = a3 * det;
    out[1] = -a1 * det;
    out[2] = -a2 * det;
    out[3] = a0 * det;
    return out;
  }
  function adjoint4(out, a) {
    var a0 = a[0];
    out[0] = a[3];
    out[1] = -a[1];
    out[2] = -a[2];
    out[3] = a0;
    return out;
  }
  function determinant5(a) {
    return a[0] * a[3] - a[2] * a[1];
  }
  function multiply10(out, a, b) {
    var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
    var b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3];
    out[0] = a0 * b0 + a2 * b1;
    out[1] = a1 * b0 + a3 * b1;
    out[2] = a0 * b2 + a2 * b3;
    out[3] = a1 * b2 + a3 * b3;
    return out;
  }
  function rotate6(out, a, rad) {
    var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
    var s = Math.sin(rad);
    var c2 = Math.cos(rad);
    out[0] = a0 * c2 + a2 * s;
    out[1] = a1 * c2 + a3 * s;
    out[2] = a0 * -s + a2 * c2;
    out[3] = a1 * -s + a3 * c2;
    return out;
  }
  function scale10(out, a, v) {
    var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
    var v0 = v[0], v1 = v[1];
    out[0] = a0 * v0;
    out[1] = a1 * v0;
    out[2] = a2 * v1;
    out[3] = a3 * v1;
    return out;
  }
  function fromRotation6(out, rad) {
    var s = Math.sin(rad);
    var c2 = Math.cos(rad);
    out[0] = c2;
    out[1] = s;
    out[2] = -s;
    out[3] = c2;
    return out;
  }
  function fromScaling5(out, v) {
    out[0] = v[0];
    out[1] = 0;
    out[2] = 0;
    out[3] = v[1];
    return out;
  }
  function str10(a) {
    return "mat2(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ")";
  }
  function frob5(a) {
    return Math.hypot(a[0], a[1], a[2], a[3]);
  }
  function LDU2(L, D, U, a) {
    L[2] = a[2] / a[0];
    U[0] = a[0];
    U[1] = a[1];
    U[3] = a[3] - L[2] * U[1];
    return [L, D, U];
  }
  function add10(out, a, b) {
    out[0] = a[0] + b[0];
    out[1] = a[1] + b[1];
    out[2] = a[2] + b[2];
    out[3] = a[3] + b[3];
    return out;
  }
  function subtract8(out, a, b) {
    out[0] = a[0] - b[0];
    out[1] = a[1] - b[1];
    out[2] = a[2] - b[2];
    out[3] = a[3] - b[3];
    return out;
  }
  function exactEquals10(a, b) {
    return a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3];
  }
  function equals11(a, b) {
    var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
    var b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3];
    return Math.abs(a0 - b0) <= EPSILON2 * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= EPSILON2 * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b2) <= EPSILON2 * Math.max(1, Math.abs(a2), Math.abs(b2)) && Math.abs(a3 - b3) <= EPSILON2 * Math.max(1, Math.abs(a3), Math.abs(b3));
  }
  function multiplyScalar5(out, a, b) {
    out[0] = a[0] * b;
    out[1] = a[1] * b;
    out[2] = a[2] * b;
    out[3] = a[3] * b;
    return out;
  }
  function multiplyScalarAndAdd5(out, a, b, scale13) {
    out[0] = a[0] + b[0] * scale13;
    out[1] = a[1] + b[1] * scale13;
    out[2] = a[2] + b[2] * scale13;
    out[3] = a[3] + b[3] * scale13;
    return out;
  }
  var mul10 = multiply10;
  var sub8 = subtract8;

  // ../node_modules/gl-matrix/esm/vec3.js
  var vec3_exports2 = {};
  __export(vec3_exports2, {
    add: () => add11,
    angle: () => angle3,
    bezier: () => bezier2,
    ceil: () => ceil4,
    clone: () => clone11,
    copy: () => copy11,
    create: () => create11,
    cross: () => cross4,
    dist: () => dist4,
    distance: () => distance4,
    div: () => div4,
    divide: () => divide4,
    dot: () => dot6,
    equals: () => equals12,
    exactEquals: () => exactEquals11,
    floor: () => floor4,
    forEach: () => forEach4,
    fromValues: () => fromValues11,
    hermite: () => hermite2,
    inverse: () => inverse4,
    len: () => len6,
    length: () => length6,
    lerp: () => lerp6,
    max: () => max4,
    min: () => min4,
    mul: () => mul11,
    multiply: () => multiply11,
    negate: () => negate4,
    normalize: () => normalize6,
    random: () => random5,
    rotateX: () => rotateX5,
    rotateY: () => rotateY5,
    rotateZ: () => rotateZ5,
    round: () => round4,
    scale: () => scale11,
    scaleAndAdd: () => scaleAndAdd4,
    set: () => set11,
    sqrDist: () => sqrDist4,
    sqrLen: () => sqrLen6,
    squaredDistance: () => squaredDistance4,
    squaredLength: () => squaredLength6,
    str: () => str11,
    sub: () => sub9,
    subtract: () => subtract9,
    transformMat3: () => transformMat33,
    transformMat4: () => transformMat44,
    transformQuat: () => transformQuat3,
    zero: () => zero4
  });
  function create11() {
    var out = new ARRAY_TYPE2(3);
    if (ARRAY_TYPE2 != Float32Array) {
      out[0] = 0;
      out[1] = 0;
      out[2] = 0;
    }
    return out;
  }
  function clone11(a) {
    var out = new ARRAY_TYPE2(3);
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    return out;
  }
  function length6(a) {
    var x = a[0];
    var y = a[1];
    var z = a[2];
    return Math.hypot(x, y, z);
  }
  function fromValues11(x, y, z) {
    var out = new ARRAY_TYPE2(3);
    out[0] = x;
    out[1] = y;
    out[2] = z;
    return out;
  }
  function copy11(out, a) {
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    return out;
  }
  function set11(out, x, y, z) {
    out[0] = x;
    out[1] = y;
    out[2] = z;
    return out;
  }
  function add11(out, a, b) {
    out[0] = a[0] + b[0];
    out[1] = a[1] + b[1];
    out[2] = a[2] + b[2];
    return out;
  }
  function subtract9(out, a, b) {
    out[0] = a[0] - b[0];
    out[1] = a[1] - b[1];
    out[2] = a[2] - b[2];
    return out;
  }
  function multiply11(out, a, b) {
    out[0] = a[0] * b[0];
    out[1] = a[1] * b[1];
    out[2] = a[2] * b[2];
    return out;
  }
  function divide4(out, a, b) {
    out[0] = a[0] / b[0];
    out[1] = a[1] / b[1];
    out[2] = a[2] / b[2];
    return out;
  }
  function ceil4(out, a) {
    out[0] = Math.ceil(a[0]);
    out[1] = Math.ceil(a[1]);
    out[2] = Math.ceil(a[2]);
    return out;
  }
  function floor4(out, a) {
    out[0] = Math.floor(a[0]);
    out[1] = Math.floor(a[1]);
    out[2] = Math.floor(a[2]);
    return out;
  }
  function min4(out, a, b) {
    out[0] = Math.min(a[0], b[0]);
    out[1] = Math.min(a[1], b[1]);
    out[2] = Math.min(a[2], b[2]);
    return out;
  }
  function max4(out, a, b) {
    out[0] = Math.max(a[0], b[0]);
    out[1] = Math.max(a[1], b[1]);
    out[2] = Math.max(a[2], b[2]);
    return out;
  }
  function round4(out, a) {
    out[0] = Math.round(a[0]);
    out[1] = Math.round(a[1]);
    out[2] = Math.round(a[2]);
    return out;
  }
  function scale11(out, a, b) {
    out[0] = a[0] * b;
    out[1] = a[1] * b;
    out[2] = a[2] * b;
    return out;
  }
  function scaleAndAdd4(out, a, b, scale13) {
    out[0] = a[0] + b[0] * scale13;
    out[1] = a[1] + b[1] * scale13;
    out[2] = a[2] + b[2] * scale13;
    return out;
  }
  function distance4(a, b) {
    var x = b[0] - a[0];
    var y = b[1] - a[1];
    var z = b[2] - a[2];
    return Math.hypot(x, y, z);
  }
  function squaredDistance4(a, b) {
    var x = b[0] - a[0];
    var y = b[1] - a[1];
    var z = b[2] - a[2];
    return x * x + y * y + z * z;
  }
  function squaredLength6(a) {
    var x = a[0];
    var y = a[1];
    var z = a[2];
    return x * x + y * y + z * z;
  }
  function negate4(out, a) {
    out[0] = -a[0];
    out[1] = -a[1];
    out[2] = -a[2];
    return out;
  }
  function inverse4(out, a) {
    out[0] = 1 / a[0];
    out[1] = 1 / a[1];
    out[2] = 1 / a[2];
    return out;
  }
  function normalize6(out, a) {
    var x = a[0];
    var y = a[1];
    var z = a[2];
    var len8 = x * x + y * y + z * z;
    if (len8 > 0) {
      len8 = 1 / Math.sqrt(len8);
    }
    out[0] = a[0] * len8;
    out[1] = a[1] * len8;
    out[2] = a[2] * len8;
    return out;
  }
  function dot6(a, b) {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  }
  function cross4(out, a, b) {
    var ax = a[0], ay = a[1], az = a[2];
    var bx = b[0], by = b[1], bz = b[2];
    out[0] = ay * bz - az * by;
    out[1] = az * bx - ax * bz;
    out[2] = ax * by - ay * bx;
    return out;
  }
  function lerp6(out, a, b, t) {
    var ax = a[0];
    var ay = a[1];
    var az = a[2];
    out[0] = ax + t * (b[0] - ax);
    out[1] = ay + t * (b[1] - ay);
    out[2] = az + t * (b[2] - az);
    return out;
  }
  function hermite2(out, a, b, c2, d, t) {
    var factorTimes2 = t * t;
    var factor1 = factorTimes2 * (2 * t - 3) + 1;
    var factor2 = factorTimes2 * (t - 2) + t;
    var factor3 = factorTimes2 * (t - 1);
    var factor4 = factorTimes2 * (3 - 2 * t);
    out[0] = a[0] * factor1 + b[0] * factor2 + c2[0] * factor3 + d[0] * factor4;
    out[1] = a[1] * factor1 + b[1] * factor2 + c2[1] * factor3 + d[1] * factor4;
    out[2] = a[2] * factor1 + b[2] * factor2 + c2[2] * factor3 + d[2] * factor4;
    return out;
  }
  function bezier2(out, a, b, c2, d, t) {
    var inverseFactor = 1 - t;
    var inverseFactorTimesTwo = inverseFactor * inverseFactor;
    var factorTimes2 = t * t;
    var factor1 = inverseFactorTimesTwo * inverseFactor;
    var factor2 = 3 * t * inverseFactorTimesTwo;
    var factor3 = 3 * factorTimes2 * inverseFactor;
    var factor4 = factorTimes2 * t;
    out[0] = a[0] * factor1 + b[0] * factor2 + c2[0] * factor3 + d[0] * factor4;
    out[1] = a[1] * factor1 + b[1] * factor2 + c2[1] * factor3 + d[1] * factor4;
    out[2] = a[2] * factor1 + b[2] * factor2 + c2[2] * factor3 + d[2] * factor4;
    return out;
  }
  function random5(out, scale13) {
    scale13 = scale13 || 1;
    var r = RANDOM2() * 2 * Math.PI;
    var z = RANDOM2() * 2 - 1;
    var zScale = Math.sqrt(1 - z * z) * scale13;
    out[0] = Math.cos(r) * zScale;
    out[1] = Math.sin(r) * zScale;
    out[2] = z * scale13;
    return out;
  }
  function transformMat44(out, a, m) {
    var x = a[0], y = a[1], z = a[2];
    var w = m[3] * x + m[7] * y + m[11] * z + m[15];
    w = w || 1;
    out[0] = (m[0] * x + m[4] * y + m[8] * z + m[12]) / w;
    out[1] = (m[1] * x + m[5] * y + m[9] * z + m[13]) / w;
    out[2] = (m[2] * x + m[6] * y + m[10] * z + m[14]) / w;
    return out;
  }
  function transformMat33(out, a, m) {
    var x = a[0], y = a[1], z = a[2];
    out[0] = x * m[0] + y * m[3] + z * m[6];
    out[1] = x * m[1] + y * m[4] + z * m[7];
    out[2] = x * m[2] + y * m[5] + z * m[8];
    return out;
  }
  function transformQuat3(out, a, q) {
    var qx = q[0], qy = q[1], qz = q[2], qw = q[3];
    var x = a[0], y = a[1], z = a[2];
    var uvx = qy * z - qz * y, uvy = qz * x - qx * z, uvz = qx * y - qy * x;
    var uuvx = qy * uvz - qz * uvy, uuvy = qz * uvx - qx * uvz, uuvz = qx * uvy - qy * uvx;
    var w2 = qw * 2;
    uvx *= w2;
    uvy *= w2;
    uvz *= w2;
    uuvx *= 2;
    uuvy *= 2;
    uuvz *= 2;
    out[0] = x + uvx + uuvx;
    out[1] = y + uvy + uuvy;
    out[2] = z + uvz + uuvz;
    return out;
  }
  function rotateX5(out, a, b, rad) {
    var p = [], r = [];
    p[0] = a[0] - b[0];
    p[1] = a[1] - b[1];
    p[2] = a[2] - b[2];
    r[0] = p[0];
    r[1] = p[1] * Math.cos(rad) - p[2] * Math.sin(rad);
    r[2] = p[1] * Math.sin(rad) + p[2] * Math.cos(rad);
    out[0] = r[0] + b[0];
    out[1] = r[1] + b[1];
    out[2] = r[2] + b[2];
    return out;
  }
  function rotateY5(out, a, b, rad) {
    var p = [], r = [];
    p[0] = a[0] - b[0];
    p[1] = a[1] - b[1];
    p[2] = a[2] - b[2];
    r[0] = p[2] * Math.sin(rad) + p[0] * Math.cos(rad);
    r[1] = p[1];
    r[2] = p[2] * Math.cos(rad) - p[0] * Math.sin(rad);
    out[0] = r[0] + b[0];
    out[1] = r[1] + b[1];
    out[2] = r[2] + b[2];
    return out;
  }
  function rotateZ5(out, a, b, rad) {
    var p = [], r = [];
    p[0] = a[0] - b[0];
    p[1] = a[1] - b[1];
    p[2] = a[2] - b[2];
    r[0] = p[0] * Math.cos(rad) - p[1] * Math.sin(rad);
    r[1] = p[0] * Math.sin(rad) + p[1] * Math.cos(rad);
    r[2] = p[2];
    out[0] = r[0] + b[0];
    out[1] = r[1] + b[1];
    out[2] = r[2] + b[2];
    return out;
  }
  function angle3(a, b) {
    var ax = a[0], ay = a[1], az = a[2], bx = b[0], by = b[1], bz = b[2], mag1 = Math.sqrt(ax * ax + ay * ay + az * az), mag2 = Math.sqrt(bx * bx + by * by + bz * bz), mag = mag1 * mag2, cosine = mag && dot6(a, b) / mag;
    return Math.acos(Math.min(Math.max(cosine, -1), 1));
  }
  function zero4(out) {
    out[0] = 0;
    out[1] = 0;
    out[2] = 0;
    return out;
  }
  function str11(a) {
    return "vec3(" + a[0] + ", " + a[1] + ", " + a[2] + ")";
  }
  function exactEquals11(a, b) {
    return a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
  }
  function equals12(a, b) {
    var a0 = a[0], a1 = a[1], a2 = a[2];
    var b0 = b[0], b1 = b[1], b2 = b[2];
    return Math.abs(a0 - b0) <= EPSILON2 * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= EPSILON2 * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b2) <= EPSILON2 * Math.max(1, Math.abs(a2), Math.abs(b2));
  }
  var sub9 = subtract9;
  var mul11 = multiply11;
  var div4 = divide4;
  var dist4 = distance4;
  var sqrDist4 = squaredDistance4;
  var len6 = length6;
  var sqrLen6 = squaredLength6;
  var forEach4 = (function() {
    var vec = create11();
    return function(a, stride, offset, count, fn, arg) {
      var i, l;
      if (!stride) {
        stride = 3;
      }
      if (!offset) {
        offset = 0;
      }
      if (count) {
        l = Math.min(count * stride + offset, a.length);
      } else {
        l = a.length;
      }
      for (i = offset; i < l; i += stride) {
        vec[0] = a[i];
        vec[1] = a[i + 1];
        vec[2] = a[i + 2];
        fn(vec, vec, arg);
        a[i] = vec[0];
        a[i + 1] = vec[1];
        a[i + 2] = vec[2];
      }
      return a;
    };
  })();

  // ../node_modules/gl-matrix/esm/vec2.js
  var vec2_exports2 = {};
  __export(vec2_exports2, {
    add: () => add12,
    angle: () => angle4,
    ceil: () => ceil5,
    clone: () => clone12,
    copy: () => copy12,
    create: () => create12,
    cross: () => cross5,
    dist: () => dist5,
    distance: () => distance5,
    div: () => div5,
    divide: () => divide5,
    dot: () => dot7,
    equals: () => equals13,
    exactEquals: () => exactEquals12,
    floor: () => floor5,
    forEach: () => forEach5,
    fromValues: () => fromValues12,
    inverse: () => inverse5,
    len: () => len7,
    length: () => length7,
    lerp: () => lerp7,
    max: () => max5,
    min: () => min5,
    mul: () => mul12,
    multiply: () => multiply12,
    negate: () => negate5,
    normalize: () => normalize7,
    random: () => random6,
    rotate: () => rotate7,
    round: () => round5,
    scale: () => scale12,
    scaleAndAdd: () => scaleAndAdd5,
    set: () => set12,
    sqrDist: () => sqrDist5,
    sqrLen: () => sqrLen7,
    squaredDistance: () => squaredDistance5,
    squaredLength: () => squaredLength7,
    str: () => str12,
    sub: () => sub10,
    subtract: () => subtract10,
    transformMat2: () => transformMat22,
    transformMat2d: () => transformMat2d2,
    transformMat3: () => transformMat34,
    transformMat4: () => transformMat45,
    zero: () => zero5
  });
  function create12() {
    var out = new ARRAY_TYPE2(2);
    if (ARRAY_TYPE2 != Float32Array) {
      out[0] = 0;
      out[1] = 0;
    }
    return out;
  }
  function clone12(a) {
    var out = new ARRAY_TYPE2(2);
    out[0] = a[0];
    out[1] = a[1];
    return out;
  }
  function fromValues12(x, y) {
    var out = new ARRAY_TYPE2(2);
    out[0] = x;
    out[1] = y;
    return out;
  }
  function copy12(out, a) {
    out[0] = a[0];
    out[1] = a[1];
    return out;
  }
  function set12(out, x, y) {
    out[0] = x;
    out[1] = y;
    return out;
  }
  function add12(out, a, b) {
    out[0] = a[0] + b[0];
    out[1] = a[1] + b[1];
    return out;
  }
  function subtract10(out, a, b) {
    out[0] = a[0] - b[0];
    out[1] = a[1] - b[1];
    return out;
  }
  function multiply12(out, a, b) {
    out[0] = a[0] * b[0];
    out[1] = a[1] * b[1];
    return out;
  }
  function divide5(out, a, b) {
    out[0] = a[0] / b[0];
    out[1] = a[1] / b[1];
    return out;
  }
  function ceil5(out, a) {
    out[0] = Math.ceil(a[0]);
    out[1] = Math.ceil(a[1]);
    return out;
  }
  function floor5(out, a) {
    out[0] = Math.floor(a[0]);
    out[1] = Math.floor(a[1]);
    return out;
  }
  function min5(out, a, b) {
    out[0] = Math.min(a[0], b[0]);
    out[1] = Math.min(a[1], b[1]);
    return out;
  }
  function max5(out, a, b) {
    out[0] = Math.max(a[0], b[0]);
    out[1] = Math.max(a[1], b[1]);
    return out;
  }
  function round5(out, a) {
    out[0] = Math.round(a[0]);
    out[1] = Math.round(a[1]);
    return out;
  }
  function scale12(out, a, b) {
    out[0] = a[0] * b;
    out[1] = a[1] * b;
    return out;
  }
  function scaleAndAdd5(out, a, b, scale13) {
    out[0] = a[0] + b[0] * scale13;
    out[1] = a[1] + b[1] * scale13;
    return out;
  }
  function distance5(a, b) {
    var x = b[0] - a[0], y = b[1] - a[1];
    return Math.hypot(x, y);
  }
  function squaredDistance5(a, b) {
    var x = b[0] - a[0], y = b[1] - a[1];
    return x * x + y * y;
  }
  function length7(a) {
    var x = a[0], y = a[1];
    return Math.hypot(x, y);
  }
  function squaredLength7(a) {
    var x = a[0], y = a[1];
    return x * x + y * y;
  }
  function negate5(out, a) {
    out[0] = -a[0];
    out[1] = -a[1];
    return out;
  }
  function inverse5(out, a) {
    out[0] = 1 / a[0];
    out[1] = 1 / a[1];
    return out;
  }
  function normalize7(out, a) {
    var x = a[0], y = a[1];
    var len8 = x * x + y * y;
    if (len8 > 0) {
      len8 = 1 / Math.sqrt(len8);
    }
    out[0] = a[0] * len8;
    out[1] = a[1] * len8;
    return out;
  }
  function dot7(a, b) {
    return a[0] * b[0] + a[1] * b[1];
  }
  function cross5(out, a, b) {
    var z = a[0] * b[1] - a[1] * b[0];
    out[0] = out[1] = 0;
    out[2] = z;
    return out;
  }
  function lerp7(out, a, b, t) {
    var ax = a[0], ay = a[1];
    out[0] = ax + t * (b[0] - ax);
    out[1] = ay + t * (b[1] - ay);
    return out;
  }
  function random6(out, scale13) {
    scale13 = scale13 || 1;
    var r = RANDOM2() * 2 * Math.PI;
    out[0] = Math.cos(r) * scale13;
    out[1] = Math.sin(r) * scale13;
    return out;
  }
  function transformMat22(out, a, m) {
    var x = a[0], y = a[1];
    out[0] = m[0] * x + m[2] * y;
    out[1] = m[1] * x + m[3] * y;
    return out;
  }
  function transformMat2d2(out, a, m) {
    var x = a[0], y = a[1];
    out[0] = m[0] * x + m[2] * y + m[4];
    out[1] = m[1] * x + m[3] * y + m[5];
    return out;
  }
  function transformMat34(out, a, m) {
    var x = a[0], y = a[1];
    out[0] = m[0] * x + m[3] * y + m[6];
    out[1] = m[1] * x + m[4] * y + m[7];
    return out;
  }
  function transformMat45(out, a, m) {
    var x = a[0];
    var y = a[1];
    out[0] = m[0] * x + m[4] * y + m[12];
    out[1] = m[1] * x + m[5] * y + m[13];
    return out;
  }
  function rotate7(out, a, b, rad) {
    var p0 = a[0] - b[0], p1 = a[1] - b[1], sinC = Math.sin(rad), cosC = Math.cos(rad);
    out[0] = p0 * cosC - p1 * sinC + b[0];
    out[1] = p0 * sinC + p1 * cosC + b[1];
    return out;
  }
  function angle4(a, b) {
    var x1 = a[0], y1 = a[1], x2 = b[0], y2 = b[1], mag = Math.sqrt(x1 * x1 + y1 * y1) * Math.sqrt(x2 * x2 + y2 * y2), cosine = mag && (x1 * x2 + y1 * y2) / mag;
    return Math.acos(Math.min(Math.max(cosine, -1), 1));
  }
  function zero5(out) {
    out[0] = 0;
    out[1] = 0;
    return out;
  }
  function str12(a) {
    return "vec2(" + a[0] + ", " + a[1] + ")";
  }
  function exactEquals12(a, b) {
    return a[0] === b[0] && a[1] === b[1];
  }
  function equals13(a, b) {
    var a0 = a[0], a1 = a[1];
    var b0 = b[0], b1 = b[1];
    return Math.abs(a0 - b0) <= EPSILON2 * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= EPSILON2 * Math.max(1, Math.abs(a1), Math.abs(b1));
  }
  var len7 = length7;
  var sub10 = subtract10;
  var mul12 = multiply12;
  var div5 = divide5;
  var dist5 = distance5;
  var sqrDist5 = squaredDistance5;
  var sqrLen7 = squaredLength7;
  var forEach5 = (function() {
    var vec = create12();
    return function(a, stride, offset, count, fn, arg) {
      var i, l;
      if (!stride) {
        stride = 2;
      }
      if (!offset) {
        offset = 0;
      }
      if (count) {
        l = Math.min(count * stride + offset, a.length);
      } else {
        l = a.length;
      }
      for (i = offset; i < l; i += stride) {
        vec[0] = a[i];
        vec[1] = a[i + 1];
        fn(vec, vec, arg);
        a[i] = vec[0];
        a[i + 1] = vec[1];
      }
      return a;
    };
  })();

  // node_modules/ts-md5/dist/index.es.js
  var c = new Int32Array(4);
  var h = class _h {
    static hashStr(i, a = false) {
      return this.onePassHasher.start().appendStr(i).end(a);
    }
    static hashAsciiStr(i, a = false) {
      return this.onePassHasher.start().appendAsciiStr(i).end(a);
    }
    // Private Static Variables
    static stateIdentity = new Int32Array([
      1732584193,
      -271733879,
      -1732584194,
      271733878
    ]);
    static buffer32Identity = new Int32Array([
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ]);
    static hexChars = "0123456789abcdef";
    static hexOut = [];
    // Permanent instance is to use for one-call hashing
    static onePassHasher = new _h();
    static _hex(i) {
      const a = _h.hexChars, t = _h.hexOut;
      let e, s, r, n;
      for (n = 0; n < 4; n += 1)
        for (s = n * 8, e = i[n], r = 0; r < 8; r += 2)
          t[s + 1 + r] = a.charAt(e & 15), e >>>= 4, t[s + 0 + r] = a.charAt(e & 15), e >>>= 4;
      return t.join("");
    }
    static _md5cycle(i, a) {
      let t = i[0], e = i[1], s = i[2], r = i[3];
      t += (e & s | ~e & r) + a[0] - 680876936 | 0, t = (t << 7 | t >>> 25) + e | 0, r += (t & e | ~t & s) + a[1] - 389564586 | 0, r = (r << 12 | r >>> 20) + t | 0, s += (r & t | ~r & e) + a[2] + 606105819 | 0, s = (s << 17 | s >>> 15) + r | 0, e += (s & r | ~s & t) + a[3] - 1044525330 | 0, e = (e << 22 | e >>> 10) + s | 0, t += (e & s | ~e & r) + a[4] - 176418897 | 0, t = (t << 7 | t >>> 25) + e | 0, r += (t & e | ~t & s) + a[5] + 1200080426 | 0, r = (r << 12 | r >>> 20) + t | 0, s += (r & t | ~r & e) + a[6] - 1473231341 | 0, s = (s << 17 | s >>> 15) + r | 0, e += (s & r | ~s & t) + a[7] - 45705983 | 0, e = (e << 22 | e >>> 10) + s | 0, t += (e & s | ~e & r) + a[8] + 1770035416 | 0, t = (t << 7 | t >>> 25) + e | 0, r += (t & e | ~t & s) + a[9] - 1958414417 | 0, r = (r << 12 | r >>> 20) + t | 0, s += (r & t | ~r & e) + a[10] - 42063 | 0, s = (s << 17 | s >>> 15) + r | 0, e += (s & r | ~s & t) + a[11] - 1990404162 | 0, e = (e << 22 | e >>> 10) + s | 0, t += (e & s | ~e & r) + a[12] + 1804603682 | 0, t = (t << 7 | t >>> 25) + e | 0, r += (t & e | ~t & s) + a[13] - 40341101 | 0, r = (r << 12 | r >>> 20) + t | 0, s += (r & t | ~r & e) + a[14] - 1502002290 | 0, s = (s << 17 | s >>> 15) + r | 0, e += (s & r | ~s & t) + a[15] + 1236535329 | 0, e = (e << 22 | e >>> 10) + s | 0, t += (e & r | s & ~r) + a[1] - 165796510 | 0, t = (t << 5 | t >>> 27) + e | 0, r += (t & s | e & ~s) + a[6] - 1069501632 | 0, r = (r << 9 | r >>> 23) + t | 0, s += (r & e | t & ~e) + a[11] + 643717713 | 0, s = (s << 14 | s >>> 18) + r | 0, e += (s & t | r & ~t) + a[0] - 373897302 | 0, e = (e << 20 | e >>> 12) + s | 0, t += (e & r | s & ~r) + a[5] - 701558691 | 0, t = (t << 5 | t >>> 27) + e | 0, r += (t & s | e & ~s) + a[10] + 38016083 | 0, r = (r << 9 | r >>> 23) + t | 0, s += (r & e | t & ~e) + a[15] - 660478335 | 0, s = (s << 14 | s >>> 18) + r | 0, e += (s & t | r & ~t) + a[4] - 405537848 | 0, e = (e << 20 | e >>> 12) + s | 0, t += (e & r | s & ~r) + a[9] + 568446438 | 0, t = (t << 5 | t >>> 27) + e | 0, r += (t & s | e & ~s) + a[14] - 1019803690 | 0, r = (r << 9 | r >>> 23) + t | 0, s += (r & e | t & ~e) + a[3] - 187363961 | 0, s = (s << 14 | s >>> 18) + r | 0, e += (s & t | r & ~t) + a[8] + 1163531501 | 0, e = (e << 20 | e >>> 12) + s | 0, t += (e & r | s & ~r) + a[13] - 1444681467 | 0, t = (t << 5 | t >>> 27) + e | 0, r += (t & s | e & ~s) + a[2] - 51403784 | 0, r = (r << 9 | r >>> 23) + t | 0, s += (r & e | t & ~e) + a[7] + 1735328473 | 0, s = (s << 14 | s >>> 18) + r | 0, e += (s & t | r & ~t) + a[12] - 1926607734 | 0, e = (e << 20 | e >>> 12) + s | 0, t += (e ^ s ^ r) + a[5] - 378558 | 0, t = (t << 4 | t >>> 28) + e | 0, r += (t ^ e ^ s) + a[8] - 2022574463 | 0, r = (r << 11 | r >>> 21) + t | 0, s += (r ^ t ^ e) + a[11] + 1839030562 | 0, s = (s << 16 | s >>> 16) + r | 0, e += (s ^ r ^ t) + a[14] - 35309556 | 0, e = (e << 23 | e >>> 9) + s | 0, t += (e ^ s ^ r) + a[1] - 1530992060 | 0, t = (t << 4 | t >>> 28) + e | 0, r += (t ^ e ^ s) + a[4] + 1272893353 | 0, r = (r << 11 | r >>> 21) + t | 0, s += (r ^ t ^ e) + a[7] - 155497632 | 0, s = (s << 16 | s >>> 16) + r | 0, e += (s ^ r ^ t) + a[10] - 1094730640 | 0, e = (e << 23 | e >>> 9) + s | 0, t += (e ^ s ^ r) + a[13] + 681279174 | 0, t = (t << 4 | t >>> 28) + e | 0, r += (t ^ e ^ s) + a[0] - 358537222 | 0, r = (r << 11 | r >>> 21) + t | 0, s += (r ^ t ^ e) + a[3] - 722521979 | 0, s = (s << 16 | s >>> 16) + r | 0, e += (s ^ r ^ t) + a[6] + 76029189 | 0, e = (e << 23 | e >>> 9) + s | 0, t += (e ^ s ^ r) + a[9] - 640364487 | 0, t = (t << 4 | t >>> 28) + e | 0, r += (t ^ e ^ s) + a[12] - 421815835 | 0, r = (r << 11 | r >>> 21) + t | 0, s += (r ^ t ^ e) + a[15] + 530742520 | 0, s = (s << 16 | s >>> 16) + r | 0, e += (s ^ r ^ t) + a[2] - 995338651 | 0, e = (e << 23 | e >>> 9) + s | 0, t += (s ^ (e | ~r)) + a[0] - 198630844 | 0, t = (t << 6 | t >>> 26) + e | 0, r += (e ^ (t | ~s)) + a[7] + 1126891415 | 0, r = (r << 10 | r >>> 22) + t | 0, s += (t ^ (r | ~e)) + a[14] - 1416354905 | 0, s = (s << 15 | s >>> 17) + r | 0, e += (r ^ (s | ~t)) + a[5] - 57434055 | 0, e = (e << 21 | e >>> 11) + s | 0, t += (s ^ (e | ~r)) + a[12] + 1700485571 | 0, t = (t << 6 | t >>> 26) + e | 0, r += (e ^ (t | ~s)) + a[3] - 1894986606 | 0, r = (r << 10 | r >>> 22) + t | 0, s += (t ^ (r | ~e)) + a[10] - 1051523 | 0, s = (s << 15 | s >>> 17) + r | 0, e += (r ^ (s | ~t)) + a[1] - 2054922799 | 0, e = (e << 21 | e >>> 11) + s | 0, t += (s ^ (e | ~r)) + a[8] + 1873313359 | 0, t = (t << 6 | t >>> 26) + e | 0, r += (e ^ (t | ~s)) + a[15] - 30611744 | 0, r = (r << 10 | r >>> 22) + t | 0, s += (t ^ (r | ~e)) + a[6] - 1560198380 | 0, s = (s << 15 | s >>> 17) + r | 0, e += (r ^ (s | ~t)) + a[13] + 1309151649 | 0, e = (e << 21 | e >>> 11) + s | 0, t += (s ^ (e | ~r)) + a[4] - 145523070 | 0, t = (t << 6 | t >>> 26) + e | 0, r += (e ^ (t | ~s)) + a[11] - 1120210379 | 0, r = (r << 10 | r >>> 22) + t | 0, s += (t ^ (r | ~e)) + a[2] + 718787259 | 0, s = (s << 15 | s >>> 17) + r | 0, e += (r ^ (s | ~t)) + a[9] - 343485551 | 0, e = (e << 21 | e >>> 11) + s | 0, i[0] = t + i[0] | 0, i[1] = e + i[1] | 0, i[2] = s + i[2] | 0, i[3] = r + i[3] | 0;
    }
    _dataLength = 0;
    _bufferLength = 0;
    _state = new Int32Array(4);
    _buffer = new ArrayBuffer(68);
    _buffer8;
    _buffer32;
    constructor() {
      this._buffer8 = new Uint8Array(this._buffer, 0, 68), this._buffer32 = new Uint32Array(this._buffer, 0, 17), this.start();
    }
    /**
     * Initialise buffer to be hashed
     */
    start() {
      return this._dataLength = 0, this._bufferLength = 0, this._state.set(_h.stateIdentity), this;
    }
    // Char to code point to to array conversion:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/charCodeAt
    // #Example.3A_Fixing_charCodeAt_to_handle_non-Basic-Multilingual-Plane_characters_if_their_presence_earlier_in_the_string_is_unknown
    /**
     * Append a UTF-8 string to the hash buffer
     * @param str String to append
     */
    appendStr(i) {
      const a = this._buffer8, t = this._buffer32;
      let e = this._bufferLength, s, r;
      for (r = 0; r < i.length; r += 1) {
        if (s = i.charCodeAt(r), s < 128)
          a[e++] = s;
        else if (s < 2048)
          a[e++] = (s >>> 6) + 192, a[e++] = s & 63 | 128;
        else if (s < 55296 || s > 56319)
          a[e++] = (s >>> 12) + 224, a[e++] = s >>> 6 & 63 | 128, a[e++] = s & 63 | 128;
        else {
          if (s = (s - 55296) * 1024 + (i.charCodeAt(++r) - 56320) + 65536, s > 1114111)
            throw new Error(
              "Unicode standard supports code points up to U+10FFFF"
            );
          a[e++] = (s >>> 18) + 240, a[e++] = s >>> 12 & 63 | 128, a[e++] = s >>> 6 & 63 | 128, a[e++] = s & 63 | 128;
        }
        e >= 64 && (this._dataLength += 64, _h._md5cycle(this._state, t), e -= 64, t[0] = t[16]);
      }
      return this._bufferLength = e, this;
    }
    /**
     * Append an ASCII string to the hash buffer
     * @param str String to append
     */
    appendAsciiStr(i) {
      const a = this._buffer8, t = this._buffer32;
      let e = this._bufferLength, s, r = 0;
      for (; ; ) {
        for (s = Math.min(i.length - r, 64 - e); s--; )
          a[e++] = i.charCodeAt(r++);
        if (e < 64)
          break;
        this._dataLength += 64, _h._md5cycle(this._state, t), e = 0;
      }
      return this._bufferLength = e, this;
    }
    /**
     * Append a byte array to the hash buffer
     * @param input array to append
     */
    appendByteArray(i) {
      const a = this._buffer8, t = this._buffer32;
      let e = this._bufferLength, s, r = 0;
      for (; ; ) {
        for (s = Math.min(i.length - r, 64 - e); s--; )
          a[e++] = i[r++];
        if (e < 64)
          break;
        this._dataLength += 64, _h._md5cycle(this._state, t), e = 0;
      }
      return this._bufferLength = e, this;
    }
    /**
     * Get the state of the hash buffer
     */
    getState() {
      const i = this._state;
      return {
        buffer: String.fromCharCode.apply(null, Array.from(this._buffer8)),
        buflen: this._bufferLength,
        length: this._dataLength,
        state: [i[0], i[1], i[2], i[3]]
      };
    }
    /**
     * Override the current state of the hash buffer
     * @param state New hash buffer state
     */
    setState(i) {
      const a = i.buffer, t = i.state, e = this._state;
      let s;
      for (this._dataLength = i.length, this._bufferLength = i.buflen, e[0] = t[0], e[1] = t[1], e[2] = t[2], e[3] = t[3], s = 0; s < a.length; s += 1)
        this._buffer8[s] = a.charCodeAt(s);
    }
    /**
     * Hash the current state of the hash buffer and return the result
     * @param raw Whether to return the value as an `Int32Array`
     */
    end(i = false) {
      const a = this._bufferLength, t = this._buffer8, e = this._buffer32, s = (a >> 2) + 1;
      this._dataLength += a;
      const r = this._dataLength * 8;
      if (t[a] = 128, t[a + 1] = t[a + 2] = t[a + 3] = 0, e.set(_h.buffer32Identity.subarray(s), s), a > 55 && (_h._md5cycle(this._state, e), e.set(_h.buffer32Identity)), r <= 4294967295)
        e[14] = r;
      else {
        const n = r.toString(16).match(/(.*?)(.{0,8})$/);
        if (n === null) return i ? c : "";
        const o = parseInt(n[2], 16), _ = parseInt(n[1], 16) || 0;
        e[14] = o, e[15] = _;
      }
      return _h._md5cycle(this._state, e), i ? this._state : _h._hex(this._state);
    }
  };
  if (h.hashStr("hello") !== "5d41402abc4b2a76b9719d911017c592")
    throw new Error("Md5 self test failed.");

  // src/Objects/Items/ItemSpecs.ts
  var import_seedrandom3 = __toESM(require_seedrandom2(), 1);
  var Rarity = /* @__PURE__ */ ((Rarity2) => {
    Rarity2[Rarity2["Common"] = 0] = "Common";
    Rarity2[Rarity2["Uncommon"] = 1] = "Uncommon";
    Rarity2[Rarity2["Rare"] = 2] = "Rare";
    Rarity2[Rarity2["Epic"] = 3] = "Epic";
    Rarity2[Rarity2["Legendary"] = 4] = "Legendary";
    Rarity2[Rarity2["Set"] = 5] = "Set";
    return Rarity2;
  })(Rarity || {});
  var rarityColourMap = /* @__PURE__ */ new Map([
    [0 /* Common */, "rgb(150, 150, 150)"],
    [1 /* Uncommon */, "rgb(150, 150, 50)"],
    [2 /* Rare */, "rgb(69, 117, 175)"],
    [3 /* Epic */, "rgb(136, 74, 136)"],
    [4 /* Legendary */, "rgb(158, 104, 28)"],
    [5 /* Set */, "rgb(38, 136, 38)"]
  ]);
  var modifierRegistry = {
    [0 /* LIFESTEAL */]: {
      applications: [0 /* ON_HIT */],
      createPayload: (context) => ({
        stealPart: (0.05 + context.rand() * 0.05) * getModifierRarityMultiplier(context.rarity)
      }),
      apply: (modifier, item, game2, damage) => {
        game2.player.heal(damage * modifier.payload.stealPart);
      },
      getText: (modifier) => "Life steal: " + (modifier.payload.stealPart * 100).toFixed(1) + "%"
    },
    [1 /* SELF_HEAL */]: {
      applications: [0 /* ON_HIT */, 1 /* ON_KILL */],
      createPayload: (context) => ({
        healAmount: (5 + context.rand() * 5) * getModifierRarityMultiplier(context.rarity)
      }),
      apply: (modifier, item, game2, damage) => {
        game2.player.heal(modifier.payload.healAmount);
      },
      getText: (modifier) => "Self healing: " + modifier.payload.healAmount.toFixed(2)
    },
    [2 /* COOLDOWN_REDUCTION */]: {
      applications: [0 /* ON_HIT */, 1 /* ON_KILL */],
      createPayload: (context) => ({
        reduction: (0.05 + context.rand() * 0.05) * getModifierRarityMultiplier(context.rarity)
      }),
      apply: (modifier, item, game2, damage) => {
        item.cooldownTimer -= modifier.payload.reduction;
      },
      getText: (modifier) => "Cooldown reduction: " + modifier.payload.reduction.toFixed(2)
    }
    // [ModifierType.SHIELD]: {
    //   applications: [ModifierApplication.ON_HIT, ModifierApplication.ON_KILL],
    //   createPayload: (context) => ({
    //     shieldAmount:
    //       (20 + context.rand() * 10) *
    //       getModifierRarityMultiplier(context.rarity),
    //     shieldDuration: 2 + context.rand(),
    //   }),
    //   apply: (modifier, item, game, damage) => {
    //     // TODO: Apply the shield using modifier.payload.shieldAmount and
    //     // modifier.payload.shieldDuration.
    //   },
    //   getText: (modifier) =>
    //     "Shielding: " +
    //     modifier.payload.shieldAmount.toFixed(2) +
    //     " for " +
    //     modifier.payload.shieldDuration.toFixed(2) +
    //     " s",
    // },
  };
  function getModifierRarityMultiplier(rarity) {
    switch (rarity) {
      case 1 /* Uncommon */:
        return 1.2;
      case 2 /* Rare */:
        return 1.5;
      case 3 /* Epic */:
        return 2;
      case 4 /* Legendary */:
        return 3;
      case 0 /* Common */:
      case 5 /* Set */:
      default:
        return 1;
    }
  }
  function applyModifier(modifier, item, game2, damage) {
    modifierRegistry[modifier.type].apply(modifier, item, game2, damage);
  }
  function modifierText(modifier) {
    return modifierRegistry[modifier.type].getText(modifier);
  }
  function createRandomModifier(allowedApplications, context) {
    const availableTypes = Object.keys(modifierRegistry).filter(
      (type2) => modifierRegistry[type2].applications.some(
        (application2) => allowedApplications.includes(application2)
      )
    );
    if (availableTypes.length === 0) {
      return void 0;
    }
    const type = availableTypes[Math.floor(context.rand() * availableTypes.length)];
    const definition = modifierRegistry[type];
    const availableApplications = definition.applications.filter(
      (application2) => allowedApplications.includes(application2)
    );
    const application = availableApplications[Math.floor(context.rand() * availableApplications.length)];
    return {
      type,
      applications: application,
      payload: definition.createPayload(context)
    };
  }
  function randomizeModifiers(itemSpec, applications, rarity, rand) {
    const numModifiers = Math.round(rarity * rand());
    const context = { rarity, rand };
    for (let i = 0; i < numModifiers; i++) {
      const modifier = createRandomModifier(applications, context);
      if (!modifier) {
        break;
      }
      itemSpec.modifiers.push(modifier);
    }
  }
  function OnHit(item, game2, damage) {
    const onHitModifiers = item.spec.modifiers.filter(
      (value) => value.applications == 0 /* ON_HIT */
    );
    for (const modifier of onHitModifiers) {
      applyModifier(modifier, item, game2, damage);
    }
    item.spec.onHit(item, game2, damage);
  }
  function OnHitModifiersText(itemSpec) {
    let text = "";
    const onHitModifiers = itemSpec.modifiers.filter(
      (value) => value.applications == 0 /* ON_HIT */
    );
    if (onHitModifiers.length > 0) {
      text += "Modifiers (Hit): \n\n";
    }
    for (const modifier of onHitModifiers) {
      text += '<span style="border-radius: 0.25em; padding: 0.25em; color: white; background-color: rgb(90, 35, 136)">' + modifierText(modifier) + "</span>\n\n";
    }
    return text;
  }
  function OnKill(item, game2) {
    const onKillModifiers = item.spec.modifiers.filter(
      (value) => value.applications == 1 /* ON_KILL */
    );
    for (const modifier of onKillModifiers) {
      applyModifier(modifier, item, game2, 0);
    }
    item.spec.onKill(item, game2);
  }
  function OnKillModifiersText(itemSpec) {
    let text = "";
    const onKillModifiers = itemSpec.modifiers.filter(
      (value) => value.applications == 1 /* ON_KILL */
    );
    if (onKillModifiers.length > 0) {
      text += "Modifiers (Kill): \n\n";
    }
    for (const modifier of onKillModifiers) {
      text += '<span style="border-radius: 0.25em; padding: 0.25em; color: white; background-color: rgb(136, 35, 85)">' + modifierText(modifier) + "</span>\n\n";
    }
    return text;
  }
  function HashItemSpec(spec) {
    let hash = "";
    hash += "name" + spec.name;
    hash += "desc" + spec.description;
    hash += "pos" + JSON.stringify(spec.positions);
    hash += "rar" + JSON.stringify(spec.rarity);
    hash += "types" + JSON.stringify(spec.types);
    hash += "cool" + spec.cooldown;
    hash += "dur" + spec.effectDuration;
    hash += "teod" + spec.triggerEffectOverOnDroppedItem;
    hash += "dmg" + spec.damage;
    hash += "heal" + spec.healAmount;
    for (const modifier of spec.modifiers) {
      hash += "mod" + JSON.stringify(modifier);
    }
    return h.hashStr(hash);
  }
  var LootTables = /* @__PURE__ */ new Map([
    [
      0 /* BASIC_NPC */,
      {
        commonDropWeight: 60,
        uncommonDropWeight: 40,
        rareDropWeight: 14,
        epicDropWeight: 5,
        legendaryDropWeight: 1,
        minDrops: 1,
        maxDrops: 2,
        dropChance: 0.95
        // 95% chance to drop something
      }
    ],
    [
      1 /* ELITE_NPC */,
      {
        commonDropWeight: 20,
        uncommonDropWeight: 30,
        rareDropWeight: 25,
        epicDropWeight: 15,
        legendaryDropWeight: 10,
        minDrops: 1,
        maxDrops: 3,
        dropChance: 1
        // 100% chance to drop something
      }
    ],
    [
      2 /* BOSS_NPC */,
      {
        commonDropWeight: 0,
        uncommonDropWeight: 5,
        rareDropWeight: 10,
        epicDropWeight: 40,
        legendaryDropWeight: 45,
        minDrops: 2,
        maxDrops: 4,
        dropChance: 1
        // 100% chance to drop something
      }
    ]
  ]);
  var ItemList = [
    // {
    //   name: ItemIdentifier.RING,
    //   description: "TBD",
    //   texturePath: "Assets/Textures/Items/Ring.png",
    //   positions: [vec2.fromValues(0, 0)],
    //   rarity: Rarity.Common,
    //   types: [ItemType.TRINKET],
    //   cooldown: 4,
    //   effectDuration: 0,
    //   triggerEffectOverOnDroppedItem: false,
    //   onUse: (item: Item, game: Game) => {
    //     vec3.add(
    //       game.player.physicsObj.impulse,
    //       game.player.physicsObj.impulse,
    //       vec3.fromValues(0.0, 2.0, 0.0),
    //     );
    //     console.log("Ring used");
    //   },
    //   onEffectActive: (item: Item, game: Game, dt: number) => {},
    //   onEffectOver: (item: Item, game: Game) => {
    //     console.log("Ring effect over");
    //   },
    //   onHit(item: Item, game: Game, damage: number) {},
    //   onKill(item: Item, game: Game) {},
    //   modifiers: [],
    // },
    {
      name: "Dagger" /* DAGGER */,
      description: "Melee weapon.",
      texturePath: "Assets/Textures/Items/Dagger.png",
      positions: [vec2_exports.fromValues(0, 0), vec2_exports.fromValues(0, 1)],
      rarity: 0 /* Common */,
      types: [1 /* WEAPON */, 0 /* POSSIBLE_STARTING_ITEM */],
      cooldown: 0.5,
      effectDuration: 0,
      damage: 30,
      triggerEffectOverOnDroppedItem: false,
      onUse: (item, game2) => {
        game2.player.meleeAttack(null, 5, item.spec.damage ?? 0, [item]);
      },
      onEffectActive: (item, game2, dt) => {
      },
      onEffectOver: (item, game2) => {
      },
      onHit(item, game2, damage) {
      },
      onKill(item, game2) {
      },
      modifiers: [
        {
          type: 0 /* LIFESTEAL */,
          applications: 0 /* ON_HIT */,
          payload: { stealPart: 0.1 }
        }
      ]
    },
    {
      name: "Sword" /* SWORD */,
      description: "Melee weapon.",
      texturePath: "Assets/Textures/Items/Sword.png",
      positions: [
        vec2_exports.fromValues(0, 0),
        vec2_exports.fromValues(1, 0),
        vec2_exports.fromValues(2, 0),
        vec2_exports.fromValues(3, 0)
      ],
      rarity: 0 /* Common */,
      types: [1 /* WEAPON */, 0 /* POSSIBLE_STARTING_ITEM */],
      cooldown: 0.8,
      effectDuration: 0,
      damage: 40,
      triggerEffectOverOnDroppedItem: false,
      onUse: (item, game2) => {
        game2.player.meleeAttack(null, 6, item.spec.damage ?? 0, [item]);
      },
      onEffectActive: () => {
      },
      onEffectOver: () => {
      },
      onHit(item, game2, damage) {
      },
      onKill(item, game2) {
      },
      modifiers: []
    },
    {
      name: "Sword of health pots" /* SWORD_OF_HEALTH_POTS */,
      description: "Melee weapon. Will create a health potion when this weapon is used to kill an enemy",
      texturePath: "Assets/Textures/Items/Sword.png",
      positions: [
        vec2_exports.fromValues(0, 0),
        vec2_exports.fromValues(1, 0),
        vec2_exports.fromValues(2, 0),
        vec2_exports.fromValues(3, 0)
      ],
      rarity: 2 /* Rare */,
      types: [1 /* WEAPON */],
      cooldown: 0.5,
      effectDuration: 0,
      damage: 20,
      triggerEffectOverOnDroppedItem: false,
      onUse: (item, game2) => {
        game2.player.meleeAttack(null, 6, item.spec.damage ?? 0, [item]);
      },
      onEffectActive: () => {
      },
      onEffectOver: () => {
      },
      onHit(item, game2, damage) {
      },
      onKill(item, game2) {
        let healthPots = ItemList.filter(
          (value) => value.types.includes(5 /* HEALTH_POT */)
        );
        if (healthPots.length > 0) {
          game2.inventory.addItem(healthPots[0]);
        }
      },
      modifiers: []
    },
    // {
    //   name: ItemIdentifier.BOOT,
    //   description:
    //     "This boot will make you lighter for a limited time upon use. Being lighter makes you move faster.",
    //   texturePath: "Assets/Textures/Items/Boot.png",
    //   positions: [
    //     vec2.fromValues(0, 0),
    //     vec2.fromValues(0, 1),
    //     vec2.fromValues(1, 1),
    //   ],
    //   rarity: Rarity.Rare,
    //   types: [ItemType.ARMOR],
    //   cooldown: 1,
    //   effectDuration: 20,
    //   triggerEffectOverOnDroppedItem: true,
    //   onUse: (item: Item, game: Game) => {
    //     console.log("Boot used");
    //     game.player.physicsObj.mass /= 2.0;
    //   },
    //   onEffectActive: (item: Item, game: Game, dt: number) => {
    //     // vec3.add(
    //     //   game.player.physicsObj.force,
    //     //   game.player.physicsObj.force,
    //     //   vec3.fromValues(0.0, 5.0, 0.0)
    //     // );
    //     console.log("Boot in use");
    //   },
    //   onEffectOver: (item: Item, game: Game) => {
    //     console.log("Boot effect over");
    //     game.player.physicsObj.mass *= 2.0;
    //   },
    //   onHit(item: Item, game: Game, damage: number) {},
    //   onKill(item: Item, game: Game) {},
    //   modifiers: [],
    // },
    // {
    //   name: ItemIdentifier.SHIELD,
    //   description:
    //     "This is a description of the item.\nIt should show up in the tool tip and explain how the item works.",
    //   texturePath: "Assets/Textures/Items/Shield.png",
    //   positions: [
    //     vec2.fromValues(0, 0),
    //     vec2.fromValues(0, 1),
    //     vec2.fromValues(1, 0),
    //     vec2.fromValues(1, 1),
    //   ],
    //   rarity: Rarity.Common,
    //   types: [ItemType.ARMOR],
    //   cooldown: 3,
    //   effectDuration: 0.5,
    //   triggerEffectOverOnDroppedItem: false,
    //   onUse: () => {},
    //   onEffectActive: () => {},
    //   onEffectOver: () => {},
    //   onHit(item: Item, game: Game, damage: number) {},
    //   onKill(item: Item, game: Game) {},
    //   modifiers: [],
    // },
    {
      name: "Projectile Wand" /* PROJECTILE_WAND */,
      description: "Fires a projectile spell.",
      texturePath: "Assets/Textures/Items/Wand.png",
      positions: [vec2_exports.fromValues(0, 0), vec2_exports.fromValues(1, 1)],
      rarity: 0 /* Common */,
      types: [1 /* WEAPON */],
      cooldown: 0.5,
      effectDuration: 0,
      damage: 20,
      triggerEffectOverOnDroppedItem: false,
      onUse: (item, game2) => {
        game2.player.fireProjectile(
          30,
          1,
          item.spec.damage ?? 0,
          null,
          "CSS:rgb(100, 255, 100)",
          vec3_exports.fromValues(0.35, 1, 0.35),
          [item]
        );
      },
      onEffectActive: () => {
      },
      onEffectOver: () => {
      },
      onHit(item, game2, damage) {
      },
      onKill(item, game2) {
      },
      modifiers: []
    },
    {
      name: "Overcast Wand" /* OVERCAST_WAND */,
      description: "Spawns an ice meteor.",
      texturePath: "Assets/Textures/Items/Wand.png",
      positions: [vec2_exports.fromValues(0, 0), vec2_exports.fromValues(1, 1)],
      rarity: 0 /* Common */,
      types: [1 /* WEAPON */],
      cooldown: 0.3,
      effectDuration: 0,
      damage: 15,
      triggerEffectOverOnDroppedItem: false,
      onUse: (item, game2) => {
        game2.player.fireMeteor(
          item.spec.damage ?? 0,
          null,
          "CSS:rgba(66, 146, 206, 1)",
          vec3_exports.fromValues(0.1, 0.5, 1),
          [item]
        );
      },
      onEffectActive: () => {
      },
      onEffectOver: () => {
      },
      onHit(item, game2, damage) {
      },
      onKill(item, game2) {
      },
      modifiers: []
    },
    // {
    //   name: ItemIdentifier.FIRE_WAND,
    //   description: "Spawns a fire.",
    //   texturePath: "Assets/Textures/Items/Wand.png",
    //   positions: [vec2.fromValues(0, 0), vec2.fromValues(1, 1)],
    //   rarity: Rarity.Common,
    //   types: [ItemType.WEAPON],
    //   cooldown: 0.5,
    //   effectDuration: 0,
    //   triggerEffectOverOnDroppedItem: false,
    //   onUse: (item: Item, game: Game) => {
    //     game.player.fireCross();
    //   },
    //   onEffectActive: () => {},
    //   onEffectOver: () => {},
    //   onHit(item: Item, game: Game, damage: number) {},
    //   onKill(item: Item, game: Game) {},
    //   modifiers: [],
    // },
    {
      name: "Lightning Wand" /* LIGHTNING_WAND */,
      description: "Spawns lightning.",
      texturePath: "Assets/Textures/Items/Wand.png",
      positions: [vec2_exports.fromValues(0, 0), vec2_exports.fromValues(1, 1)],
      rarity: 0 /* Common */,
      types: [1 /* WEAPON */],
      cooldown: 0.8,
      effectDuration: 0,
      damage: 5,
      triggerEffectOverOnDroppedItem: false,
      onUse: (item, game2) => {
        game2.player.fireLightning(null, 5, item.spec.damage ?? 0, [item]);
      },
      onEffectActive: () => {
      },
      onEffectOver: () => {
      },
      onHit(item, game2, damage) {
      },
      onKill(item, game2) {
      },
      modifiers: []
    },
    {
      name: "Ring of fire" /* RING_OF_FIRE */,
      description: "Throws flames.",
      texturePath: "Assets/Textures/Items/Ring.png",
      positions: [vec2_exports.fromValues(0, 0)],
      rarity: 0 /* Common */,
      types: [1 /* WEAPON */, 6 /* TRINKET */],
      cooldown: 0,
      effectDuration: 0,
      damage: 10,
      triggerEffectOverOnDroppedItem: false,
      onUse: (item, game2) => {
      },
      onEffectActive: (item, game2, dt) => {
        game2.player.fireFlamethrower(dt, item.spec.damage ?? 0, [item]);
      },
      onEffectOver: (item, game2) => {
      },
      onHit(item, game2, damage) {
      },
      onKill(item, game2) {
      },
      modifiers: []
    },
    {
      name: "Bow" /* BOW */,
      description: "Fires projectiles to the right.",
      texturePath: "Assets/Textures/Items/Bow.png",
      positions: [
        vec2_exports.fromValues(0, 0),
        vec2_exports.fromValues(0, 1),
        vec2_exports.fromValues(0, 2),
        vec2_exports.fromValues(0, 3)
      ],
      rarity: 2 /* Rare */,
      types: [1 /* WEAPON */, 0 /* POSSIBLE_STARTING_ITEM */],
      cooldown: 0.2,
      effectDuration: 0,
      damage: 0,
      triggerEffectOverOnDroppedItem: false,
      onUse: (item, game2) => {
        let surroundingItems = game2.inventory.getSurroundingItems(
          item,
          /* @__PURE__ */ new Set([5 /* RIGHT */]),
          /* @__PURE__ */ new Set([3 /* PROJECTILE */])
        );
        for (let surroundingItemNr of surroundingItems) {
          game2.inventory.useItem(surroundingItemNr, game2, [item]);
        }
      },
      onEffectActive: () => {
      },
      onEffectOver: () => {
      },
      onHit(item, game2, damage) {
      },
      onKill(item, game2) {
      },
      modifiers: []
    },
    {
      name: "Arrow" /* ARROW */,
      description: "Projectile that deals damage.",
      texturePath: "Assets/Textures/Items/Arrow.png",
      positions: [vec2_exports.fromValues(0, 0), vec2_exports.fromValues(1, 0)],
      rarity: 0 /* Common */,
      types: [3 /* PROJECTILE */, 0 /* POSSIBLE_STARTING_ITEM */],
      cooldown: 0.15,
      effectDuration: 0,
      damage: 15,
      triggerEffectOverOnDroppedItem: false,
      onUse: (item, game2, items = []) => {
        items = items.concat([item]);
        let damage = 0;
        items.forEach((itemIterator) => {
          damage += itemIterator.spec.damage ?? 0;
        });
        game2.player.fireArrow(30, 1, damage, null, items);
      },
      onEffectActive: () => {
      },
      onEffectOver: () => {
      },
      onHit(item, game2, damage) {
      },
      onKill(item, game2) {
      },
      modifiers: []
    },
    {
      name: "Trinket of allmighty shielding" /* TRINKET_OF_ALLMIGHTY_SHIELDING */,
      description: "Puts out a circling projectile to damage nearby enemies. Triggers surrounding trinkets after 0.3 seconds.",
      texturePath: "Assets/Textures/Items/Trinket.png",
      positions: [vec2_exports.fromValues(0, 0)],
      rarity: 4 /* Legendary */,
      types: [6 /* TRINKET */],
      cooldown: 0.5,
      effectDuration: 0.3,
      damage: 10,
      triggerEffectOverOnDroppedItem: false,
      onUse: (item, game2) => {
        game2.player.fireCirclingProjectile(
          4,
          item.spec.damage ?? 0,
          "CSS:rgb(0,25,100)",
          vec3_exports.fromValues(0, 0.1, 0.4),
          [item]
        );
      },
      onEffectActive: () => {
      },
      onEffectOver: (item, game2) => {
        let surroundingItems = game2.inventory.getSurroundingItems(
          item,
          null,
          /* @__PURE__ */ new Set([6 /* TRINKET */])
        );
        for (let surroundingItemNr of surroundingItems) {
          game2.inventory.useItem(surroundingItemNr, game2);
        }
      },
      onHit(item, game2, damage) {
      },
      onKill(item, game2) {
      },
      modifiers: []
    },
    {
      name: "Trinket of upwards shielding" /* TRINKET_OF_UPWARDS_SHIELDING */,
      description: "Puts out a circling projectile to damage nearby enemies. Triggers trinkets above after 0.3 seconds.",
      texturePath: "Assets/Textures/Items/Trinket.png",
      positions: [vec2_exports.fromValues(0, 0)],
      rarity: 2 /* Rare */,
      types: [6 /* TRINKET */],
      cooldown: 0.5,
      effectDuration: 0.3,
      damage: 10,
      triggerEffectOverOnDroppedItem: false,
      onUse: (item, game2) => {
        game2.player.fireCirclingProjectile(
          4,
          item.spec.damage ?? 0,
          "CSS:rgb(0,25,100)",
          vec3_exports.fromValues(0, 0.1, 0.4),
          [item]
        );
      },
      onEffectActive: () => {
      },
      onEffectOver: (item, game2) => {
        let surroundingItems = game2.inventory.getSurroundingItems(
          item,
          /* @__PURE__ */ new Set([1 /* UP */]),
          /* @__PURE__ */ new Set([6 /* TRINKET */])
        );
        for (let surroundingItemNr of surroundingItems) {
          game2.inventory.useItem(surroundingItemNr, game2);
        }
      },
      onHit(item, game2, damage) {
      },
      onKill(item, game2) {
      },
      modifiers: []
    },
    {
      name: "Trinket of right shielding" /* TRINKET_OF_RIGHT_SHIELDING */,
      description: "Puts out a circling projectile to damage nearby enemies. Triggers trinkets to the right after 0.3 seconds.",
      texturePath: "Assets/Textures/Items/Trinket.png",
      positions: [vec2_exports.fromValues(0, 0)],
      rarity: 2 /* Rare */,
      types: [6 /* TRINKET */, 0 /* POSSIBLE_STARTING_ITEM */],
      cooldown: 0.5,
      effectDuration: 0.3,
      damage: 10,
      triggerEffectOverOnDroppedItem: false,
      onUse: (item, game2) => {
        game2.player.fireCirclingProjectile(
          4,
          item.spec.damage ?? 0,
          "CSS:rgb(0,25,100)",
          vec3_exports.fromValues(0, 0.1, 0.4),
          [item]
        );
      },
      onEffectActive: () => {
      },
      onEffectOver: (item, game2) => {
        let surroundingItems = game2.inventory.getSurroundingItems(
          item,
          /* @__PURE__ */ new Set([5 /* RIGHT */]),
          /* @__PURE__ */ new Set([6 /* TRINKET */])
        );
        for (let surroundingItemNr of surroundingItems) {
          game2.inventory.useItem(surroundingItemNr, game2);
        }
      },
      onHit(item, game2, damage) {
      },
      onKill(item, game2) {
      },
      modifiers: []
    },
    {
      name: "Trinket of downards shielding" /* TRINKET_OF_DOWNWARDS_SHIELDING */,
      description: "Puts out a circling projectile to damage nearby enemies. Triggers trinkets below after 0.3 seconds.",
      texturePath: "Assets/Textures/Items/Trinket.png",
      positions: [vec2_exports.fromValues(0, 0)],
      rarity: 2 /* Rare */,
      types: [6 /* TRINKET */],
      cooldown: 0.5,
      effectDuration: 0.3,
      damage: 10,
      triggerEffectOverOnDroppedItem: false,
      onUse: (item, game2) => {
        game2.player.fireCirclingProjectile(
          4,
          item.spec.damage ?? 0,
          "CSS:rgb(0,25,100)",
          vec3_exports.fromValues(0, 0.1, 0.4),
          [item]
        );
      },
      onEffectActive: () => {
      },
      onEffectOver: (item, game2) => {
        let surroundingItems = game2.inventory.getSurroundingItems(
          item,
          /* @__PURE__ */ new Set([7 /* DOWN */]),
          /* @__PURE__ */ new Set([6 /* TRINKET */])
        );
        for (let surroundingItemNr of surroundingItems) {
          game2.inventory.useItem(surroundingItemNr, game2);
        }
      },
      onHit(item, game2, damage) {
      },
      onKill(item, game2) {
      },
      modifiers: []
    },
    {
      name: "Trinket of left shielding" /* TRINKET_OF_LEFT_SHIELDING */,
      description: "Puts out a circling projectile to damage nearby enemies. Triggers trinkets to the left after 0.3 seconds.",
      texturePath: "Assets/Textures/Items/Trinket.png",
      positions: [vec2_exports.fromValues(0, 0)],
      rarity: 2 /* Rare */,
      types: [6 /* TRINKET */],
      cooldown: 0.5,
      effectDuration: 0.3,
      damage: 10,
      triggerEffectOverOnDroppedItem: false,
      onUse: (item, game2) => {
        game2.player.fireCirclingProjectile(
          4,
          item.spec.damage ?? 0,
          "CSS:rgb(0,25,100)",
          vec3_exports.fromValues(0, 0.1, 0.4),
          [item]
        );
      },
      onEffectActive: () => {
      },
      onEffectOver: (item, game2) => {
        let surroundingItems = game2.inventory.getSurroundingItems(
          item,
          /* @__PURE__ */ new Set([3 /* LEFT */]),
          /* @__PURE__ */ new Set([6 /* TRINKET */])
        );
        for (let surroundingItemNr of surroundingItems) {
          game2.inventory.useItem(surroundingItemNr, game2);
        }
      },
      onHit(item, game2, damage) {
      },
      onKill(item, game2) {
      },
      modifiers: []
    },
    {
      name: "Health potion" /* HEALTH_POT */,
      description: "Heals the player 25 health.\nOne time use.\nIf Q or E is not assigned to an item after this is removed, a new random health potion will be bound.",
      texturePath: "Assets/Textures/Items/Trinket.png",
      positions: [vec2_exports.fromValues(0, 0)],
      rarity: 0 /* Common */,
      types: [
        4 /* CONSUMABLE */,
        5 /* HEALTH_POT */,
        0 /* POSSIBLE_STARTING_ITEM */
      ],
      cooldown: 0,
      effectDuration: 0.5,
      healAmount: 20,
      triggerEffectOverOnDroppedItem: true,
      onUse: (item, game2) => {
        game2.player.heal(item.spec.healAmount ?? 0);
      },
      onEffectActive: () => {
      },
      onEffectOver: (item, game2) => {
        game2.inventory.removeItem(item);
        game2.inventory.equipFirstItemOfType(5 /* HEALTH_POT */);
      },
      onHit(item, game2, damage) {
      },
      onKill(item, game2) {
      },
      modifiers: []
    }
  ];
  var LootGenerator = class {
    // Generate random items from a loot table
    static generateLoot(npc) {
      const lootTable = LootTables.get(npc.type);
      if (!lootTable) {
        return [];
      }
      let lootGenerationRand = import_seedrandom3.default.alea(npc.randString + "loot");
      if (lootGenerationRand() > lootTable.dropChance) {
        return [];
      }
      const droppedItems = [];
      const numDrops = Math.floor(
        lootGenerationRand() * (lootTable.maxDrops - lootTable.minDrops + 1)
      ) + lootTable.minDrops;
      for (let i = 0; i < numDrops; i++) {
        const rarityRoll = lootGenerationRand();
        let weights = [
          { rarity: 0 /* Common */, weight: lootTable.commonDropWeight },
          { rarity: 1 /* Uncommon */, weight: lootTable.uncommonDropWeight },
          { rarity: 2 /* Rare */, weight: lootTable.rareDropWeight },
          { rarity: 3 /* Epic */, weight: lootTable.epicDropWeight },
          { rarity: 4 /* Legendary */, weight: lootTable.legendaryDropWeight }
        ];
        const totalWeight = weights.reduce((sum, entry) => sum + entry.weight, 0);
        const randomValue = rarityRoll * totalWeight;
        let currentWeight = 0;
        let rarity;
        for (const entry of weights) {
          currentWeight += entry.weight;
          if (randomValue <= currentWeight) {
            rarity = entry.rarity;
            break;
          }
        }
        let itemsOfRarity = ItemList.filter((value) => value.rarity <= rarity);
        let baseItem = itemsOfRarity[Math.min(
          Math.floor(lootGenerationRand() * itemsOfRarity.length),
          itemsOfRarity.length - 1
        )];
        const randomItem = this.generateRandomItem(
          baseItem,
          rarity,
          lootGenerationRand
        );
        droppedItems.push(randomItem);
      }
      return droppedItems;
    }
    // Generate a random item
    static generateRandomItem(baseItem, targetRarity, rand) {
      let itemRarity = targetRarity;
      const randomItem = {
        ...baseItem,
        // Avoid mutating the shared base-item modifier array when adding random modifiers.
        modifiers: [...baseItem.modifiers],
        rarity: itemRarity,
        name: this.generateItemName(baseItem, itemRarity, rand),
        description: baseItem.description,
        cooldown: this.modifyStatByRarity(
          baseItem.cooldown,
          itemRarity,
          true,
          rand
        ),
        // Lower cooldown is better
        effectDuration: this.modifyStatByRarity(
          baseItem.effectDuration,
          itemRarity,
          false,
          rand
        )
      };
      if (randomItem.types.includes(1 /* WEAPON */) || randomItem.types.includes(3 /* PROJECTILE */)) {
        randomizeModifiers(
          randomItem,
          [0 /* ON_HIT */, 1 /* ON_KILL */],
          itemRarity,
          rand
        );
      }
      return randomItem;
    }
    // Roll for upgraded rarity
    static rollItemRarity(baseRarity, rand) {
      const upgradeRoll = rand();
      if (upgradeRoll < 0.05) {
        return Math.min(baseRarity + 1, 4 /* Legendary */);
      }
      if (upgradeRoll < 0.01) {
        return Math.min(baseRarity + 2, 4 /* Legendary */);
      }
      return baseRarity;
    }
    static generateItemName(baseItem, rarity, rand) {
      const prefixes = [
        "Crude",
        "Sharp",
        "Heavy",
        "Light",
        "Swift",
        "Ancient",
        "Cursed",
        "Blessed",
        "Ethereal",
        "Shadow",
        "Crystal",
        "Flame",
        "Frost",
        "Storm"
      ];
      const suffixes = [
        "of Power",
        "of Haste",
        "of Might",
        "of Wisdom",
        "of Fury",
        "of the Bear",
        "of the Eagle",
        "of the Serpent",
        "of Destruction",
        "of Protection",
        "of Regeneration",
        "of the Arcane"
      ];
      let name = baseItem.name;
      switch (rarity) {
        case 0 /* Common */:
          return baseItem.name;
        case 1 /* Uncommon */:
          if (rand() < 0.5) {
            const prefix2 = prefixes[Math.floor(rand() * prefixes.length)];
            return `${prefix2} ${name}`;
          }
          return baseItem.name;
        case 2 /* Rare */:
          const usePrefix = rand() < 0.7;
          const useSuffix = rand() < 0.7;
          if (usePrefix) {
            const prefix2 = prefixes[Math.floor(rand() * prefixes.length)];
            name = `${prefix2} ${name}`;
          }
          if (useSuffix) {
            const suffix = suffixes[Math.floor(rand() * suffixes.length)];
            name = `${name} ${suffix}`;
          }
          return name;
        case 3 /* Epic */:
          const prefix = prefixes[Math.floor(rand() * prefixes.length)];
          name = `${prefix} ${name}`;
          if (rand() < 0.7) {
            const suffix = suffixes[Math.floor(rand() * suffixes.length)];
            name = `${name} ${suffix}`;
          }
          return name;
        case 4 /* Legendary */:
          const epicNames = [
            "Shadowbane",
            "Voidrender",
            "Stormcaller",
            "Lifebringer",
            "Doombringer",
            "Worldbreaker",
            "Soulreaver",
            "Starfall",
            "Nightfall",
            "Dawnbreaker"
          ];
          const uniqueName = epicNames[Math.floor(rand() * epicNames.length)];
          return `${uniqueName} ${baseItem.name}`;
        default:
          return baseItem.name;
      }
    }
    // Modify item stats based on rarity
    static modifyStatByRarity(baseStat, rarity, lowerIsBetter, rand) {
      if (baseStat === 0) return 0;
      let multiplier = 1;
      switch (rarity) {
        case 1 /* Uncommon */:
          multiplier = lowerIsBetter ? 0.9 : 1.1;
          break;
        case 2 /* Rare */:
          multiplier = lowerIsBetter ? 0.8 : 1.2;
          break;
        case 3 /* Epic */:
          multiplier = lowerIsBetter ? 0.7 : 1.3;
          break;
        case 4 /* Legendary */:
          multiplier = lowerIsBetter ? 0.5 : 1.5;
          break;
      }
      const variation = 0.9 + rand() * 0.2;
      return Math.max(0.1, baseStat * multiplier * variation);
    }
  };

  // src/GUI/Inventory.ts
  var emptyTileColour = "#373737";
  var zoomOutFactor = 2;
  var Item2 = class {
    spec;
    positions = [];
    cooldownTimer = -1;
    effectTimer = -1;
    graphicsBundle;
    constructor(spec, graphicsBundle) {
      this.spec = spec;
      for (let pos of spec.positions) {
        this.positions.push(vec2_exports.clone(pos));
      }
      this.graphicsBundle = graphicsBundle;
    }
    rotate() {
      let rotationMatrix = mat2_exports2.create();
      mat2_exports2.rotate(rotationMatrix, rotationMatrix, Math.PI * 0.5);
      for (let pos of this.positions) {
        vec2_exports.round(pos, vec2_exports.transformMat2(pos, pos, rotationMatrix));
      }
      quat_exports.rotateZ(
        this.graphicsBundle.transform.rotation,
        this.graphicsBundle.transform.rotation,
        -Math.PI * 0.5
      );
    }
    setupGraphicsBundle(stride) {
      let xMax = 0;
      let xMin = 0;
      let yMax = 0;
      let yMin = 0;
      for (let position of this.positions) {
        xMax = Math.max(position[0], xMax);
        xMin = Math.min(position[0], xMin);
        yMax = Math.max(position[1], yMax);
        yMin = Math.min(position[1], yMin);
      }
      vec3_exports.set(
        this.graphicsBundle.transform.origin,
        -0.5 + 1 / (xMax - xMin + 1) * 0.5,
        0.5 - 1 / (yMax - yMin + 1) * 0.5,
        0
      );
      vec3_exports.set(
        this.graphicsBundle.transform.scale,
        stride * (xMax - xMin + 1),
        stride * (yMax - yMin + 1),
        0.1
      );
      this.graphicsBundle.layer = 1;
    }
    update(itemNr, dt, game2, inventory) {
      let minMax = {
        minX: Infinity,
        maxX: -Infinity,
        minY: Infinity,
        maxY: -Infinity
      };
      let gridPositions = inventory.getGridPositions(itemNr, minMax);
      let cutoff = this.effectTimer / this.spec.effectDuration * (minMax.maxY + 1 - minMax.minY);
      let overlayColour = [0, 0.5, 1];
      if (this.effectTimer >= 0) {
        this.spec.onEffectActive(this, game2, Math.min(dt, this.effectTimer));
        this.effectTimer -= dt;
        if (this.effectTimer <= 0) {
          this.cooldownTimer = this.spec.cooldown;
          this.spec.onEffectOver(this, game2);
        }
      } else {
        this.cooldownTimer -= dt;
        cutoff = this.cooldownTimer / this.spec.cooldown * (minMax.maxY + 1 - minMax.minY);
        overlayColour = [1, 0, 0];
      }
      gridPositions = inventory.getGridPositions(itemNr);
      for (const gridPos of gridPositions) {
        inventory.grid[gridPos.x][gridPos.y].gb.customUniformsMap.get(
          "overlayColour"
        ).args = [overlayColour];
        let relativeCutoff = cutoff - Math.abs(gridPos.y - minMax.maxY);
        if (relativeCutoff < 0) {
          inventory.grid[gridPos.x][gridPos.y].gb.customUniformsMap.get(
            "overlayYAxisCutoff"
          ).args = [0];
        } else if (relativeCutoff < 1) {
          inventory.grid[gridPos.x][gridPos.y].gb.customUniformsMap.get(
            "overlayYAxisCutoff"
          ).args = [relativeCutoff];
        } else {
          inventory.grid[gridPos.x][gridPos.y].gb.customUniformsMap.get(
            "overlayYAxisCutoff"
          ).args = [1];
        }
      }
    }
  };
  var Inventory = class {
    guiRenderer;
    toolTip;
    inventoryDiv;
    inventoryRenderer;
    inventoryScene;
    inventoryCamera;
    width;
    height;
    stride;
    boxSide;
    grid;
    items;
    droppedItems;
    holdingItemId;
    spaceWasPressed;
    mouseLeftWasPressed;
    mouseRightWasPressed;
    enabled;
    qItemNr = null;
    // Item (nr) bound to Q
    qSelectedText;
    wItemNr = null;
    // Item (nr) bound to W
    wSelectedText;
    itemsMenu;
    firstUseDone = false;
    constructor(guiRenderer, inventoryRenderer) {
      this.guiRenderer = guiRenderer;
      this.inventoryDiv = guiRenderer.getNewDiv();
      this.inventoryDiv.ignoreEngineModifiers = true;
      this.inventoryDiv.getElement().style.backgroundColor = "#00000050";
      this.inventoryDiv.getElement().style.top = "0%";
      this.inventoryDiv.getElement().style.height = "100%";
      this.inventoryDiv.getElement().style.left = "0%";
      this.inventoryDiv.getElement().style.width = "100%";
      this.inventoryDiv.getElement().style.position = "absolute";
      this.inventoryDiv.getElement().style.zIndex = "4";
      this.inventoryDiv.getElement().style.overflow = "hidden";
      this.inventoryDiv.setHidden(false);
      this.toolTip = this.guiRenderer.getNew2DText(this.inventoryDiv);
      this.toolTip.getElement().style.zIndex = "10";
      this.toolTip.getElement().style.color = "white";
      this.toolTip.getElement().style.backgroundColor = "#00000070";
      this.toolTip.size = 14;
      this.toolTip.scaleWithWindow = false;
      this.toolTip.getElement().style.whiteSpace = "pre-wrap";
      this.toolTip.getElement().style.maxWidth = "20%";
      this.toolTip.getElement().style.padding = "1.0em";
      this.toolTip.getElement().style.overflow = "auto";
      this.qSelectedText = this.guiRenderer.getNew2DText(this.inventoryDiv);
      this.qSelectedText.getElement().style.zIndex = "5";
      this.qSelectedText.getElement().style.color = "white";
      this.qSelectedText.getElement().style.backgroundColor = "#00000070";
      this.qSelectedText.size = 50;
      this.qSelectedText.scaleWithWindow = true;
      this.qSelectedText.textString = "Q";
      this.qSelectedText.setHidden(true);
      this.wSelectedText = this.guiRenderer.getNew2DText(this.inventoryDiv);
      this.wSelectedText.getElement().style.zIndex = "5";
      this.wSelectedText.getElement().style.color = "white";
      this.wSelectedText.getElement().style.backgroundColor = "#00000070";
      this.wSelectedText.size = 50;
      this.wSelectedText.scaleWithWindow = true;
      this.wSelectedText.textString = "W";
      this.wSelectedText.setHidden(true);
      this.inventoryRenderer = inventoryRenderer;
      this.inventoryDiv.getElement().appendChild(this.inventoryRenderer.domElement);
      this.inventoryRenderer.domElement.className = "inventoryCanvas";
      this.inventoryRenderer.setSize(1e3, 500);
      this.inventoryRenderer.clearColour.a = 0;
      this.inventoryCamera = new Camera();
      this.inventoryCamera.setOrthogonal(true);
      this.inventoryCamera.setPosition(vec3_exports.fromValues(0, 0, 1));
      this.inventoryCamera.setDir(vec3_exports.fromValues(0, 0, -1));
      this.inventoryCamera.setFarPlaneDistance(3);
      this.width = 10;
      this.height = 6;
      this.stride = Math.min(1.8 / this.width, 1.8 / this.height);
      this.boxSide = this.stride * 0.8;
      this.grid = new Array();
      this.items = new Array();
      this.holdingItemId = -1;
      this.droppedItems = new Array();
      this.createGrid();
      this.spaceWasPressed = false;
      this.mouseLeftWasPressed = false;
      this.mouseRightWasPressed = false;
      this.enabled = true;
    }
    createGrid() {
      this.inventoryScene = new Scene(this.inventoryRenderer);
      for (let x = 0; x < this.width; x++) {
        this.grid.push(new Array());
        for (let y = 0; y < this.height; y++) {
          let mesh = this.inventoryScene.addNewMesh(
            "Assets/objs/cube.obj",
            "CSS:" + emptyTileColour,
            "CSS:rgb(0,0,0)"
          );
          vec3_exports.set(mesh.transform.scale, this.boxSide, this.boxSide, 0.1);
          vec3_exports.set(
            mesh.transform.position,
            -0.9 + this.stride * 0.5 + x * this.stride,
            0.9 - this.stride * 0.5 - y * this.stride,
            -1
          );
          mesh.customUniformsMap.set("overlayYAxisCutoff", {
            setUniformFunction: mesh.gl.uniform1f.bind(mesh.gl),
            args: [0],
            defaultArgs: [0]
          });
          mesh.customUniformsMap.set("overlayColour", {
            setUniformFunction: mesh.gl.uniform3fv.bind(mesh.gl),
            args: [[0.5, 0, 0]],
            defaultArgs: [[0, 0, 0]]
          });
          this.grid[x].push({ itemNr: -1, gb: mesh });
        }
      }
    }
    toggle() {
      this.inventoryDiv.toggleHidden();
      this.enabled = !this.inventoryDiv.getHidden();
    }
    resize(width, height) {
      this.inventoryRenderer.setSize(width, height, true);
      let aspectRatio = width / height;
      let h2 = zoomOutFactor;
      let w = h2 * aspectRatio;
      this.inventoryCamera.setOrthogonalDimensions(
        w * -0.5,
        w * 0.5,
        h2 * -0.5,
        h2 * 0.5
      );
    }
    /**
     * Converts grid coordinates to a position between 0 and 1 in x and y, for the guiRenderer
     * @param coords
     */
    gridCoordsToGuiPosition(coords) {
      let hwMax = Math.max(this.width, this.height);
      let guiPos = vec2_exports.fromValues(
        coords[0] / hwMax - 0.5,
        coords[1] / hwMax - 0.5
      );
      let rect = this.inventoryRenderer.domElement.getClientRects()[0];
      let aspectRatio = rect.width / rect.height;
      let h2 = zoomOutFactor * 0.5;
      let w = h2 * aspectRatio;
      guiPos[0] *= 0.9 / w;
      guiPos[1] *= 0.9 / h2;
      guiPos[0] += 0.5;
      guiPos[1] += 0.5;
      return guiPos;
    }
    // TODO: Add more conversion functions and use them
    testItemPlacement(item, x, y) {
      for (let position of item.positions) {
        let testX = x + position[0];
        let testY = y + position[1];
        if (testX < 0 || testX >= this.width || testY < 0 || testY >= this.height) {
          return false;
        }
        if (this.grid[testX][testY].itemNr >= 0) {
          return false;
        }
      }
      return true;
    }
    getItemsInTheWay(item, x, y) {
      let itemsInTheWay = /* @__PURE__ */ new Set();
      for (let position of item.positions) {
        let testX = x + position[0];
        let testY = y + position[1];
        if (testX < 0 || testX >= this.width || testY < 0 || testY >= this.height) {
          itemsInTheWay.add(-1);
        } else if (this.grid[testX][testY].itemNr >= 0) {
          itemsInTheWay.add(this.grid[testX][testY].itemNr);
        }
      }
      return itemsInTheWay;
    }
    tryPlaceItem(item, x, y, itemIndex) {
      if (!this.testItemPlacement(item, x, y)) {
        return false;
      }
      let itemSpot = -1;
      if (itemIndex != void 0) {
        itemSpot = itemIndex;
      }
      if (itemSpot == -1) {
        itemSpot = this.items.findIndex((value) => {
          return value == void 0;
        });
      }
      if (itemSpot >= 0) {
        this.items[itemSpot] = item;
      } else {
        itemSpot = this.items.push(item) - 1;
      }
      let colour = "CSS:rgb(0, 0, 0)";
      if (rarityColourMap.has(item.spec.rarity)) {
        colour = "CSS:" + rarityColourMap.get(item.spec.rarity);
      }
      for (let position of item.positions) {
        this.grid[x + position[0]][y + position[1]].itemNr = itemSpot;
        this.grid[x + position[0]][y + position[1]].gb.diffuse = this.inventoryRenderer.textureStore.getTexture(colour);
      }
      vec3_exports.set(
        item.graphicsBundle.transform.position,
        -0.9 + (x + 0.5) * this.stride,
        0.9 - (y + 0.5) * this.stride,
        0
      );
      item.graphicsBundle.layer = 1;
      return true;
    }
    getInventoryCoords() {
      let rect = this.inventoryRenderer.domElement.getClientRects()[0];
      let aspectRatio = rect.width / rect.height;
      let h2 = zoomOutFactor * 0.5;
      let w = h2 * aspectRatio;
      let ndc = vec2_exports.fromValues(
        (Input.mousePosition.x - rect.left) / rect.width,
        (Input.mousePosition.y - rect.top) / rect.height
      );
      ndc[0] = ndc[0] * 2 - 1;
      ndc[1] = ndc[1] * -2 + 1;
      ndc[0] *= w;
      ndc[1] *= h2;
      return ndc;
    }
    getCoordsFromMousePosition() {
      const inventoryCoords = this.getInventoryCoords();
      if (inventoryCoords[0] > -0.9 && inventoryCoords[0] < 0.9 && inventoryCoords[1] > -0.9 && inventoryCoords[1] < 0.9) {
        let x = Math.floor((inventoryCoords[0] + 0.9) / this.stride);
        let y = Math.floor((1.8 - (inventoryCoords[1] + 0.9)) / this.stride);
        if (x < this.width && y < this.height) {
          return vec2_exports.fromValues(x, y);
        }
      }
      return vec2_exports.fromValues(-1, -1);
    }
    selectItem(coords) {
      let selectedItem = -1;
      if (coords[0] >= 0 && coords[1] >= 0) {
        selectedItem = this.grid[coords[0]][coords[1]].itemNr;
      }
      if (selectedItem != -1) {
        for (let tx = 0; tx < this.width; tx++) {
          for (let ty = 0; ty < this.height; ty++) {
            if (this.grid[tx][ty].itemNr == selectedItem) {
              this.grid[tx][ty].gb.diffuse = this.inventoryRenderer.textureStore.getTexture(
                "CSS:" + emptyTileColour
              );
              this.grid[tx][ty].gb.customUniformsMap.get(
                "overlayYAxisCutoff"
              ).args = [0];
              this.grid[tx][ty].itemNr = -1;
            }
          }
        }
        this.holdingItemId = selectedItem;
      }
    }
    placeItemAndPickUpBlockingItem(coords) {
      const itemsInTheWay = this.getItemsInTheWay(
        this.items[this.holdingItemId],
        coords[0],
        coords[1]
      );
      if (itemsInTheWay.has(-1)) {
        return false;
      }
      if (itemsInTheWay.size != 1) {
        return false;
      }
      let tempHoldingItem = itemsInTheWay.keys().next().value;
      for (let tx = 0; tx < this.width; tx++) {
        for (let ty = 0; ty < this.height; ty++) {
          if (this.grid[tx][ty].itemNr == tempHoldingItem) {
            this.grid[tx][ty].gb.diffuse = this.inventoryRenderer.textureStore.getTexture(
              "CSS:" + emptyTileColour
            );
            this.grid[tx][ty].itemNr = -1;
          }
        }
      }
      if (!this.tryPlaceItem(
        this.items[this.holdingItemId],
        coords[0],
        coords[1],
        this.holdingItemId
      )) {
      }
      this.holdingItemId = tempHoldingItem;
    }
    storeItem(item) {
      if (this.grid.length < this.width || this.grid[this.width - 1].length < this.height) {
        return false;
      }
      for (let rot = 0; rot < 360; rot += 90) {
        for (let x = 0; x < this.width; x++) {
          for (let y = 0; y < this.height; y++) {
            if (this.tryPlaceItem(item, x, y)) {
              return true;
            }
          }
        }
        item.rotate();
      }
      return false;
    }
    updateItemInUse(coords) {
      if (coords[0] >= 0 && coords[1] >= 0) {
        const itemNr = this.grid[coords[0]][coords[1]].itemNr;
        if (itemNr < 0) {
          return;
        }
        if (this.qItemNr == itemNr) {
          this.qItemNr = null;
          this.qSelectedText.setHidden(true);
        } else if (this.wItemNr == itemNr) {
          this.wItemNr = null;
          this.wSelectedText.setHidden(true);
        } else if (this.qItemNr == void 0) {
          this.qItemNr = itemNr;
          this.qSelectedText.setHidden(false);
        } else if (this.wItemNr == void 0) {
          this.wItemNr = itemNr;
          this.wSelectedText.setHidden(false);
        }
      }
    }
    addItem(itemSpec) {
      const gb = this.inventoryScene.addNewMesh(
        "Assets/objs/cube.obj",
        "CSS:rgba(0, 0, 0, 0.0)",
        "CSS:rgb(0,0,0)"
      );
      let item = new Item2(itemSpec, gb);
      item.setupGraphicsBundle(this.stride);
      gb.diffuse = this.inventoryRenderer.textureStore.getTexture(
        item.spec.texturePath
      );
      if (!this.storeItem(item)) {
        this.inventoryScene.deleteGraphicsBundle(item.graphicsBundle);
      }
      this.firstUseDone = true;
      return item;
    }
    leftClick(coords) {
      if (this.holdingItemId < 0) {
        this.selectItem(coords);
      } else {
        if (this.tryPlaceItem(
          this.items[this.holdingItemId],
          coords[0],
          coords[1],
          this.holdingItemId
        )) {
          this.holdingItemId = -1;
        } else if (this.placeItemAndPickUpBlockingItem(coords)) {
        } else if (coords[0] == -1 && coords[1] == -1) {
          if (this.qItemNr == this.holdingItemId) {
            this.qItemNr = null;
            this.qSelectedText.setHidden(true);
          }
          if (this.wItemNr == this.holdingItemId) {
            this.wItemNr = null;
            this.wSelectedText.setHidden(true);
          }
          this.droppedItems.push(this.items[this.holdingItemId]);
          this.inventoryScene.deleteGraphicsBundle(
            this.items[this.holdingItemId].graphicsBundle
          );
          this.items[this.holdingItemId] = null;
          this.holdingItemId = -1;
        }
      }
    }
    rightClick(coords) {
      if (this.holdingItemId >= 0) {
        this.items[this.holdingItemId].rotate();
      } else {
        this.updateItemInUse(coords);
      }
    }
    update(dt, itemHandler, game2, player2) {
      if (!(this.grid.length == this.width && this.grid[this.width - 1].length == this.height)) {
        return;
      }
      const coords = this.getCoordsFromMousePosition();
      const inventoryCoords = this.getInventoryCoords();
      let showToolTip = false;
      if (Input.mouseClicked) {
        if (!this.mouseLeftWasPressed) {
          ProcessEvent({
            type: 3 /* LEFT_CLICK_INVENTORY */,
            payload: {
              coordinateX: this.getCoordsFromMousePosition()[0],
              coordinateY: this.getCoordsFromMousePosition()[1]
            }
          });
        }
        this.mouseLeftWasPressed = true;
      } else {
        this.mouseLeftWasPressed = false;
      }
      if (Input.mouseRightClicked) {
        if (!this.mouseRightWasPressed) {
          ProcessEvent({
            type: 4 /* RIGHT_CLICK_INVENTORY */,
            payload: {
              coordinateX: this.getCoordsFromMousePosition()[0],
              coordinateY: this.getCoordsFromMousePosition()[1]
            }
          });
        }
        this.mouseRightWasPressed = true;
      } else {
        this.mouseRightWasPressed = false;
      }
      for (let x = 0; x < this.width; x++) {
        for (let y = 0; y < this.height; y++) {
          if (this.grid[x][y].itemNr < 0) {
            this.grid[x][y].gb.diffuse = this.inventoryRenderer.textureStore.getTexture(
              "CSS:" + emptyTileColour
            );
          }
        }
      }
      if (this.holdingItemId >= 0) {
        const item = this.items[this.holdingItemId];
        if (this.testItemPlacement(
          this.items[this.holdingItemId],
          coords[0],
          coords[1]
        )) {
          for (let position of item.positions) {
            this.grid[coords[0] + position[0]][coords[1] + position[1]].gb.diffuse = this.inventoryRenderer.textureStore.getTexture(
              "CSS:rgb(255,255,255)"
            );
          }
        }
        vec3_exports.set(
          item.graphicsBundle.transform.position,
          inventoryCoords[0],
          inventoryCoords[1],
          0.5
        );
        item.graphicsBundle.layer = 2;
      } else {
        if (coords[0] >= 0 && coords[0] < this.width && coords[1] >= 0 && coords[1] < this.height) {
          let itemIndex = this.grid[coords[0]][coords[1]].itemNr;
          if (itemIndex > -1) {
            this.toolTip.getElement().innerHTML = this.items[itemIndex].spec.name + "\n\n" + this.items[itemIndex].spec.description + "\n\n" + (this.items[itemIndex].spec.damage ? "Damage: " + this.items[itemIndex].spec.damage + "\n\n" : "") + (this.items[itemIndex].spec.healAmount ? "Heal amount: " + this.items[itemIndex].spec.healAmount + "\n\n" : "") + "Effect duration: " + this.items[itemIndex].spec.effectDuration + "\n\nCooldown: " + this.items[itemIndex].spec.cooldown.toFixed(1) + '\n\nRarity: <span style="border-radius: 0.25em; padding: 0.25em; color: black; background-color: ' + rarityColourMap.get(this.items[itemIndex].spec.rarity) + '">' + Rarity[this.items[itemIndex].spec.rarity] + "</span>\n\n";
            this.toolTip.getElement().innerHTML += OnHitModifiersText(this.items[itemIndex].spec);
            this.toolTip.getElement().innerHTML += OnKillModifiersText(this.items[itemIndex].spec);
            showToolTip = true;
          }
        }
      }
      if (showToolTip) {
        let rect = this.inventoryDiv.getElement().getClientRects()[0];
        this.toolTip.position[0] = (Input.mousePosition.x + 25) / rect.width;
        this.toolTip.position[1] = (Input.mousePosition.y - 25) / rect.height;
        this.toolTip.setHidden(false);
      } else {
        this.toolTip.setHidden(true);
      }
      for (let x = this.width - 1; x >= 0; x--) {
        for (let y = this.height - 1; y >= 0; y--) {
          if (this.grid[x][y].itemNr == this.qItemNr) {
            vec2_exports.copy(
              this.qSelectedText.position,
              this.gridCoordsToGuiPosition(vec2_exports.fromValues(x, y))
            );
          }
          if (this.grid[x][y].itemNr == this.wItemNr) {
            vec2_exports.copy(
              this.wSelectedText.position,
              this.gridCoordsToGuiPosition(vec2_exports.fromValues(x, y))
            );
          }
        }
      }
      while (this.droppedItems.length > 0) {
        let item = this.droppedItems.pop();
        if (item.spec.triggerEffectOverOnDroppedItem && item.effectTimer >= 0) {
          item.spec.onEffectOver(null, game2);
        }
        itemHandler.dropItem(item.spec, player2.physicsObj.transform.position);
      }
    }
    useItem(itemNr, game2, items) {
      if (itemNr != void 0 && itemNr < this.items.length && this.items[itemNr].effectTimer < 0 && this.items[itemNr].cooldownTimer <= 0) {
        this.items[itemNr].effectTimer = this.items[itemNr].spec.effectDuration;
        this.items[itemNr].spec.onUse(this.items[itemNr], game2, items);
      }
    }
    updateItems(dt, game2) {
      for (let itemNr = 0; itemNr < this.items.length; itemNr++) {
        if (this.items[itemNr] == void 0) {
          continue;
        }
        this.items[itemNr].update(itemNr, dt, game2, this);
      }
    }
    removeItem(item) {
      const itemNr = this.items.findIndex((value) => value == item);
      if (itemNr == -1) {
        return;
      }
      this.inventoryScene.deleteGraphicsBundle(this.items[itemNr].graphicsBundle);
      this.items[itemNr] = null;
      if (this.qItemNr == itemNr) {
        this.qItemNr = null;
        this.qSelectedText.setHidden(true);
      }
      if (this.wItemNr == itemNr) {
        this.wItemNr = null;
        this.wSelectedText.setHidden(true);
      }
      const gridPositions = this.getGridPositions(itemNr);
      for (const position of gridPositions) {
        this.grid[position.x][position.y].gb.diffuse = this.inventoryRenderer.textureStore.getTexture(
          "CSS:" + emptyTileColour
        );
        this.grid[position.x][position.y].itemNr = -1;
        this.grid[position.x][position.y].gb.customUniformsMap.get(
          "overlayYAxisCutoff"
        ).args = [0];
      }
    }
    equipFirstItemOfType(itemType) {
      if (this.qItemNr != void 0 && this.wItemNr != void 0) {
        return;
      }
      for (let i = 0; i < this.items.length; i++) {
        if (this.items[i] != void 0 && this.items[i].spec.types.includes(itemType) && this.qItemNr != i && this.wItemNr != i) {
          const position = [...this.getGridPositions(i)][0];
          this.updateItemInUse(vec2_exports.fromValues(position.x, position.y));
          return;
        }
      }
    }
    // ---- Inventory queries ----
    getGridPositions(itemNr, minMax) {
      let gridPositions = /* @__PURE__ */ new Set();
      for (let xCoord = 0; xCoord < this.width; xCoord++) {
        for (let yCoord = 0; yCoord < this.height; yCoord++) {
          if (this.grid[xCoord][yCoord].itemNr == itemNr) {
            gridPositions.add({ x: xCoord, y: yCoord });
            if (minMax != void 0) {
              minMax.minX = Math.min(xCoord, minMax.minX);
              minMax.maxX = Math.max(xCoord, minMax.maxX);
              minMax.minY = Math.min(yCoord, minMax.minY);
              minMax.maxY = Math.max(yCoord, minMax.maxY);
            }
          }
        }
      }
      return gridPositions;
    }
    /**
     * Finds surrounding items (all directions including diagonals) and returns a set with the item numbers
     * @param itemNr The item to find adject items to
     * @param directions Optional mask for directions
     *
     */
    getSurroundingItems(item, directions2, types) {
      let surroundingItemNumbers = /* @__PURE__ */ new Set();
      if (item == void 0) {
        return surroundingItemNumbers;
      }
      for (let xCoord = 0; xCoord < this.width; xCoord++) {
        for (let yCoord = 0; yCoord < this.height; yCoord++) {
          if (this.items[this.grid[xCoord][yCoord].itemNr] == item) {
            for (let xSearch = Math.max(xCoord - 1, 0); xSearch < Math.min(xCoord + 2, this.width); xSearch++) {
              for (let ySearch = Math.max(yCoord - 1, 0); ySearch < Math.min(yCoord + 2, this.height); ySearch++) {
                let directionsMaskLookup = xSearch - xCoord + 1 + 3 * (ySearch - yCoord + 1);
                if (directions2 != void 0 && !directions2.has(directionsMaskLookup)) {
                  continue;
                }
                const searchItemNr = this.grid[xSearch][ySearch].itemNr;
                const searchItem = this.items[this.grid[xSearch][ySearch].itemNr];
                if (searchItemNr < 0 || searchItem == item) {
                  continue;
                }
                if (types != void 0 && this.items.length > searchItemNr && this.items[searchItemNr] != void 0) {
                  let typeAllowed = false;
                  for (const itemType of this.items[searchItemNr].spec.types) {
                    if (types.has(itemType)) {
                      typeAllowed = true;
                      break;
                    }
                  }
                  if (!typeAllowed) {
                    continue;
                  }
                }
                surroundingItemNumbers.add(searchItemNr);
              }
            }
          }
        }
      }
      return surroundingItemNumbers;
    }
    getHash() {
      let hash = "";
      if (!this.firstUseDone) {
        return h.hashStr(hash);
      }
      for (let item of this.items) {
        if (item != void 0) {
          hash += HashItemSpec(item.spec);
        } else {
          hash += h.hashStr("");
        }
      }
      for (let gy of this.grid) {
        for (let gx of gy) {
          hash += gx.itemNr;
        }
      }
      hash += this.qItemNr;
      hash += this.wItemNr;
      return h.hashStr(hash);
    }
    // ---------------------------
    preRenderingUpdate(dt) {
    }
    draw() {
      this.inventoryRenderer.render(this.inventoryScene, this.inventoryCamera);
    }
  };

  // src/GUI/CombatText.ts
  var CombatText = class {
    textDiv;
    elapsedTime = 0;
    duration;
    guiRenderer;
    targetPhysicsObj;
    startX = 0;
    startY = 0;
    randomVelocityX;
    randomVelocityY;
    constructor(guiRenderer, container, physicsObj, options) {
      this.guiRenderer = guiRenderer;
      this.targetPhysicsObj = physicsObj;
      this.duration = options.duration || 2e3;
      this.textDiv = this.guiRenderer.getNewDiv(container);
      this.textDiv.ignoreEngineModifiers = false;
      this.textDiv.scaleWithWindow = true;
      this.randomVelocityX = (Math.random() - 0.5) * 0.1;
      this.randomVelocityY = Math.random() * 0.05 + 0.05;
      const element = this.textDiv.getElement();
      element.textContent = Math.floor(options.damage).toString();
      element.className = "combat-text";
      if (options.isHealing) {
        element.classList.add("healing");
      } else {
        element.classList.add("damage");
      }
      element.style.fontSize = `${options.fontSize || 24}px`;
      if (options.color) {
        element.style.color = options.color;
      }
      element.style.opacity = "1";
      element.style.transform = "translateZ(0)";
      element.style.position = "absolute";
      element.style.pointerEvents = "none";
      element.style.zIndex = "100";
    }
    updatePosition(camera, renderer, dt) {
      if (!this.textDiv || !this.targetPhysicsObj || !this.targetPhysicsObj.transform) {
        this.destroy();
        return false;
      }
      this.elapsedTime += dt * 1e3;
      const progress2 = Math.min(this.elapsedTime / this.duration, 1);
      if (progress2 >= 1) {
        this.destroy();
        return false;
      }
      const worldPos = vec3_exports.fromValues(
        this.targetPhysicsObj.transform.position[0] + 1,
        // Offset to center text
        this.targetPhysicsObj.transform.position[1],
        this.targetPhysicsObj.transform.position[2]
      );
      const screenPos = camera.worldToScreenPosition(worldPos);
      if (screenPos) {
        if (this.startX === 0 && this.startY === 0) {
          this.startX = screenPos[0];
          this.startY = screenPos[1];
        }
        const timeProgress = progress2;
        const gravity = 0.15;
        let offsetX = this.randomVelocityX * timeProgress;
        let offsetY = this.randomVelocityY * timeProgress - 0.5 * gravity * timeProgress * timeProgress;
        const bounceFrequency = 3;
        const bounceAmplitude = 0.02;
        offsetY += Math.sin(timeProgress * Math.PI * bounceFrequency) * bounceAmplitude * (1 - timeProgress);
        const fadeStart = 0.7;
        let opacity = 1;
        if (progress2 > fadeStart) {
          const fadeProgress = (progress2 - fadeStart) / (1 - fadeStart);
          opacity = 1 - fadeProgress;
        }
        this.textDiv.position[0] = this.startX + offsetX - 0.025;
        this.textDiv.position[1] = this.startY - Math.abs(offsetY) - 0.08;
        const element = this.textDiv.getElement();
        element.style.opacity = opacity.toString();
        const easeOut = 1 - Math.pow(1 - progress2, 3);
        const bounceScale = 1 + Math.sin(progress2 * Math.PI * 2) * 0.1 * (1 - progress2);
        const baseScale = 1.2 - 0.2 * easeOut;
        const finalScale = baseScale * bounceScale;
        element.style.transform = `translateZ(0) scale(${finalScale})`;
      }
      return true;
    }
    destroy() {
      if (!this.textDiv) {
        return;
      }
      const element = this.textDiv.getElement();
      if (element) {
        element.remove();
      }
      this.textDiv.removed = true;
      this.textDiv = null;
      this.targetPhysicsObj = null;
      this.guiRenderer = null;
    }
  };
  var CombatTextManager = class {
    activeTexts = [];
    guiRenderer;
    container;
    constructor(guiRenderer, container) {
      this.guiRenderer = guiRenderer;
      this.container = container;
    }
    createDamageText(physicsObj, damage, options) {
      if (!this.guiRenderer || !this.container || !this.activeTexts) {
        return;
      }
      const textOptions = {
        damage,
        color: "#ff4444",
        fontSize: 2.5,
        duration: 2e3,
        ...options
      };
      const combatText = new CombatText(
        this.guiRenderer,
        this.container,
        physicsObj,
        textOptions
      );
      this.activeTexts.push(combatText);
    }
    createHealText(physicsObj, healing, options) {
      if (!this.guiRenderer || !this.container || !this.activeTexts) {
        return;
      }
      const textOptions = {
        damage: healing,
        color: "#00ff00",
        fontSize: 5,
        duration: 1500,
        isHealing: true,
        ...options
      };
      const combatText = new CombatText(
        this.guiRenderer,
        this.container,
        physicsObj,
        textOptions
      );
      this.activeTexts.push(combatText);
    }
    createCriticalDamageText(physicsObj, damage, options) {
      if (!this.guiRenderer || !this.container || !this.activeTexts) {
        return;
      }
      const textOptions = {
        damage,
        color: "#ffa500",
        fontSize: 10,
        duration: 2500,
        ...options
      };
      const combatText = new CombatText(
        this.guiRenderer,
        this.container,
        physicsObj,
        textOptions
      );
      this.activeTexts.push(combatText);
    }
    update(camera, renderer, dt) {
      if (!this.activeTexts) {
        return;
      }
      this.activeTexts = this.activeTexts.filter((text) => {
        return text.updatePosition(camera, renderer, dt);
      });
    }
    clear() {
      this.activeTexts.forEach((text) => text.destroy());
      this.activeTexts = [];
    }
    destroy() {
      this.clear();
      this.guiRenderer = null;
      this.container = null;
      this.activeTexts = null;
    }
  };

  // src/Attributes/Health.ts
  var Health = class {
    hp;
    maxHp;
    healthBar = null;
    barWidth;
    barHeight;
    constructor(hp, barWidth = 60, barHeight = 8) {
      this.hp = hp;
      this.maxHp = hp;
      this.barWidth = barWidth;
      this.barHeight = barHeight;
    }
    getHp() {
      return this.hp;
    }
    setHp(hp) {
      this.hp = hp;
      this.updateHealthBarValue();
    }
    modifyHp(change) {
      this.hp += change;
      if (this.hp < 0) this.hp = 0;
      if (this.hp > this.maxHp) this.hp = this.maxHp;
      this.updateHealthBarValue();
    }
    getMaxHp() {
      return this.maxHp;
    }
    setMaxHp(maxHp) {
      this.maxHp = maxHp;
      if (this.hp > this.maxHp) this.hp = this.maxHp;
    }
    getHpPercentage() {
      return this.maxHp > 0 ? this.hp / this.maxHp : 0;
    }
    createHealthBar(guiRenderer, parentDiv) {
      this.healthBar = guiRenderer.getNewProgress(parentDiv);
      const progressElement = this.healthBar.getProgressElement();
      progressElement.max = this.maxHp;
      progressElement.value = this.hp;
      progressElement.style.width = this.barWidth + "px";
      progressElement.style.height = this.barHeight + "px";
      progressElement.style.border = "1px solid #333";
      progressElement.style.opacity = "0.5";
      progressElement.className = "health-bar";
      this.updateHealthBarValue();
    }
    updateHealthBarValue() {
      if (this.healthBar) {
        this.healthBar.getProgressElement().value = this.hp;
        this.healthBar.getProgressElement().max = this.maxHp;
        if (this.hp == this.maxHp) {
          this.healthBar.setHidden(true);
        } else {
          this.healthBar.setHidden(false);
        }
      }
    }
    getHealthBar() {
      return this.healthBar;
    }
    updateHealthBarPosition(camera, physicsObj) {
      if (physicsObj && this.healthBar) {
        const worldPos = vec3_exports2.add(
          vec3_exports2.create(),
          physicsObj.transform.position,
          vec3_exports2.fromValues(-0.9, 4, 0)
          // Offset above unit
        );
        const screenPos = camera.worldToScreenPosition(worldPos);
        if (screenPos) {
          this.healthBar.position[0] = screenPos[0];
          this.healthBar.position[1] = screenPos[1];
        }
      }
    }
  };

  // src/Objects/Character.ts
  var Character = class {
    game;
    scene;
    physicsScene;
    physicsObj = null;
    animatedGB = null;
    targetPosition = vec3_exports2.create();
    forwardVector = vec3_exports2.fromValues(0, 0, 1);
    characterWidth = 1;
    characterHeight = 1.8;
    shootHeight = 1.3;
    // Only applies to the visual size of the character, set bounding box size with the characterWidth and characterHeight.
    characterScale = 1;
    idleAnimationIndex = 0;
    walkAnimationIndex = 0;
    runAnimationIndex = 0;
    animationOriginNode = "";
    hp = new Health(100);
    speed = 10;
    arrowFiredCounter = 0;
    meleeParticleSpawner = null;
    flameThrowerParticleSpawner = null;
    flameThrowerPointLight = null;
    torchOffsetLerp = null;
    cumulativeDmg = 0;
    cumulativeHeal = 0;
    destroyed = false;
    constructor(game2, scene, physicsScene, spawnRoom, hp) {
      this.game = game2;
      this.scene = scene;
      this.physicsScene = physicsScene;
      this.targetPosition = vec3_exports2.fromValues(
        (spawnRoom[0] + 0.5) * roomSize,
        0,
        (spawnRoom[1] + 0.5) * roomSize
      );
      if (hp) {
        this.hp = hp;
      }
      this.hp.createHealthBar(this.game.guiRenderer, this.game.gui.gameGuiDiv);
    }
    onDeath(items) {
      items.forEach((element) => {
        OnKill(element, this.game);
      });
    }
    onHit(damage, items) {
    }
    takeDamage(damage, items) {
      if (this.game.combatTextManager && this.physicsObj) {
        if (damage < 2) {
          this.cumulativeDmg += damage;
          if (this.cumulativeDmg > 5) {
            this.game.combatTextManager.createDamageText(
              this.physicsObj,
              this.cumulativeDmg
            );
            this.cumulativeDmg = 0;
          }
        } else {
          this.game.combatTextManager.createDamageText(this.physicsObj, damage);
        }
      }
      this.hp.modifyHp(-damage);
      items.forEach((element) => {
        OnHit(element, this.game, damage);
      });
      if (this.hp.getHp() <= 0 && !this.isDestroyed()) {
        this.onDeath(items);
      }
    }
    heal(amount) {
      if (this.hp.getHp() >= this.hp.getMaxHp()) {
        return;
      }
      if (this.game.combatTextManager && this.physicsObj) {
        if (amount < 2) {
          this.cumulativeHeal += amount;
          if (this.cumulativeHeal > 5) {
            this.game.combatTextManager.createHealText(
              this.physicsObj,
              this.cumulativeHeal
            );
            this.cumulativeHeal = 0;
          }
        } else {
          this.game.combatTextManager.createHealText(this.physicsObj, amount);
        }
      }
      this.hp.modifyHp(amount);
    }
    getHealth() {
      return this.hp.getHp();
    }
    destroy() {
      if (this.physicsObj) {
        this.physicsScene.removePhysicsObject(this.physicsObj);
        this.physicsObj = null;
      }
      if (this.animatedGB) {
        this.scene.deleteAnimatedGraphicsBundle(this.animatedGB);
        this.animatedGB = null;
      }
      if (this.flameThrowerPointLight) {
        this.scene.deletePointLight(this.flameThrowerPointLight);
        this.flameThrowerPointLight = null;
      }
      if (this.flameThrowerParticleSpawner) {
        this.scene.deleteParticleSpawner(this.flameThrowerParticleSpawner);
        this.flameThrowerParticleSpawner = null;
      }
      const healthBar = this.hp.getHealthBar();
      if (healthBar) {
        healthBar.remove();
      }
      this.destroyed = true;
    }
    // Check if character is marked for deletion
    isDestroyed() {
      return this.destroyed;
    }
    createAnimatedBundleAndPhysicsObject(meshPath, diffuseTexturePath, specularTexturePath, emissionTexturePath, useColoursFromGltfFileIfExists = true) {
      this.animatedGB = this.scene.addNewAnimatedMesh(
        meshPath,
        diffuseTexturePath,
        specularTexturePath,
        useColoursFromGltfFileIfExists
      );
      vec3_exports2.copy(this.animatedGB.transform.position, this.targetPosition);
      if (emissionTexturePath != void 0) {
        this.animatedGB.emission = this.scene.renderer.textureStore.getTexture(emissionTexturePath);
      }
      this.physicsObj = this.physicsScene.addNewPhysicsObject(
        this.animatedGB.transform
      );
      this.physicsObj.isStatic = false;
      this.physicsObj.frictionCoefficient = 1;
      this.physicsObj.boundingBox.setMinAndMaxVectors(
        vec3_exports2.fromValues(
          -this.characterWidth / this.characterScale * 0.5,
          0,
          -this.characterWidth / this.characterScale * 0.5
        ),
        vec3_exports2.fromValues(
          this.characterWidth / this.characterScale * 0.5,
          this.characterHeight / this.characterScale,
          this.characterWidth / this.characterScale * 0.5
        )
      );
      vec3_exports2.set(
        this.physicsObj.transform.scale,
        this.characterScale,
        this.characterScale,
        this.characterScale
      );
      this.physicsObj.mass = 50;
      this.physicsObj.maxVelocityMag = this.speed;
      this.physicsObj.drag = 5;
    }
    fireProjectile(speed, lifetime, damage, targetPos = vec3_exports2.create(), particleTexturePath = "Assets/Textures/Lava1.png", colour = vec3_exports2.fromValues(1.5, 0.4, 0.2), items = []) {
      let projectileDirection = vec3_exports2.sub(
        vec3_exports2.create(),
        targetPos,
        this.physicsObj.transform.position
      );
      projectileDirection[1] = 0;
      vec3_exports2.normalize(projectileDirection, projectileDirection);
      this.game.getLevel().projectileHandler.createProjectile(
        this,
        lifetime,
        damage,
        vec3_exports2.add(
          vec3_exports2.create(),
          vec3_exports2.fromValues(0, this.shootHeight, 0),
          vec3_exports2.scaleAndAdd(
            vec3_exports2.create(),
            this.physicsObj.transform.position,
            projectileDirection,
            1.5
          )
        ),
        vec3_exports2.scale(vec3_exports2.create(), projectileDirection, speed),
        particleTexturePath,
        colour,
        items
      );
    }
    fireCirclingProjectile(lifetime, damage, particleTexturePath = "Assets/Textures/Lava1.png", colour = vec3_exports2.fromValues(1.5, 0.4, 0.2), items = []) {
      this.game.getLevel().projectileHandler.createCirclingProjectile(
        this,
        this.physicsObj.transform,
        lifetime,
        damage,
        particleTexturePath,
        colour,
        items
      );
    }
    fireMeteor(damage, targetPos = vec3_exports2.create(), particleTexturePath, colour, items = []) {
      if (this.game.getLevel().map.checkIfVoid(targetPos)) {
        targetPos[1] -= 10;
      }
      if (this.game.getLevel().map.checkIfOutsideOfMap(targetPos)) {
        targetPos[1] += 13;
      }
      this.game.getLevel().projectileHandler.createMeteor(
        this,
        targetPos,
        damage,
        particleTexturePath,
        colour,
        items
      );
    }
    fireArrow(speed, lifetime, damage, targetPos = vec3_exports2.create(), items = []) {
      let rotationAmount = Math.floor((this.arrowFiredCounter + 1) / 2) * 5 * (1 - 2 * (this.arrowFiredCounter % 2));
      let projectileDirection = vec3_exports2.sub(
        vec3_exports2.create(),
        targetPos,
        this.physicsObj.transform.position
      );
      projectileDirection[1] = 0;
      vec3_exports2.normalize(projectileDirection, projectileDirection);
      vec3_exports2.rotateY(
        projectileDirection,
        projectileDirection,
        vec3_exports2.create(),
        rotationAmount * (Math.PI / 180)
      );
      this.game.getLevel().projectileHandler.createArrow(
        this,
        lifetime,
        damage,
        vec3_exports2.add(
          vec3_exports2.create(),
          vec3_exports2.fromValues(0, this.shootHeight, 0),
          vec3_exports2.add(
            vec3_exports2.create(),
            this.physicsObj.transform.position,
            projectileDirection
          )
        ),
        vec3_exports2.scale(vec3_exports2.create(), projectileDirection, speed),
        items
      );
      this.arrowFiredCounter++;
    }
    fireLightning(targetPos = vec3_exports2.create(), reach = 5, damage = 10, items = []) {
      const lightningLifetimeMS = 300;
      let lightningParticleSpawner = this.scene.addNewParticleSpawner(
        "CSS:rgb(255, 255, 255)",
        1e4
      );
      lightningParticleSpawner.endTexture = this.scene.renderer.textureStore.getTexture("CSS:rgb(104, 157, 255)");
      lightningParticleSpawner.lifeTime = lightningLifetimeMS / 1e3;
      lightningParticleSpawner.fadePerSecondSquared = 1 / Math.pow(lightningParticleSpawner.lifeTime, 2);
      lightningParticleSpawner.textureChangePerSecond = 1 / lightningParticleSpawner.lifeTime;
      lightningParticleSpawner.sizeChangePerSecond = -0.6;
      vec3_exports2.zero(lightningParticleSpawner.position);
      lightningParticleSpawner.randomSizeModifier = {
        sizeMin: 0.02,
        sizeMax: 0.1
      };
      let keyframes = [];
      let self2 = this;
      function splitLightning(startingPoint, direction, depth = 0) {
        if (depth > 4) {
          return;
        }
        let normalizedDirection = vec3_exports2.normalize(vec3_exports2.create(), direction);
        let ray = new Ray();
        ray.setStart(startingPoint);
        ray.setDir(normalizedDirection);
        let rayHit = self2.physicsScene.doRayCast(
          ray,
          true,
          [self2.physicsObj],
          reach
        );
        const charactersHit = [
          ...self2.game.getLevel().npcs,
          self2.game.player
        ].filter(
          (character) => character != self2 && character.physicsObj === rayHit.object
        );
        for (const character of charactersHit) {
          character.onHit(damage, items);
        }
        keyframes.push(startingPoint);
        let newStartingPoint = vec3_exports2.scaleAndAdd(
          vec3_exports2.create(),
          startingPoint,
          normalizedDirection,
          Math.min(rayHit.distance, reach) * 0.75
        );
        splitLightning(
          newStartingPoint,
          vec3_exports2.scaleAndAdd(
            vec3_exports2.create(),
            vec3_exports2.cross(
              vec3_exports2.create(),
              normalizedDirection,
              vec3_exports2.fromValues(0, 1, 0)
            ),
            normalizedDirection,
            Math.random() * 5
          ),
          depth + 1
        );
        keyframes.push(startingPoint);
        splitLightning(
          newStartingPoint,
          vec3_exports2.scaleAndAdd(
            vec3_exports2.create(),
            vec3_exports2.cross(
              vec3_exports2.create(),
              normalizedDirection,
              vec3_exports2.fromValues(0, -1, 0)
            ),
            normalizedDirection,
            Math.random() * 5
          ),
          depth + 1
        );
        keyframes.push(startingPoint);
      }
      let start = vec3_exports2.add(
        vec3_exports2.create(),
        this.physicsObj.transform.position,
        vec3_exports2.fromValues(0, this.shootHeight, 0)
      );
      let dir = vec3_exports2.sub(
        vec3_exports2.create(),
        targetPos,
        this.physicsObj.transform.position
      );
      dir[1] = 0;
      splitLightning(start, dir);
      lightningParticleSpawner.randomPositionModifier = {
        amplitudeMax: 0.1,
        keyframes
      };
      lightningParticleSpawner.keyframeDuplicationFactor = 1;
      let lightningPointLight = this.scene.addNewPointLight();
      vec3_exports2.set(lightningPointLight.colour, 1, 1, 1.5);
      lightningPointLight.position = start;
      vec3_exports2.zero(lightningPointLight.offset);
      lightningPointLight.castShadow = true;
      lightningParticleSpawner.attachedPointLight = lightningPointLight;
      setTimeout(() => {
        if (lightningParticleSpawner != void 0) {
          lightningParticleSpawner.fadeOut = true;
        }
        if (lightningPointLight != void 0) {
          this.scene.deletePointLight(lightningPointLight);
        }
      }, lightningLifetimeMS);
    }
    fireFlamethrower(dt, damagePerSecond = 40, items = []) {
      const coneDegrees = 25;
      const updateVelAndOffset = () => {
        if (this.flameThrowerParticleSpawner == void 0) {
          return;
        }
        const velocity = vec3_exports2.len(
          vec3_exports2.fromValues(this.forwardVector[0], 0, this.forwardVector[2])
        );
        this.flameThrowerParticleSpawner.randomStartVelModifier = {
          amplitudeMin: velocity + 30,
          amplitudeMax: velocity + 40
        };
        vec3_exports2.scaleAndAdd(
          this.flameThrowerParticleSpawner.offset,
          vec3_exports2.fromValues(0, this.shootHeight, 0),
          this.forwardVector,
          1.2
        );
      };
      if (this.flameThrowerParticleSpawner == void 0 || !this.flameThrowerParticleSpawner.update(
        0
      )) {
        this.flameThrowerParticleSpawner = this.scene.addNewParticleSpawner(
          "CSS:rgb(192, 255, 20)",
          8e3
        );
        this.flameThrowerParticleSpawner.endTexture = this.scene.renderer.textureStore.getTexture("CSS:rgb(255, 0, 0)");
        this.flameThrowerParticleSpawner.lifeTime = 0.4;
        this.flameThrowerParticleSpawner.fadePerSecondSquared = 1 / Math.pow(this.flameThrowerParticleSpawner.lifeTime, 2);
        this.flameThrowerParticleSpawner.textureChangePerSecond = 1 / this.flameThrowerParticleSpawner.lifeTime;
        this.flameThrowerParticleSpawner.sizeChangePerSecond = -0.6;
        this.flameThrowerParticleSpawner.position = this.physicsObj.transform.position;
        vec3_exports2.set(
          this.flameThrowerParticleSpawner.offset,
          0,
          this.shootHeight,
          0
        );
        this.flameThrowerParticleSpawner.randomSizeModifier = {
          sizeMin: 0.1,
          sizeMax: 0.5
        };
        this.flameThrowerParticleSpawner.randomStartVelModifier = {
          degreesMin: 0,
          degreesMax: coneDegrees,
          direction: this.forwardVector
        };
        this.flameThrowerParticleSpawner.randomAccelerationModifier = {
          amplitudeMax: 10
        };
        updateVelAndOffset();
        this.flameThrowerParticleSpawner.initAllParticles();
      }
      updateVelAndOffset();
      this.flameThrowerParticleSpawner.fadeOut = false;
      let self2 = this;
      const charactersHit = [
        ...this.game.getLevel().npcs,
        this.game.player
      ].filter((character) => {
        if (character == self2) {
          return false;
        }
        if (character.physicsObj == void 0) {
          return false;
        }
        let toCharacter = vec3_exports2.sub(
          vec3_exports2.create(),
          character.physicsObj.transform.position,
          self2.physicsObj.transform.position
        );
        toCharacter[1] = 0;
        return vec3_exports2.dot(
          self2.forwardVector,
          vec3_exports2.normalize(vec3_exports2.create(), toCharacter)
        ) > Math.cos(coneDegrees * (Math.PI / 180)) && vec3_exports2.len(toCharacter) < 9;
      });
      for (const character of charactersHit) {
        character.onHit(damagePerSecond * dt, items);
      }
      setTimeout(() => {
        if (this.flameThrowerParticleSpawner != void 0) {
          this.flameThrowerParticleSpawner.fadeOut = true;
        }
      }, 0.1);
    }
    fireCross(targetPos = vec3_exports2.create()) {
      let explosionParticleSpawner = this.scene.addNewParticleSpawner(
        "CSS:rgb(192, 255, 20)",
        2e3
      );
      explosionParticleSpawner.endTexture = this.scene.renderer.textureStore.getTexture("CSS:rgb(255, 0, 0)");
      explosionParticleSpawner.lifeTime = 0.4;
      explosionParticleSpawner.fadePerSecondSquared = 1 / Math.pow(explosionParticleSpawner.lifeTime, 2);
      explosionParticleSpawner.textureChangePerSecond = 1 / explosionParticleSpawner.lifeTime;
      explosionParticleSpawner.sizeChangePerSecond = -0.6;
      vec3_exports2.copy(explosionParticleSpawner.position, targetPos);
      explosionParticleSpawner.randomSizeModifier = {
        sizeMin: 0.1,
        sizeMax: 0.5
      };
      explosionParticleSpawner.randomStartVelModifier = {
        amplitudeMax: 40,
        degreesMax: 10
      };
      explosionParticleSpawner.randomAccelerationModifier = {
        amplitudeMax: 10,
        degreesMax: 90
      };
      explosionParticleSpawner.randomPositionModifier = {
        amplitudeMax: 0.3,
        keyframes: [
          vec3_exports2.fromValues(4, 0, 0),
          vec3_exports2.fromValues(0, 0, 0),
          vec3_exports2.fromValues(-4, 0, 0),
          vec3_exports2.fromValues(0, 0, 0),
          vec3_exports2.fromValues(0, 0, 4),
          vec3_exports2.fromValues(0, 0, 0),
          vec3_exports2.fromValues(0, 0, -4)
        ]
      };
      explosionParticleSpawner.keyframeDuplicationFactor = 10;
      explosionParticleSpawner.initAllParticles();
      let explosionPointLight = this.scene.addNewPointLight();
      vec3_exports2.set(explosionPointLight.colour, 220 / 255, 150 / 255, 20 / 255);
      explosionPointLight.position = explosionParticleSpawner.position;
      vec3_exports2.set(explosionPointLight.offset, 0, 0.5, 0);
      explosionPointLight.constant = 0.3;
      explosionPointLight.quadratic = 0.15;
      setTimeout(() => {
        if (explosionParticleSpawner != void 0) {
          explosionParticleSpawner.fadeOut = true;
        }
        if (explosionPointLight != void 0) {
          this.scene.deletePointLight(explosionPointLight);
        }
      }, 1e3);
    }
    meleeAttack(targetPos = vec3_exports2.create(), range = 3, damage = 10, items = []) {
      const meleeConeDegrees = 90;
      let attackDirection = vec3_exports2.sub(
        vec3_exports2.create(),
        targetPos,
        this.physicsObj.transform.position
      );
      attackDirection[1] = 0;
      vec3_exports2.normalize(attackDirection, attackDirection);
      this.meleeParticleSpawner = this.scene.addNewParticleSpawner(
        "CSS:rgb(170, 170, 170)",
        500
      );
      this.meleeParticleSpawner.endTexture = this.scene.renderer.textureStore.getTexture("CSS:rgb(41, 41, 41)");
      this.meleeParticleSpawner.lifeTime = 0.2;
      this.meleeParticleSpawner.fadePerSecondSquared = 1 / Math.pow(this.meleeParticleSpawner.lifeTime, 2);
      this.meleeParticleSpawner.textureChangePerSecond = 1 / this.meleeParticleSpawner.lifeTime;
      this.meleeParticleSpawner.sizeChangePerSecond = -0.6;
      this.meleeParticleSpawner.position = this.physicsObj.transform.position;
      vec3_exports2.set(this.meleeParticleSpawner.offset, 0, this.shootHeight, 0);
      this.meleeParticleSpawner.randomSizeModifier = {
        sizeMin: 0.1,
        sizeMax: 0.5
      };
      let keyframes = [];
      for (let i = 0; i < meleeConeDegrees; i++) {
        let coneDegreeVec = vec3_exports2.rotateY(
          vec3_exports2.create(),
          attackDirection,
          vec3_exports2.create(),
          (i - meleeConeDegrees * 0.5) * (Math.PI / 180)
        );
        keyframes.push(vec3_exports2.scale(vec3_exports2.create(), coneDegreeVec, range * 0.3));
        keyframes.push(vec3_exports2.scale(vec3_exports2.create(), coneDegreeVec, range * 0.8));
      }
      this.meleeParticleSpawner.randomPositionModifier = {
        amplitudeMax: 0,
        amplitudeMin: 0,
        keyframes
      };
      this.meleeParticleSpawner.updateOnce = true;
      let self2 = this;
      const charactersHit = [
        ...this.game.getLevel().npcs,
        this.game.player
      ].filter((character) => {
        if (character == self2) {
          return false;
        }
        if (character.physicsObj == void 0) {
          return false;
        }
        let toCharacter = vec3_exports2.sub(
          vec3_exports2.create(),
          character.physicsObj.transform.position,
          self2.physicsObj.transform.position
        );
        toCharacter[1] = 0;
        return vec3_exports2.len(toCharacter) < range && vec3_exports2.dot(attackDirection, vec3_exports2.normalize(vec3_exports2.create(), toCharacter)) > Math.cos(meleeConeDegrees * (Math.PI / 180)) && vec3_exports2.len(toCharacter) < 9;
      });
      for (const character of charactersHit) {
        character.onHit(damage, items);
      }
    }
    walkTowardsTargetUpdate(dt) {
      if (this.physicsObj == void 0) {
        return;
      }
      if (this.targetPosition != void 0) {
        let towardsTargetVector = vec3_exports2.sub(
          vec3_exports2.create(),
          this.targetPosition,
          this.physicsObj.transform.position
        );
        towardsTargetVector[1] = 0;
        let distance6 = vec3_exports2.len(towardsTargetVector);
        vec3_exports2.normalize(towardsTargetVector, towardsTargetVector);
        vec3_exports2.scaleAndAdd(
          this.physicsObj.force,
          this.physicsObj.force,
          towardsTargetVector,
          1e3 * Math.min(distance6, 8)
        );
        if (distance6 > 0.5) {
          quat_exports.fromEuler(
            this.physicsObj.transform.rotation,
            0,
            Math.atan2(towardsTargetVector[0], towardsTargetVector[2]) * 180 / Math.PI,
            0
          );
          vec3_exports2.copy(this.forwardVector, towardsTargetVector);
        }
      }
      if (this.physicsObj.transform.position[1] < -0.5) {
        this.physicsObj.transform.position[1] = -0.3;
      }
    }
    characterUpdate(dt) {
      if (this.flameThrowerParticleSpawner != void 0 && this.flameThrowerParticleSpawner.update(0)) {
        if (this.flameThrowerPointLight == void 0) {
          this.flameThrowerPointLight = this.scene.addNewPointLight();
          this.flameThrowerPointLight.setShadowBufferResolution(501);
          this.flameThrowerPointLight.position = this.physicsObj.transform.position;
          vec3_exports2.scale(this.flameThrowerPointLight.offset, this.forwardVector, 1.2);
          this.flameThrowerPointLight.offset[1] += 1.5;
          vec3_exports2.set(this.flameThrowerPointLight.colour, 1.2, 0.7, 0.25);
          this.flameThrowerPointLight.linear = 0.05;
          this.flameThrowerPointLight.constant = 0.23;
          this.flameThrowerPointLight.quadratic = 0.02;
          this.flameThrowerPointLight.castShadow = true;
        }
        if (this.flameThrowerParticleSpawner.fadeOut) {
          this.flameThrowerPointLight.quadratic += 0.65 * dt;
        } else {
          this.flameThrowerPointLight.quadratic = 0.02;
        }
        if (this.torchOffsetLerp == void 0 || this.torchOffsetLerp.update(dt, this.flameThrowerPointLight.offset)) {
          let lerpEnd = vec3_exports2.create();
          vec3_exports2.transformQuat(
            lerpEnd,
            this.forwardVector,
            quat_exports.setAxisAngle(
              quat_exports.create(),
              vec3_exports2.random(vec3_exports2.create(), 1),
              Math.PI / 180 * (Math.random() * (this.flameThrowerParticleSpawner.randomStartVelModifier.degreesMax - this.flameThrowerParticleSpawner.randomStartVelModifier.degreesMin) + this.flameThrowerParticleSpawner.randomStartVelModifier.degreesMin)
            )
          );
          vec3_exports2.scale(lerpEnd, lerpEnd, Math.random() * (1.2 * 2) + 1.2 * 2);
          lerpEnd[1] = Math.max(lerpEnd[1], 1.5 * 0.5);
          this.torchOffsetLerp = new Vec3Lerp(
            0.075,
            this.flameThrowerPointLight.offset,
            lerpEnd
          );
        }
      } else {
        this.torchOffsetLerp = null;
        this.scene.deletePointLight(this.flameThrowerPointLight);
        this.flameThrowerPointLight = null;
      }
      this.walkTowardsTargetUpdate(dt);
      this.arrowFiredCounter = 0;
    }
    preRenderingUpdate(dt, camera) {
      let animationIndex = 0;
      if (this.physicsObj != void 0) {
        if (vec3_exports2.len(this.physicsObj.velocity) < 0.4) {
          animationIndex = this.idleAnimationIndex;
        } else if (vec3_exports2.len(this.physicsObj.velocity) < 5) {
          animationIndex = this.walkAnimationIndex;
        } else {
          animationIndex = this.runAnimationIndex;
        }
      }
      if (this.animatedGB != void 0) {
        this.animatedGB.animate(
          animationIndex,
          dt,
          this.animationOriginNode,
          vec3_exports2.fromValues(0, 0, 1)
        );
      }
      this.hp.updateHealthBarPosition(camera, this.physicsObj);
    }
    x() {
      if (this.physicsObj != void 0) {
        return this.physicsObj.transform.position[0];
      }
      return 0;
    }
    y() {
      if (this.physicsObj != void 0) {
        return this.physicsObj.transform.position[2];
      }
      return 0;
    }
    z() {
      if (this.physicsObj != void 0) {
        return this.physicsObj.transform.position[1];
      }
      return 0;
    }
  };

  // src/Objects/NPC.ts
  var NPC = class extends Character {
    map = null;
    path = [];
    static = false;
    state = 0 /* IDLE */;
    aggroRange = 10;
    aggroOverRangeDefault = 30;
    aggroOverRangeMin = 5;
    aggroOverRangeMax = 50;
    aggroOverRange = this.aggroOverRangeDefault;
    attackRange = 10;
    attackDamage = 5;
    attackCooldown = 1;
    attackTimer = 0;
    speed = 8;
    id;
    type = 0 /* BASIC_NPC */;
    randString = "";
    attack;
    constructor(game2, scene, physicsScene, spawnRoom, map, staticNpc, id) {
      super(game2, scene, physicsScene, spawnRoom);
      this.map = map;
      this.static = staticNpc;
      this.id = id;
      if (!staticNpc) {
        let start = vec2_exports.fromValues(spawnRoom[0] * 2 + 1, spawnRoom[1] * 2 + 1);
        this.path = map.findPath(start, map.getRandomAccessibleRoomCoords());
        this.targetPosition = map.getRoomCenterWorldPos(start);
      }
    }
    setMaxHealth(maxHealth) {
      this.hp.setMaxHp(maxHealth);
      this.hp.setHp(maxHealth);
    }
    fireProjectile(speed, lifetime, damage, targetPos, particleTexturePath, colour) {
      super.fireProjectile(
        speed,
        lifetime,
        damage,
        targetPos ? targetPos : this.game.player.physicsObj.transform.position,
        particleTexturePath,
        colour
      );
    }
    fireMeteor(damage, targetPos, particleTexturePath, colour) {
      super.fireMeteor(
        damage,
        targetPos ? targetPos : this.game.player.physicsObj.transform.position,
        particleTexturePath,
        colour
      );
    }
    fireArrow(speed, lifetime, damage, targetPos) {
      super.fireArrow(
        speed,
        lifetime,
        damage,
        targetPos ? targetPos : this.game.player.physicsObj.transform.position
      );
    }
    fireLightning(targetPos, reach, damage) {
      super.fireLightning(
        targetPos ? targetPos : this.game.player.physicsObj.transform.position,
        reach,
        damage
      );
    }
    meleeAttack(targetPos, range = 3, damage = 10) {
      super.meleeAttack(
        targetPos ? targetPos : this.game.player.physicsObj.transform.position,
        range,
        damage
      );
    }
    setAggroState(aggroState) {
      switch (aggroState) {
        case 0 /* IDLE */:
          this.state = 0 /* IDLE */;
          this.targetPosition = null;
          this.path = [];
          break;
        case 1 /* AGGRO */:
          this.state = 1 /* AGGRO */;
          this.path = [];
          break;
        default:
          this.state = 0 /* IDLE */;
          this.targetPosition = null;
          this.path = [];
          break;
      }
    }
    update(dt) {
      this.attackTimer -= dt;
      if (this.physicsObj != void 0 && this.game.player.physicsObj != void 0) {
        switch (this.state) {
          case 0 /* IDLE */:
            this.heal(5 * dt);
            this.aggroOverRange = this.aggroOverRangeDefault;
            if (!this.static && (this.targetPosition == void 0 || vec3_exports.distance(
              this.physicsObj.transform.position,
              this.targetPosition
            ) < 3.5)) {
              if (this.path && this.path.length > 0) {
                this.targetPosition = this.map.getRoomCenterWorldPos(
                  this.path[0]
                );
                this.path.splice(0, 1);
              } else {
                let newTarget = this.map.getRandomAccessibleRoomCoords();
                this.path = this.map.findPath(
                  this.map.getRoomCoordsFromWorldPos(
                    this.physicsObj.transform.position
                  ),
                  newTarget
                );
              }
            }
            if (!this.static) {
              let ray = new Ray();
              const right = vec3_exports.cross(
                vec3_exports.create(),
                this.forwardVector,
                vec3_exports.fromValues(0, 1, 0)
              );
              let start = vec3_exports.add(
                vec3_exports.create(),
                this.physicsObj.transform.position,
                vec3_exports.fromValues(0, 1, 0)
              );
              vec3_exports.scaleAndAdd(start, start, right, -this.characterWidth * 0.3);
              ray.setStartAndDir(start, this.forwardVector);
              let collisionRisk = this.game.getLevel().physicsScene.doRayCast(ray, true, [this.physicsObj], 4);
              if (collisionRisk.object != void 0) {
                vec3_exports.scaleAndAdd(
                  this.physicsObj.impulse,
                  this.physicsObj.impulse,
                  right,
                  (4 - collisionRisk.distance) * 0.4
                );
              }
            }
            if (vec3_exports.distance(
              this.physicsObj.transform.position,
              this.game.player.physicsObj.transform.position
            ) < this.aggroRange) {
              ProcessEvent({
                type: 10 /* ENEMY_AGGRO */,
                payload: {
                  npcId: this.id,
                  aggroState: 1 /* AGGRO */,
                  npcPosition: [...this.physicsObj.transform.position]
                }
              });
              break;
            }
            break;
          case 1 /* AGGRO */:
            const distToPlayer = vec3_exports.distance(
              this.physicsObj.transform.position,
              this.game.player.physicsObj.transform.position
            );
            this.aggroOverRange = Math.max(
              this.aggroOverRange - 2 * dt,
              this.aggroOverRangeMin
            );
            if (this.attackTimer <= 0 && distToPlayer < this.attackRange) {
              ProcessEvent({
                type: 11 /* ENEMY_ATTACK */,
                payload: {
                  npcId: this.id,
                  npcPosition: [...this.physicsObj.transform.position]
                }
              });
              this.attackTimer = this.attackCooldown;
            }
            if (distToPlayer < 1.5) {
              this.targetPosition = null;
            } else if (distToPlayer < 5) {
              this.targetPosition = this.game.player.physicsObj.transform.position;
            } else {
              const path = this.map.findPath(
                this.map.getRoomCoordsFromWorldPos(
                  this.physicsObj.transform.position
                ),
                this.map.getRoomCoordsFromWorldPos(
                  this.game.player.physicsObj.transform.position
                )
              );
              if (path && path.length > 1) {
                this.targetPosition = this.map.getRoomCenterWorldPos(path[1]);
                if (vec3_exports.distance(
                  this.physicsObj.transform.position,
                  this.targetPosition
                ) < 3.5) {
                  this.targetPosition = this.map.getRoomCenterWorldPos(path[2]);
                }
              } else {
                this.targetPosition = this.game.player.physicsObj.transform.position;
              }
            }
            if (distToPlayer > this.aggroOverRange) {
              ProcessEvent({
                type: 10 /* ENEMY_AGGRO */,
                payload: {
                  npcId: this.id,
                  aggroState: 0 /* IDLE */,
                  npcPosition: [...this.physicsObj.transform.position]
                }
              });
            }
            break;
          default:
            ProcessEvent({
              type: 10 /* ENEMY_AGGRO */,
              payload: {
                npcId: this.id,
                aggroState: 0 /* IDLE */,
                npcPosition: [...this.physicsObj.transform.position]
              }
            });
            break;
        }
      }
      this.characterUpdate(dt);
    }
    onHit(damage, items) {
      if (this.isDestroyed()) {
        return;
      }
      ProcessEvent({
        type: 10 /* ENEMY_AGGRO */,
        payload: {
          aggroState: 1 /* AGGRO */,
          npcId: this.id,
          npcPosition: [...this.physicsObj.transform.position]
        }
      });
      this.aggroOverRange = Math.min(
        this.aggroOverRange * 1.5,
        this.aggroOverRangeMax
      );
      let itemIndices = [];
      for (const item of items) {
        const index = currentInventory.items.findIndex((value) => value === item);
        if (index >= 0) {
          itemIndices.push(index);
        }
      }
      ProcessEvent({
        type: 8 /* HIT_ENEMY */,
        payload: {
          damage,
          itemIds: itemIndices,
          npcId: this.id,
          npcPosition: [...this.physicsObj.transform.position]
        }
      });
    }
    onDeath(items) {
      if (this.isDestroyed()) {
        return;
      }
      super.onDeath(items);
      if (this.physicsObj && this.game.getLevel().itemHandler) {
        const lootItems = LootGenerator.generateLoot(this);
        lootItems.forEach((itemSpec, index) => {
          const offsetX = (Math.random() - 0.5) * 4;
          const offsetZ = (Math.random() - 0.5) * 4;
          const dropPosition = vec3_exports.fromValues(
            this.physicsObj.transform.position[0] + offsetX,
            this.physicsObj.transform.position[1] + 0.5,
            this.physicsObj.transform.position[2] + offsetZ
          );
          this.game.getLevel().itemHandler.dropItem(itemSpec, dropPosition);
        });
      }
      this.destroy();
    }
  };
  var NPCModels = /* @__PURE__ */ new Map([
    [
      0 /* FISH */,
      {
        meshPath: "Assets/gltf/NPCS/Fish.glb",
        diffuseTexturePath: "CSS:rgb(255, 0, 0)",
        specularTexturePath: "CSS:rgb(0,0,0)",
        idleAnimationIndex: 3,
        walkAnimationIndex: 10,
        runAnimationIndex: 9
      }
    ],
    [
      1 /* SCULL */,
      {
        meshPath: "Assets/gltf/NPCS/Ghost Skull.glb",
        diffuseTexturePath: "CSS:rgb(255, 0, 0)",
        specularTexturePath: "CSS:rgb(0,0,0)",
        idleAnimationIndex: 5,
        walkAnimationIndex: 2,
        runAnimationIndex: 1
      }
    ],
    [
      2 /* FROG */,
      {
        meshPath: "Assets/gltf/NPCS/Frog.glb",
        diffuseTexturePath: "CSS:rgb(255, 0, 0)",
        specularTexturePath: "CSS:rgb(0,0,0)",
        idleAnimationIndex: 3,
        walkAnimationIndex: 10,
        runAnimationIndex: 9
      }
    ],
    [
      3 /* SKELETON */,
      {
        meshPath: "Assets/gltf/NPCS/Skeleton.glb",
        diffuseTexturePath: "Atlas_Pirate.png",
        // Loaded from glb file
        specularTexturePath: "CSS:rgb(0,0,0)",
        useColoursFromGltfFileIfExists: false,
        idleAnimationIndex: 14,
        walkAnimationIndex: 12,
        runAnimationIndex: 10
      }
    ],
    [
      4 /* DEMON */,
      {
        meshPath: "Assets/gltf/NPCS/Demon.glb",
        diffuseTexturePath: "CSS:rgb(255,0,0)",
        specularTexturePath: "CSS:rgb(0,0,0)",
        idleAnimationIndex: 3,
        walkAnimationIndex: 10,
        runAnimationIndex: 9
      }
    ]
  ]);
  var NPCList = [
    {
      modelDescriptor: NPCModels.get(0 /* FISH */),
      attackRange: 10,
      attackDamage: 5,
      movementSpeed: 4,
      health: 50,
      attack: function(damage, dt) {
        this.fireMeteor(damage);
      },
      attackCooldown: 1,
      npcType: 0 /* BASIC_NPC */
    },
    {
      modelDescriptor: NPCModels.get(0 /* FISH */),
      attackRange: 15,
      attackDamage: 20,
      movementSpeed: 8,
      health: 100,
      attack: function(damage, dt) {
        this.fireMeteor(damage);
      },
      attackCooldown: 1,
      npcType: 1 /* ELITE_NPC */
    },
    {
      modelDescriptor: NPCModels.get(0 /* FISH */),
      attackRange: 15,
      attackDamage: 20,
      movementSpeed: 9,
      health: 150,
      attack: function(damage, dt) {
        this.fireMeteor(damage);
      },
      attackCooldown: 0.3,
      npcType: 2 /* BOSS_NPC */
    },
    {
      modelDescriptor: NPCModels.get(1 /* SCULL */),
      attackRange: 5,
      attackDamage: 5,
      movementSpeed: 12,
      health: 30,
      attack: function(damage, dt) {
        this.fireFlamethrower(dt, damage);
      },
      attackCooldown: 0,
      npcType: 0 /* BASIC_NPC */
    },
    {
      modelDescriptor: NPCModels.get(1 /* SCULL */),
      attackRange: 8,
      attackDamage: 40,
      movementSpeed: 15,
      health: 100,
      attack: function(damage, dt) {
        this.fireFlamethrower(dt, damage);
      },
      attackCooldown: 0,
      npcType: 2 /* BOSS_NPC */
    },
    {
      modelDescriptor: NPCModels.get(2 /* FROG */),
      attackRange: 10,
      attackDamage: 5,
      health: 150,
      attack: function(damage, dt) {
        this.fireProjectile(10, 3, damage);
      },
      attackCooldown: 1,
      npcType: 0 /* BASIC_NPC */
    },
    {
      modelDescriptor: NPCModels.get(2 /* FROG */),
      attackRange: 15,
      attackDamage: 15,
      health: 200,
      attack: function(damage, dt) {
        this.fireProjectile(11, 4, damage);
      },
      attackCooldown: 1,
      npcType: 1 /* ELITE_NPC */
    },
    {
      modelDescriptor: NPCModels.get(2 /* FROG */),
      attackRange: 15,
      attackDamage: 40,
      health: 200,
      attack: function(damage, dt) {
        this.fireProjectile(15, 4, damage);
      },
      attackCooldown: 0.4,
      npcType: 2 /* BOSS_NPC */
    },
    {
      modelDescriptor: NPCModels.get(3 /* SKELETON */),
      attackRange: 3,
      attackDamage: 5,
      health: 120,
      attack: function(damage, dt) {
        this.meleeAttack(null, 3, damage);
      },
      attackCooldown: 1,
      npcType: 0 /* BASIC_NPC */
    },
    {
      modelDescriptor: NPCModels.get(3 /* SKELETON */),
      attackRange: 7,
      attackDamage: 10,
      health: 160,
      attack: function(damage, dt) {
        this.fireArrow(40, 1, damage);
      },
      attackCooldown: 1,
      npcType: 1 /* ELITE_NPC */
    },
    {
      modelDescriptor: NPCModels.get(3 /* SKELETON */),
      attackRange: 10,
      attackDamage: 50,
      movementSpeed: 9,
      health: 160,
      attack: function(damage, dt) {
        this.meleeAttack(null, 10, damage);
      },
      attackCooldown: 1.5,
      npcType: 2 /* BOSS_NPC */
    },
    {
      modelDescriptor: NPCModels.get(4 /* DEMON */),
      attackRange: 12,
      attackDamage: 25,
      movementSpeed: 5,
      health: 200,
      attack: function(damage, dt) {
        this.fireFlamethrower(dt, damage);
      },
      attackCooldown: 0,
      npcType: 2 /* BOSS_NPC */
    }
  ];

  // src/Objects/Player.ts
  var torchBaseLight = vec3_exports.fromValues(1.2, 0.7, 0.25);
  var torchBaseDistance = 1.2;
  var Player = class extends Character {
    idleAnimationIndex = 9;
    walkAnimationIndex = 22;
    runAnimationIndex = 16;
    torchLight = null;
    torchParticleSpawner = null;
    healKeyPressed = false;
    characterScale = 1.5;
    // HoodedAdventurer.glb
    torchHeight = 1.5;
    torchDistance = torchBaseDistance;
    respawnInactiveTimer = 1;
    targetDirection = vec3_exports.fromValues(1, 0, 0);
    aimPosition = vec3_exports.fromValues(0, 0, 0);
    constructor(game2, scene, physicsScene, playerSpawnRoom) {
      super(game2, scene, physicsScene, playerSpawnRoom, game2.player?.hp);
      this.createAnimatedBundleAndPhysicsObject(
        "Assets/gltf/NPCS/HoodedAdventurer.glb",
        "CSS:rgb(0, 0, 255)",
        "CSS:rgb(0,0,0)"
      );
      this.animatedGB.emissionColor = vec3_exports.fromValues(0.1, 0.1, 0.1);
      this.torchLight = scene.addNewPointLight();
      this.torchLight.setShadowBufferResolution(501);
      this.torchLight.position = this.physicsObj.transform.position;
      vec3_exports.set(this.torchLight.offset, 0, this.torchHeight, 1.2);
      vec3_exports.copy(this.torchLight.colour, torchBaseLight);
      this.torchLight.linear = 0.03;
      this.torchLight.constant = 0.45;
      this.torchLight.quadratic = 0.05;
      this.torchLight.castShadow = true;
      this.torchParticleSpawner = scene.addNewParticleSpawner(
        "CSS:rgb(198, 165, 0)",
        // "CSS:rgb(255,255,255)",
        50
      );
      this.torchParticleSpawner.endTexture = scene.renderer.textureStore.getTexture("CSS:rgb(175, 83, 83)");
      this.torchParticleSpawner.lifeTime = 0.5;
      this.torchParticleSpawner.fadePerSecond = 2 / this.torchParticleSpawner.lifeTime;
      this.torchParticleSpawner.textureChangePerSecond = 2 / this.torchParticleSpawner.lifeTime;
      this.torchParticleSpawner.position = this.torchLight.position;
      this.torchParticleSpawner.sizeChangePerSecond = 0.12;
      this.torchParticleSpawner.offset = this.torchLight.offset;
      this.torchParticleSpawner.randomPositionModifier = {
        amplitudeMax: 0.1,
        amplitudeMin: 0
      };
      this.torchParticleSpawner.randomSizeModifier = {
        sizeMin: 0.06,
        sizeMax: 0.3
      };
      this.torchParticleSpawner.randomStartVelModifier = {
        degreesMax: 0,
        amplitudeMax: 15
      };
      this.torchParticleSpawner.randomAccelerationModifier = {
        degreesMax: 10,
        amplitudeMax: 5
      };
      this.torchParticleSpawner.initAllParticles();
    }
    fireProjectile(speed, lifetime, damage, targetPos, particleTexturePath, colour, items) {
      if (this.aimPosition == void 0) {
        return;
      }
      super.fireProjectile(
        speed,
        lifetime,
        damage,
        this.aimPosition,
        particleTexturePath,
        colour,
        items
      );
    }
    fireMeteor(damage, targetPos, particleTexturePath, colour, items) {
      if (this.aimPosition == void 0) {
        return;
      }
      super.fireMeteor(
        damage,
        this.aimPosition,
        particleTexturePath,
        colour,
        items
      );
    }
    fireArrow(speed, lifetime, damage, targetPos, items) {
      if (this.aimPosition == void 0) {
        return;
      }
      super.fireArrow(speed, lifetime, damage, this.aimPosition, items);
    }
    fireLightning(targetPos, reach, damage, items) {
      if (this.aimPosition == void 0) {
        return;
      }
      super.fireLightning(this.aimPosition, reach, damage, items);
    }
    fireCross(targetPos) {
      if (this.aimPosition == void 0) {
        return;
      }
      super.fireCross(this.aimPosition);
    }
    meleeAttack(targetPos, range = 3, damage = 10, items = []) {
      if (this.aimPosition == void 0) {
        return;
      }
      super.meleeAttack(this.aimPosition, range, damage, items);
    }
    update(dt) {
      if (this.aimPosition != void 0 && this.physicsObj != void 0) {
        vec3_exports.sub(
          this.targetDirection,
          this.aimPosition,
          this.physicsObj.transform.position
        );
        this.targetDirection[1] = 0;
        if (vec3_exports.sqrLen(this.targetDirection) > 1e-6) {
          vec3_exports.normalize(this.targetDirection, this.targetDirection);
        }
      }
      if (this.respawnInactiveTimer > 0) {
        this.respawnInactiveTimer -= dt;
        return;
      }
      if (Input.mouseRightClicked) {
        if (this.aimPosition != void 0) {
          ProcessEvent({
            type: 6 /* MOVE_INTENT */,
            payload: { target: [...this.aimPosition.values()] }
          });
        }
      }
      if (Input.keys["H"]) {
        if (!this.healKeyPressed) {
          this.heal(25);
          this.healKeyPressed = true;
        }
      } else {
        this.healKeyPressed = false;
      }
      if (this.torchLight != void 0) {
        vec3_exports.scaleAndAdd(
          this.torchLight.offset,
          vec3_exports.fromValues(0, this.torchHeight, 0),
          this.forwardVector,
          this.torchDistance
        );
      }
      this.characterUpdate(dt);
    }
    onHit(damage, items) {
      ProcessEvent({
        type: 9 /* HIT_PLAYER */,
        payload: { damage }
      });
    }
  };

  // src/Objects/ProjectileHandler.ts
  var Projectile = class {
    owner;
    damage = 10;
    items = [];
    lifetime = 0;
    duration = 0;
    graphicsBundle = null;
    particleSpawner = null;
    physicsObject = null;
    pointLight = null;
    destroying = false;
    constructor(owner, scene, physicScene, lifetime, damage, startPosition, velocity, particleTexturePath, lightColour, items) {
      let self2 = this;
      this.items = this.items.concat(items);
      this.owner = owner;
      this.lifetime = lifetime;
      this.damage = damage;
      this.physicsObject = physicScene.addNewPhysicsObject();
      vec3_exports.copy(this.physicsObject.transform.position, startPosition);
      vec3_exports.copy(this.physicsObject.velocity, velocity);
      this.physicsObject.frictionCoefficient = 0;
      this.physicsObject.mass = 1e-3;
      this.physicsObject.collisionCoefficient = 0.7;
      this.physicsObject.ignoreGravity = true;
      this.particleSpawner = scene.addNewParticleSpawner(
        particleTexturePath,
        300
      );
      this.particleSpawner.endTexture = scene.renderer.textureStore.getTexture(
        "CSS:rgb(109, 109, 109)"
      );
      this.particleSpawner.lifeTime = 0.25;
      this.particleSpawner.fadePerSecond = 1.6 / this.particleSpawner.lifeTime;
      this.particleSpawner.textureChangePerSecond = 2 / this.particleSpawner.lifeTime;
      this.particleSpawner.position = this.physicsObject.transform.position;
      this.particleSpawner.sizeChangePerSecond = 0.7;
      this.particleSpawner.offset = vec3_exports.fromValues(0.2, 0, 0);
      vec3_exports.rotateY(
        this.particleSpawner.offset,
        this.particleSpawner.offset,
        vec3_exports.create(),
        Math.random() * 6.28
      );
      this.particleSpawner.randomPositionModifier = {
        amplitudeMax: 0.1
      };
      this.particleSpawner.randomSizeModifier = {
        sizeMin: 0.1,
        sizeMax: 0.5
      };
      this.particleSpawner.randomStartVelModifier = {
        amplitudeMax: 2
      };
      this.particleSpawner.randomAccelerationModifier = {
        amplitudeMax: 2
      };
      this.particleSpawner.initAllParticles();
      this.pointLight = scene.addNewPointLight();
      if (this.pointLight == void 0) {
        return;
      }
      this.pointLight.setShadowBufferResolution(201);
      this.pointLight.position = this.physicsObject.transform.position;
      this.pointLight.offset = this.particleSpawner.offset;
      vec3_exports.copy(this.pointLight.colour, lightColour);
      this.pointLight.linear = 0.2;
      this.pointLight.constant = 0.3;
      this.pointLight.castShadow = true;
    }
    destroy(scene, physicsScene) {
      this.destroying = true;
      if (this.graphicsBundle != void 0) {
        scene.deleteGraphicsBundle(this.graphicsBundle);
      }
      if (this.physicsObject != void 0) {
        physicsScene.removePhysicsObject(this.physicsObject);
      }
      if (this.particleSpawner != void 0) {
        this.particleSpawner.fadeOut = true;
      }
      if (this.pointLight != void 0) {
        scene.deletePointLight(this.pointLight);
      }
      if (this.physicsObject != void 0 && this.physicsObject.boundingBox != void 0) {
        scene.deleteShape(this.physicsObject.boundingBox);
      }
      let hitParticleSpawner = scene.addNewParticleSpawner(
        "CSS:rgb(109, 109, 109)",
        this.particleSpawner.getNumberOfParticles()
      );
      hitParticleSpawner.startTexture = this.particleSpawner.startTexture;
      hitParticleSpawner.endTexture = this.particleSpawner.endTexture;
      hitParticleSpawner.lifeTime = 0.3;
      hitParticleSpawner.fadePerSecond = 1.3 / hitParticleSpawner.lifeTime;
      hitParticleSpawner.textureChangePerSecond = 1 / hitParticleSpawner.lifeTime;
      hitParticleSpawner.position = this.physicsObject.transform.position;
      hitParticleSpawner.sizeChangePerSecond = 0.2;
      hitParticleSpawner.randomPositionModifier = {
        amplitudeMax: 0.5
      };
      hitParticleSpawner.randomSizeModifier = {
        sizeMin: 0.05,
        sizeMax: 0.2
      };
      hitParticleSpawner.randomStartVelModifier = {
        direction: vec3_exports.fromValues(0, 1, 0),
        amplitudeMax: 25,
        degreesMax: 90
      };
      hitParticleSpawner.randomAccelerationModifier = {
        boxMin: vec3_exports.fromValues(0, -9.8, 0),
        boxMax: vec3_exports.fromValues(0, -9, 0)
      };
      hitParticleSpawner.initAllParticles();
      hitParticleSpawner.fadeOut = true;
    }
    combine(scene, physicsScene, otherProjectile) {
      vec3_exports.add(
        this.physicsObject.transform.scale,
        this.physicsObject.transform.scale,
        otherProjectile.physicsObject.transform.scale
      );
      vec3_exports.scale(
        this.physicsObject.transform.scale,
        this.physicsObject.transform.scale,
        0.6
      );
      if (this.pointLight != void 0) {
        this.pointLight.castShadow = true;
        this.pointLight.constant *= 0.9;
        this.pointLight.quadratic *= 0.9;
      }
      vec3_exports.add(
        this.physicsObject.transform.position,
        this.physicsObject.transform.position,
        otherProjectile.physicsObject.transform.position
      );
      vec3_exports.scale(
        this.physicsObject.transform.position,
        this.physicsObject.transform.position,
        0.5
      );
      vec3_exports.add(
        this.physicsObject.velocity,
        this.physicsObject.velocity,
        otherProjectile.physicsObject.velocity
      );
      vec3_exports.scale(this.physicsObject.velocity, this.physicsObject.velocity, 0.5);
      this.lifetime = (this.lifetime + otherProjectile.lifetime) * 0.8;
      this.duration = (this.duration + otherProjectile.duration) * 0.8;
      this.items = this.items.concat(otherProjectile.items);
      this.particleSpawner.randomPositionModifier.amplitudeMax += otherProjectile.particleSpawner.randomPositionModifier.amplitudeMax;
      this.particleSpawner.randomAccelerationModifier.amplitudeMax *= 0.9;
      otherProjectile.destroy(scene, physicsScene);
    }
  };
  var CirclingProjectile = class extends Projectile {
    offset = vec3_exports.create();
    parent = null;
    orbitalSpeed = 3;
    constructor(owner, scene, physicScene, lifetime, damage, parentTransform, particleTexturePath, lightColour, items) {
      super(
        owner,
        scene,
        physicScene,
        lifetime,
        damage,
        vec3_exports.create(),
        vec3_exports.create(),
        particleTexturePath,
        lightColour,
        items
      );
      this.parent = parentTransform;
      this.physicsObject.isImmovable = true;
      this.physicsObject.isCollidable = false;
      vec3_exports.scale(this.offset, this.particleSpawner.offset, 10);
      vec3_exports.zero(this.particleSpawner.offset);
      vec3_exports.add(
        this.physicsObject.transform.position,
        this.parent.position,
        this.offset
      );
      this.particleSpawner.position = this.physicsObject.transform.position;
      this.particleSpawner.endTexture = scene.renderer.textureStore.getTexture(
        "CSS:rgb(93, 32, 143)"
      );
      if (this.pointLight != void 0) {
        this.pointLight.position = this.physicsObject.transform.position;
        this.pointLight.castShadow = false;
        scene.deletePointLight(this.pointLight);
      }
      this.particleSpawner.lifeTime = 0.3;
      this.particleSpawner.fadePerSecond = 1 / this.particleSpawner.lifeTime;
    }
  };
  var MeteorProjectile = class extends Projectile {
    constructor(owner, scene, physicScene, targetPosition, damage, particleTexturePath, lightColour, items) {
      const offsetRandomness = 5;
      const speed = 3;
      const offset = vec3_exports.fromValues(
        Math.random() * offsetRandomness - offsetRandomness * 0.5,
        20,
        Math.random() * offsetRandomness - offsetRandomness * 0.5
      );
      super(
        owner,
        scene,
        physicScene,
        1 / speed,
        damage,
        vec3_exports.add(vec3_exports.create(), targetPosition, offset),
        vec3_exports.scale(vec3_exports.create(), offset, -speed),
        particleTexturePath,
        lightColour,
        items
      );
      this.physicsObject.isImmovable = true;
      this.physicsObject.isCollidable = false;
      this.particleSpawner.position = this.physicsObject.transform.position;
      this.particleSpawner.endTexture = scene.renderer.textureStore.getTexture(
        "CSS:rgb(93, 32, 143)"
      );
      this.particleSpawner.lifeTime = 0.3;
      this.particleSpawner.fadePerSecond = 1 / this.particleSpawner.lifeTime;
      vec3_exports.set(this.physicsObject.transform.scale, 3, 3, 3);
    }
  };
  var ArrowProjectile = class extends Projectile {
    constructor(owner, scene, physicScene, lifetime, damage, startPosition, velocity, particleTexturePath, items) {
      super(
        owner,
        scene,
        physicScene,
        lifetime,
        damage,
        startPosition,
        velocity,
        particleTexturePath,
        vec3_exports.create(),
        items
      );
      this.particleSpawner.position = this.physicsObject.transform.position;
      this.particleSpawner.lifeTime = 0.3;
      this.particleSpawner.fadePerSecond = 1 / this.particleSpawner.lifeTime;
      this.particleSpawner.textureChangePerSecond = 0;
      this.particleSpawner.offset = vec3_exports.fromValues(0, 0, 0);
      this.particleSpawner.randomSizeModifier = {
        sizeMin: 0.05,
        sizeMax: 0.2
      };
      this.particleSpawner.initAllParticles();
      if (this.pointLight != void 0) {
        scene.deletePointLight(this.pointLight);
      }
      vec3_exports.set(this.physicsObject.transform.scale, 0.5, 0.5, 0.5);
      this.physicsObject.mass = 1e-4;
    }
  };
  var ProjectileHandler = class {
    scene;
    physicsScene;
    projectiles = [];
    arrowProjectiles = [];
    circlingProjectiles = [];
    constructor(scene, physicsScene) {
      this.scene = scene;
      this.physicsScene = physicsScene;
    }
    createProjectile(owner, lifetime = 5, damage = 10, startPosition = vec3_exports.create(), velocity = vec3_exports.create(), particleTexturePath = "Assets/Textures/Lava1.png", colour = vec3_exports.fromValues(1.5, 0.4, 0.2), items = []) {
      this.projectiles.push(
        new Projectile(
          owner,
          this.scene,
          this.physicsScene,
          lifetime,
          damage,
          startPosition,
          velocity,
          particleTexturePath,
          colour,
          items
        )
      );
    }
    createCirclingProjectile(owner, parentTransform, lifetime = 5, damage = 10, particleTexturePath = "Assets/Textures/Lava1.png", colour = vec3_exports.fromValues(1.5, 0.4, 0.2), items = []) {
      this.circlingProjectiles.push(
        new CirclingProjectile(
          owner,
          this.scene,
          this.physicsScene,
          lifetime,
          damage,
          parentTransform,
          particleTexturePath,
          colour,
          items
        )
      );
    }
    createMeteor(owner, targetPosition = vec3_exports.create(), damage, particleTexturePath = "Assets/Textures/Lava1.png", colour = vec3_exports.fromValues(1.5, 0.4, 0.2), items = []) {
      this.projectiles.push(
        new MeteorProjectile(
          owner,
          this.scene,
          this.physicsScene,
          targetPosition,
          damage,
          particleTexturePath,
          colour,
          items
        )
      );
    }
    createArrow(owner, lifetime = 5, damage = 10, startPosition = vec3_exports.create(), velocity = vec3_exports.create(), items = []) {
      this.arrowProjectiles.push(
        new ArrowProjectile(
          owner,
          this.scene,
          this.physicsScene,
          lifetime,
          damage,
          startPosition,
          velocity,
          "CSS:rgb(50, 50, 50)",
          items
        )
      );
    }
    update(dt, characters = []) {
      let updateProjectiles = (projectileArray) => {
        for (let i = 0; i < projectileArray.length; i++) {
          let projectile = projectileArray[i];
          projectile.duration += dt;
          if (this.checkCharacterCollision(projectile, characters)) {
            projectile.destroy(this.scene, this.physicsScene);
            projectileArray.splice(i, 1);
            i--;
            continue;
          }
          if (i < 0 || i >= projectileArray.length) continue;
          if (projectile.duration >= projectile.lifetime) {
            projectile.destroy(this.scene, this.physicsScene);
            projectileArray.splice(i, 1);
            i--;
          }
        }
      };
      updateProjectiles(this.projectiles);
      updateProjectiles(this.circlingProjectiles);
      updateProjectiles(this.arrowProjectiles);
      for (let i = 0; i < this.projectiles.length; i++) {
        if (this.projectiles[i].physicsObject == void 0) {
          continue;
        }
        for (let collisionId of this.projectiles[i].physicsObject.collisionsLastUpdate) {
          let index = this.projectiles.findIndex((value) => {
            return value.physicsObject.physicsObjectId == collisionId;
          });
          if (index > -1) {
            this.projectiles[index].combine(
              this.scene,
              this.physicsScene,
              this.projectiles[i]
            );
            this.projectiles.splice(i, 1);
            i--;
          }
          let circlingIndex = this.circlingProjectiles.findIndex((value) => {
            return value.physicsObject.physicsObjectId == collisionId;
          });
          if (circlingIndex > -1 && this.circlingProjectiles[circlingIndex].owner != this.projectiles[i].owner) {
            this.circlingProjectiles[circlingIndex].destroy(
              this.scene,
              this.physicsScene
            );
            this.circlingProjectiles.splice(circlingIndex, 1);
            this.projectiles[i].destroy(this.scene, this.physicsScene);
            this.projectiles.splice(i, 1);
            i--;
          }
        }
      }
      for (let projectile of this.projectiles) {
        vec3_exports.rotateY(
          projectile.particleSpawner.offset,
          projectile.particleSpawner.offset,
          vec3_exports.create(),
          dt * 20
        );
      }
      for (let projectile of this.circlingProjectiles) {
        vec3_exports.rotateY(
          projectile.particleSpawner.offset,
          projectile.particleSpawner.offset,
          vec3_exports.create(),
          dt * 20
        );
        vec3_exports.rotateY(
          projectile.offset,
          projectile.offset,
          vec3_exports.create(),
          dt * projectile.orbitalSpeed
        );
        vec3_exports.add(
          projectile.physicsObject.transform.position,
          projectile.parent.position,
          projectile.offset
        );
      }
    }
    checkCharacterCollision(projectile, characters) {
      for (let collisionId of projectile.physicsObject.collisionsLastUpdate) {
        let hitCharacter = characters.find(
          (character) => character.physicsObj && character.physicsObj.physicsObjectId === collisionId
        );
        if (hitCharacter && hitCharacter !== projectile.owner) {
          hitCharacter.onHit(projectile.damage, projectile.items);
          return true;
        }
      }
      return false;
    }
  };

  // src/Objects/Items/ItemHandler.ts
  var itemLabelRenderDistance = 20;
  var ItemHandler = class {
    guiRenderer;
    gui;
    inventory;
    itemsOnGround;
    labelsVisible;
    shiftWasPressed;
    constructor(guiRenderer, gui, inventory) {
      this.guiRenderer = guiRenderer;
      this.gui = gui;
      this.inventory = inventory;
      this.itemsOnGround = new Array();
      this.labelsVisible = true;
      this.shiftWasPressed = false;
    }
    dropItem(itemSpec, position) {
      let length8 = this.itemsOnGround.push({
        itemSpec,
        pos: vec3_exports.clone(position),
        label: null
      });
      if (this.labelsVisible) {
        this.addItemLabel(length8 - 1);
      }
    }
    dropStartingItems(itemsToDrop, position, startDropRand) {
      for (let i = 0; i < itemsToDrop; i++) {
        const startingItems = ItemList.filter((spec) => {
          return spec.types.includes(0 /* POSSIBLE_STARTING_ITEM */);
        });
        if (i == 0) {
          const startingWeapons = startingItems.filter((spec) => {
            return spec.types.includes(1 /* WEAPON */);
          });
          const weapon = startingWeapons[Math.floor(startDropRand() * startingWeapons.length)];
          this.dropItem(
            weapon,
            vec3_exports.add(
              vec3_exports.create(),
              position,
              vec3_exports.fromValues(
                (Math.random() - 0.5) * 4,
                0,
                (Math.random() - 0.5) * 4
              )
            )
          );
          if (weapon.name == "Bow" /* BOW */) {
            const startingProjectiles = startingItems.filter((spec) => {
              return spec.types.includes(3 /* PROJECTILE */);
            });
            const projectile = startingProjectiles[Math.floor(startDropRand() * startingProjectiles.length)];
            this.dropItem(
              projectile,
              vec3_exports.add(
                vec3_exports.create(),
                position,
                vec3_exports.fromValues(
                  (Math.random() - 0.5) * 4,
                  0,
                  (Math.random() - 0.5) * 4
                )
              )
            );
          }
          continue;
        }
        const item = startingItems[Math.floor(startDropRand() * startingItems.length)];
        this.dropItem(
          item,
          vec3_exports.add(
            vec3_exports.create(),
            position,
            vec3_exports.fromValues(
              (Math.random() - 0.5) * 4,
              0,
              (Math.random() - 0.5) * 4
            )
          )
        );
      }
    }
    addItemLabel(itemId) {
      if (this.itemsOnGround.length <= itemId) {
        return;
      }
      let itemOnGround = this.itemsOnGround[itemId];
      if (itemOnGround.label != void 0) {
        itemOnGround.label.setHidden(false);
        return;
      }
      itemOnGround.label = this.guiRenderer.getNew3DText(this.gui.gameGuiDiv);
      let itemText = itemOnGround.label;
      itemText.textString = itemOnGround.itemSpec.name;
      itemText.scaleFontWithDistance = true;
      itemText.scaleWithWindow = true;
      itemText.position = itemOnGround.pos;
      itemText.setHidden(false);
      itemText.size = 500;
      itemText.getElement().className = "itemLabel";
      itemText.getElement().style.color = rarityColourMap.get(
        itemOnGround.itemSpec.rarity
      );
      itemText.getElement().style.zIndex = "3";
      let self2 = this;
      itemText.getElement().addEventListener("click", function() {
        if (self2.inventory.enabled) {
          return;
        }
        ProcessEvent({
          type: 1 /* PICKUP_ITEM */,
          payload: { itemHash: HashItemSpec(itemOnGround.itemSpec) }
        });
      });
    }
    removeAllItemLabels() {
      for (let i = 0; i < this.itemsOnGround.length; i++) {
        let item = this.itemsOnGround[i];
        if (item.label != void 0) {
          item.label.remove();
          item.label = null;
        }
      }
      this.labelsVisible = false;
    }
    toggleItemLabels() {
      if (this.labelsVisible) {
        this.removeAllItemLabels();
      } else {
        this.labelsVisible = true;
      }
    }
    getHash() {
      let hash = "";
      for (let item of this.itemsOnGround) {
        hash += HashItemSpec(item.itemSpec);
      }
      return h.hashStr(hash);
    }
    pickupItem(hash) {
      const index = this.itemsOnGround.findIndex(
        (item) => HashItemSpec(item.itemSpec) == hash
      );
      if (index == -1) {
        return;
      }
      this.inventory.addItem(this.itemsOnGround[index].itemSpec);
      if (this.itemsOnGround[index].label) {
        this.itemsOnGround[index].label.remove();
        this.itemsOnGround[index].label = null;
      }
      this.itemsOnGround.splice(index, 1);
    }
    preRenderingUpdate(dt, playerPos) {
      if (this.labelsVisible) {
        for (let i = 0; i < this.itemsOnGround.length; i++) {
          let item = this.itemsOnGround[i];
          const distance6 = vec3_exports.dist(item.pos, playerPos);
          if (distance6 > itemLabelRenderDistance && item.label != void 0) {
            item.label.remove();
            item.label = null;
          } else if (distance6 < itemLabelRenderDistance && item.label == void 0) {
            this.addItemLabel(i);
          }
        }
      }
      if (Input.keys["SHIFT"]) {
        if (!this.shiftWasPressed) {
          this.toggleItemLabels();
        }
        this.shiftWasPressed = true;
      } else {
        this.shiftWasPressed = false;
      }
    }
  };

  // src/Objects/Level.ts
  var import_seedrandom4 = __toESM(require_seedrandom2(), 1);
  var currentItemHandler = null;
  var Level = class {
    scene;
    physicsScene;
    player;
    map;
    npcs = [];
    moodParticleSpawner;
    projectileHandler;
    itemHandler;
    constructor(renderer, game2, levelNumber) {
      this.scene = new Scene(renderer);
      this.scene.directionalLight.ambientMultiplier = 0;
      vec3_exports.set(this.scene.directionalLight.colour, 1, 0.3, 0);
      vec3_exports.set(this.scene.directionalLight.direction, 1e-3, 1, 0);
      this.scene.directionalLight.shadowCameraDistance = 100;
      this.scene.directionalLight.lightProjectionBoxSideLength = 100;
      this.itemHandler = new ItemHandler(
        game2.guiRenderer,
        game2.gui,
        game2.inventory
      );
      currentItemHandler = this.itemHandler;
      this.physicsScene = new PhysicsScene();
      this.map = new ProceduralMap(
        this.scene,
        this.physicsScene,
        levelNumber,
        this,
        game2.seed
      );
      let level = this;
      this.scene.useTrees = false;
      let lastRoom = vec2_exports2.fromValues(-1, -1);
      let lastFloor = -1;
      this.scene.customFrustumCulling = (frustums) => {
        if (level.map.isFrustumCullingNeeded() || lastRoom[0] != this.map.focusRoom[0] || lastRoom[1] != this.map.focusRoom[1] || lastFloor != level.map.getCurrentFloor()) {
          this.scene.disableInstancedBundles();
          level.map.doFrustumCulling();
          this.scene.updateInstanceBuffers();
        }
        lastRoom = vec2_exports2.clone(level.map.focusRoom);
        lastFloor = level.map.getCurrentFloor();
      };
      let playerSpawnRoom = this.map.getPlayerSpawnRoom();
      this.player = new Player(
        game2,
        this.scene,
        this.physicsScene,
        playerSpawnRoom
      );
      this.moodParticleSpawner = this.scene.addNewParticleSpawner(
        "Assets/Textures/Lava1.png",
        1e3
      );
      this.moodParticleSpawner.lifeTime = 15;
      this.moodParticleSpawner.fadePerSecond = 1 / 15;
      this.moodParticleSpawner.sizeChangePerSecond = 0;
      this.moodParticleSpawner.randomPositionModifier = {
        boxMin: vec3_exports.fromValues(-50, 0, -50),
        boxMax: vec3_exports.fromValues(50, 5, 50)
      };
      this.moodParticleSpawner.randomSizeModifier = {
        sizeMin: 0.05,
        sizeMax: 0.1
      };
      this.moodParticleSpawner.randomStartVelModifier = {
        boxMin: vec3_exports.fromValues(-0.2, -0.2, -0.2),
        boxMax: vec3_exports.fromValues(0.2, 0.2, 0.2)
      };
      this.moodParticleSpawner.randomAccelerationModifier = {
        boxMin: vec3_exports.fromValues(-0.2, -0.2, -0.2),
        boxMax: vec3_exports.fromValues(0.2, 0.2, 0.2)
      };
      this.moodParticleSpawner.initAllParticles();
      this.projectileHandler = new ProjectileHandler(
        this.scene,
        this.physicsScene
      );
      this.createNPCS(game2, levelNumber);
      this.physicsScene.update(0, true);
    }
    createNPCS(game2, levelNumber) {
      let npcRand = import_seedrandom4.default.alea(
        game2.seed + levelNumber.toFixed(0) + "npcRand"
      );
      for (let i = 0; i < Math.max(this.map.npcsStartInfo.length, Math.ceil((levelNumber - 1) * 0.5)); i++) {
        this.npcs.push(
          new NPC(
            game2,
            this.scene,
            this.physicsScene,
            i < this.map.npcsStartInfo.length ? this.map.npcsStartInfo[i].startPos : vec2_exports2.scale(vec2_exports2.create(), vec2_exports2.sub(vec2_exports2.create(), this.map.getRandomAccessibleRoomCoords([vec2_exports2.fromValues(0, 0), vec2_exports2.fromValues(1, 0), vec2_exports2.fromValues(0, 1), vec2_exports2.fromValues(1, 1)]), vec2_exports2.fromValues(1, 1)), 0.5),
            this.map,
            i < this.map.npcsStartInfo.length ? this.map.npcsStartInfo[i].static : npcRand() < 0.2,
            i
          )
        );
        this.npcs[i].randString = game2.seed + levelNumber.toFixed(0) + i;
        const enemyTypeSelection = npcRand();
        let enemyType = 0 /* BASIC_NPC */;
        if (enemyTypeSelection > 0.95) {
          enemyType = 2 /* BOSS_NPC */;
        } else if (enemyTypeSelection > 0.8) {
          enemyType = 1 /* ELITE_NPC */;
        }
        const enemiesOfType = NPCList.filter((value) => value.npcType == enemyType);
        if (enemiesOfType.length == 0) {
          continue;
        }
        const randNPC = enemiesOfType[Math.floor(npcRand() * enemiesOfType.length)];
        if (randNPC.npcType == 1 /* ELITE_NPC */) {
          this.npcs[i].characterScale *= 1.5;
        } else if (randNPC.npcType == 2 /* BOSS_NPC */) {
          this.npcs[i].characterScale *= 2.2;
        }
        this.npcs[i].createAnimatedBundleAndPhysicsObject(
          randNPC.modelDescriptor.meshPath,
          randNPC.modelDescriptor.diffuseTexturePath,
          randNPC.modelDescriptor.specularTexturePath,
          randNPC.modelDescriptor.emissionTexturePath,
          randNPC.modelDescriptor.useColoursFromGltfFileIfExists
        );
        this.npcs[i].idleAnimationIndex = randNPC.modelDescriptor.idleAnimationIndex;
        this.npcs[i].walkAnimationIndex = randNPC.modelDescriptor.walkAnimationIndex;
        this.npcs[i].runAnimationIndex = randNPC.modelDescriptor.runAnimationIndex;
        this.npcs[i].attackRange = randNPC.attackRange;
        this.npcs[i].attackDamage = randNPC.attackDamage + randNPC.attackDamage * 0.05 * levelNumber;
        this.npcs[i].attack = randNPC.attack;
        this.npcs[i].attackCooldown = randNPC.attackCooldown;
        this.npcs[i].type = randNPC.npcType;
        if (randNPC.movementSpeed != void 0) {
          this.npcs[i].speed = randNPC.movementSpeed;
        }
        if (randNPC.health != void 0) {
          this.npcs[i].setMaxHealth(randNPC.health + randNPC.health * 0.1 * levelNumber);
        }
      }
    }
    update(dt) {
      for (let npc of this.npcs) {
        npc.update(dt);
      }
      this.npcs = this.npcs.filter((npc) => !npc.isDestroyed());
      this.physicsScene.update(dt);
      if (this.player.physicsObj != void 0) {
        this.map.updateFocusRoom(
          vec2_exports2.fromValues(
            this.player.physicsObj.transform.position[0],
            this.player.physicsObj.transform.position[2]
          )
        );
      }
      const allCharacters = [this.player, ...this.npcs];
      this.projectileHandler.update(dt, allCharacters);
      this.scene.updateParticleSpawners(dt);
    }
    preRenderingUpdate(dt, camera) {
      const allCharacters = [this.player, ...this.npcs];
      for (let char of allCharacters) {
        char.preRenderingUpdate(dt, camera);
      }
      if (this.player.physicsObj != void 0) {
        this.moodParticleSpawner.position = this.player.physicsObj.transform.position;
        this.itemHandler.preRenderingUpdate(
          dt,
          this.player.physicsObj.transform.position
        );
      }
      this.scene.getDirectionalLight().shadowFocusPos = vec3_exports.fromValues(
        this.map.focusRoom[0] * 10 + 5,
        0,
        this.map.focusRoom[1] * 10 + 5
      );
    }
    cleanUp() {
      this.itemHandler.removeAllItemLabels();
      const allCharacters = [this.player, ...this.npcs];
      for (let char of allCharacters) {
        char.destroy();
      }
    }
  };

  // src/States/Game.ts
  var EventLog = [];
  var gameTick = 0;
  var player = null;
  var currentInventory = null;
  var game = null;
  var replaying = false;
  function ValidateEvent(event) {
    if (currentInventory && event.invHash && currentInventory.getHash() !== event.invHash) {
      console.log(
        "Invalid replay event! Inventory hash wrong. Event: " + JSON.stringify(event)
      );
    }
    if (currentItemHandler && event.itemHandlerHash && currentItemHandler.getHash() !== event.itemHandlerHash) {
      console.log(
        "Invalid replay event! Item handler hash wrong. Event: " + JSON.stringify(event)
      );
    }
  }
  function ProcessEvent(event, comesFromReplay = false) {
    if (replaying && !comesFromReplay) {
      return;
    }
    if (!replaying) {
      event.tick = gameTick;
      if (currentInventory) {
        event.invHash = currentInventory.getHash();
      }
      if (currentItemHandler) {
        event.itemHandlerHash = currentItemHandler.getHash();
      }
      if (player) {
        if (player.physicsObj && player.physicsObj.transform) {
          event.playerPosition = [...player.physicsObj.transform.position];
        }
        if (player.aimPosition) {
          event.playerAim = [...player.aimPosition];
        }
      }
    }
    EventLog.push(event);
    if (replaying) {
      ValidateEvent(event);
    }
    ExecuteEvent(event);
  }
  function ExecuteEvent(event) {
    if (event.playerPosition && player && player.physicsObj && player.physicsObj.transform) {
      vec3_exports.set(
        player.physicsObj.transform.position,
        event.playerPosition[0],
        event.playerPosition[1],
        event.playerPosition[2]
      );
    }
    if (event.playerAim && player && player.aimPosition) {
      vec3_exports.set(
        player.aimPosition,
        event.playerAim[0],
        event.playerAim[1],
        event.playerAim[2]
      );
    } else if (event.playerAim && player) {
      player.aimPosition = vec3_exports.fromValues(
        event.playerAim[0],
        event.playerAim[1],
        event.playerAim[2]
      );
    } else if (player) {
      player.aimPosition = null;
    }
    switch (event.type) {
      case 0 /* START_GAME */: {
        break;
      }
      case 1 /* PICKUP_ITEM */: {
        if (currentInventory && currentItemHandler) {
          currentItemHandler.pickupItem(event.payload.itemHash);
        }
        break;
      }
      case 2 /* TOGGLE_INVENTORY */: {
        if (currentInventory) {
          currentInventory.toggle();
        }
        break;
      }
      case 3 /* LEFT_CLICK_INVENTORY */: {
        currentInventory.leftClick(
          vec2_exports2.fromValues(event.payload.coordinateX, event.payload.coordinateY)
        );
        break;
      }
      case 4 /* RIGHT_CLICK_INVENTORY */: {
        currentInventory.rightClick(
          vec2_exports2.fromValues(event.payload.coordinateX, event.payload.coordinateY)
        );
        break;
      }
      case 5 /* USE_ITEM */: {
        if (currentInventory) {
          if (event.payload.qOrW == "Q") {
            currentInventory.useItem(currentInventory.qItemNr, game);
          } else if (event.payload.qOrW == "W") {
            currentInventory.useItem(currentInventory.wItemNr, game);
          }
        }
        break;
      }
      case 6 /* MOVE_INTENT */: {
        if (player) {
          for (let i = 0; i < Math.min(3, event.payload.target.length); i++) {
            player.targetPosition[i] = event.payload.target[i];
          }
        }
        break;
      }
      case 7 /* ADVANCE_LEVEL */: {
        if (game) {
          game.continueToNextLevel();
        }
        break;
      }
      case 8 /* HIT_ENEMY */: {
        if (game && currentInventory) {
          const npc = game.getLevel().npcs.find((npc2) => npc2.id == event.payload.npcId);
          if (npc) {
            vec3_exports.set(
              npc.physicsObj.transform.position,
              event.payload.npcPosition[0],
              event.payload.npcPosition[1],
              event.payload.npcPosition[2]
            );
            npc.takeDamage(
              event.payload.damage,
              currentInventory.items.filter(
                (value, index) => event.payload.itemIds.find((id) => id == index)
              )
            );
          }
        }
        break;
      }
      case 9 /* HIT_PLAYER */: {
        if (player) {
          player.takeDamage(event.payload.damage, []);
        }
        break;
      }
      case 10 /* ENEMY_AGGRO */: {
        if (game) {
          const npc = game.getLevel().npcs.find((npc2) => npc2.id == event.payload.npcId);
          if (npc) {
            vec3_exports.set(
              npc.physicsObj.transform.position,
              event.payload.npcPosition[0],
              event.payload.npcPosition[1],
              event.payload.npcPosition[2]
            );
            npc.setAggroState(event.payload.aggroState);
          }
        }
        break;
      }
      case 11 /* ENEMY_ATTACK */: {
        if (game) {
          const npc = game.getLevel().npcs.find((npc2) => npc2.id == event.payload.npcId);
          if (npc) {
            vec3_exports.set(
              npc.physicsObj.transform.position,
              event.payload.npcPosition[0],
              event.payload.npcPosition[1],
              event.payload.npcPosition[2]
            );
            npc.attack(npc.attackDamage, tickRate);
          }
        }
        break;
      }
      default: {
        break;
      }
    }
  }
  var Game4 = class {
    pWasPressed = false;
    iWasPressed = false;
    renderer;
    guiRenderer;
    seed;
    version = "0.1";
    camera;
    dbgFrustum;
    gui;
    inventory;
    combatTextManager;
    level;
    player;
    gameTimer = 0;
    saveScreenshot = false;
    triggers = [];
    constructor(renderer, guiRenderer, inventoryRenderer, seed) {
      this.seed = seed;
      game = this;
      EventLog = [];
      ProcessEvent({
        type: 0 /* START_GAME */,
        payload: {
          gameVersion: this.version,
          seed: this.seed
        }
      });
      this.renderer = renderer;
      this.guiRenderer = guiRenderer;
      this.renderer.useVolumetric = true;
      this.renderer.setFogTexture("Assets/Textures/Fog.png");
      this.camera = new Camera();
      this.camera.setPosition(vec3_exports.fromValues(4, 4, 7));
      this.camera.setFarPlaneDistance(150);
      this.camera.setFOV(50);
      this.dbgFrustum = new Frustum();
      this.gui = new GameGUI(this.guiRenderer);
      this.gui.gameGuiDiv.setHidden(true);
      currentInventory = new Inventory(this.guiRenderer, inventoryRenderer);
      this.inventory = currentInventory;
      this.inventory.toggle();
      this.combatTextManager = new CombatTextManager(
        this.guiRenderer,
        this.gui.gameGuiDiv
      );
      this.createLevel(1);
    }
    createLevel(levelNumber) {
      this.triggers.length = 0;
      this.level = new Level(this.renderer, this, levelNumber);
      this.player = this.level.player;
      player = this.player;
      this.triggers.push({
        name: "exit",
        x: this.getLevel().map.getExitRoomPos()[0],
        y: this.getLevel().map.getExitRoomPos()[2],
        width: roomSize * 0.5,
        height: roomSize * 0.5,
        callback: this.onExitLevel
      });
    }
    resize(width, height) {
      this.camera.setAspectRatio(width / height);
      this.renderer.setSize(width, height, true);
      this.inventory.resize(width, height);
      this.guiRenderer.setSize(width, height);
    }
    onExit() {
      if (this.combatTextManager) {
        this.combatTextManager.destroy();
      }
      if (Input.keys["R"]) {
        let replays = JSON.parse(localStorage.getItem("Replays"));
        if (!replays) {
          replays = [];
        }
        replays.push(EventLog);
        localStorage.setItem("Replays", JSON.stringify(replays));
      }
    }
    getLevel() {
      return this.level;
    }
    update(dt) {
      replaying = false;
      this.gameTimer += dt;
      if (Input.keys["Q"]) {
        ProcessEvent({ type: 5 /* USE_ITEM */, payload: { qOrW: "Q" } });
      }
      if (Input.keys["W"]) {
        ProcessEvent({ type: 5 /* USE_ITEM */, payload: { qOrW: "W" } });
      }
      if (Input.keys["I"]) {
        if (!this.iWasPressed) {
          ProcessEvent({ type: 2 /* TOGGLE_INVENTORY */ });
        }
        this.iWasPressed = true;
      } else {
        this.iWasPressed = false;
      }
      if (Input.keys["X"]) {
        const gameOverEvent = new CustomEvent("gameOver");
        window.dispatchEvent(gameOverEvent);
      }
      if (this.inventory.enabled) {
        this.inventory.update(dt, this.getLevel().itemHandler, this, this.player);
        if (Input.keys["ESCAPE"]) {
          ProcessEvent({ type: 2 /* TOGGLE_INVENTORY */ });
        }
      } else {
        this.player.aimPosition = MousePicking.GetRayHitPosition(
          this.camera,
          this.renderer,
          vec2_exports2.fromValues(Input.mousePosition.x, Input.mousePosition.y),
          this.level.physicsScene
        );
        this.player.update(dt);
      }
      this.level.update(dt);
      this.inventory.updateItems(dt, this);
      this.combatTextManager.update(this.camera, this.renderer, dt);
      this.checkTriggers();
      gameTick++;
    }
    replayUpdate(replayLog, dt) {
      replaying = true;
      this.gameTimer += dt;
      while (replayLog.length > 0 && replayLog[0].tick == gameTick) {
        ProcessEvent(replayLog[0], true);
        replayLog.splice(0, 1);
      }
      if (this.inventory.enabled) {
        this.inventory.update(dt, this.getLevel().itemHandler, this, this.player);
      } else {
        this.player.update(dt);
      }
      this.level.update(dt);
      this.inventory.updateItems(dt, this);
      this.combatTextManager.update(this.camera, this.renderer, dt);
      this.checkTriggers();
      gameTick++;
    }
    preRenderingUpdate(dt) {
      if (this.player.physicsObj != void 0) {
        let offsetVec = vec3_exports.fromValues(0, 30, 12);
        this.camera.setPosition(
          vec3_exports.add(
            vec3_exports.create(),
            this.player.physicsObj.transform.position,
            offsetVec
          )
        );
        this.camera.setDir(vec3_exports.negate(vec3_exports.create(), offsetVec));
        this.camera.getFrustum(this.dbgFrustum);
      }
      this.level.preRenderingUpdate(dt, this.camera);
      if (Input.keys["P"]) {
        if (!this.pWasPressed) {
          this.saveScreenshot = true;
        }
        this.pWasPressed = true;
      } else {
        this.pWasPressed = false;
      }
      if (this.player.physicsObj != void 0) {
        this.gui.mapDisplay.textString = this.getLevel().map.getAsciiMapOfVisitedRooms();
        this.gui.floorDisplay.textString = `Floor ${this.getLevel().map.getCurrentFloor()}`;
        let pitchJaw = this.camera.getPitchJawDegrees();
        this.gui.mapDisplay.transformString = "translate(-" + (this.player.physicsObj.transform.position[0] + 2.5) / (this.getLevel().map.getMapSize()[0] + 5) * 100 + "%, -" + (this.player.physicsObj.transform.position[2] + 2.5) / (this.getLevel().map.getMapSize()[1] + 5) * 100 + "%) ";
        this.gui.mapDisplay.transformString += "rotate(" + (pitchJaw[1] + 180) + "deg) ";
        this.gui.mapDisplay.getElement().style.transformOrigin = "" + (this.player.physicsObj.transform.position[0] + 2.5) / (this.getLevel().map.getMapSize()[0] + 5) * 100 + "% " + (this.player.physicsObj.transform.position[2] + 2.5) / (this.getLevel().map.getMapSize()[1] + 5) * 100 + "% ";
        this.gui.mapDisplay.position = this.player.physicsObj.transform.position;
        this.gui.characterDisplay.position = this.player.physicsObj.transform.position;
      }
    }
    draw() {
      if (this.saveScreenshot) {
        this.renderer.render(
          this.getLevel().scene,
          this.camera,
          this.dbgFrustum,
          true,
          "captureScreen.png"
        );
        this.saveScreenshot = false;
      } else {
        this.renderer.render(this.getLevel().scene, this.camera, this.dbgFrustum);
      }
      this.inventory.draw();
      this.guiRenderer.draw(this.camera);
    }
    isPlayerInArea(trigger) {
      return this.player.x() >= trigger.x - trigger.width && this.player.x() <= trigger.x + trigger.width && this.player.y() >= trigger.y - trigger.height && this.player.y() <= trigger.y + trigger.height;
    }
    checkTriggers() {
      this.triggers.forEach((trigger) => {
        if (this.isPlayerInArea(trigger)) {
          trigger.callback(trigger.name);
        }
      });
    }
    onExitLevel = () => {
      ProcessEvent({ type: 7 /* ADVANCE_LEVEL */ });
    };
    continueToNextLevel() {
      this.level.cleanUp();
      this.createLevel(this.level.map.getCurrentFloor() + 1);
    }
  };

  // src/Utils/WebUtils.js
  function GetCookie(cookieName) {
    let name = cookieName + "=";
    let decodedCookie = decodeURIComponent(document.cookie);
    let ca = decodedCookie.split(";");
    for (let i = 0; i < ca.length; i++) {
      let c2 = ca[i];
      while (c2.charAt(0) == " ") {
        c2 = c2.substring(1);
      }
      if (c2.indexOf(name) == 0) {
        return c2.substring(name.length, c2.length);
      }
    }
    return "";
  }
  function SetCookie(cookieName, cookieValue, daysToLast = 365) {
    const d = /* @__PURE__ */ new Date();
    d.setTime(d.getTime() + daysToLast * 24 * 60 * 60 * 1e3);
    let expires = "expires=" + d.toUTCString();
    document.cookie = cookieName + "=" + cookieValue + ";" + expires;
  }

  // src/GUI/MetaGUI.ts
  var MetaGUI = class {
    metaGuiDiv;
    fpsDisplay;
    volumetricLightingCheckbox;
    sensitivitySlider;
    volumetricRenderScaleSlider;
    volumetricBlurCheckbox;
    densitySlider;
    ambientSlider;
    constructor(guiRenderer) {
      this.metaGuiDiv = guiRenderer.getNewDiv();
      this.metaGuiDiv.getElement().style.width = "100%";
      this.metaGuiDiv.getElement().style.height = "100%";
      this.fpsDisplay = guiRenderer.getNew2DText(this.metaGuiDiv);
      this.fpsDisplay.position[0] = 0.95;
      this.fpsDisplay.getElement().style.color = "lime";
      this.fpsDisplay.textString = "0";
      this.fpsDisplay.getElement().style.zIndex = "1";
      this.volumetricLightingCheckbox = guiRenderer.getNewCheckbox(
        this.metaGuiDiv
      );
      this.volumetricLightingCheckbox.position[0] = 0.05;
      this.volumetricLightingCheckbox.position[1] = 0.8;
      this.volumetricLightingCheckbox.textString = "Volumetric Lighting ";
      this.volumetricLightingCheckbox.getElement().style.zIndex = "2";
      this.volumetricLightingCheckbox.getInputElement().checked = true;
      const volumetricCookie = GetCookie("volumetric");
      if (volumetricCookie == "true") {
        this.volumetricLightingCheckbox.getInputElement().checked = true;
      }
      if (volumetricCookie == "false") {
        this.volumetricLightingCheckbox.getInputElement().checked = false;
      }
      this.volumetricRenderScaleSlider = guiRenderer.getNewSlider(
        this.metaGuiDiv
      );
      this.volumetricRenderScaleSlider.position[0] = 0.05;
      this.volumetricRenderScaleSlider.position[1] = 0.05;
      this.volumetricRenderScaleSlider.textString = "Volumetric render scale ";
      this.volumetricRenderScaleSlider.getElement().style.zIndex = "2";
      this.volumetricRenderScaleSlider.getInputElement().min = "1";
      this.volumetricRenderScaleSlider.getInputElement().max = "100";
      const volumetricRenderScaleCookie = GetCookie("volumetricRenderScale");
      if (volumetricRenderScaleCookie != "") {
        this.volumetricRenderScaleSlider.getInputElement().value = volumetricRenderScaleCookie;
      }
      this.volumetricBlurCheckbox = guiRenderer.getNewCheckbox(this.metaGuiDiv);
      this.volumetricBlurCheckbox.position[0] = 0.05;
      this.volumetricBlurCheckbox.position[1] = 0.1;
      this.volumetricBlurCheckbox.textString = "Volumetric blur";
      this.volumetricBlurCheckbox.getElement().style.zIndex = "2";
      this.volumetricBlurCheckbox.getInputElement().checked = true;
      const volumetricBlurCookie = GetCookie("volumetricBlur");
      if (volumetricBlurCookie == "true") {
        this.volumetricBlurCheckbox.getInputElement().checked = true;
      }
      if (volumetricBlurCookie == "false") {
        this.volumetricBlurCheckbox.getInputElement().checked = false;
      }
      this.sensitivitySlider = guiRenderer.getNewSlider(this.metaGuiDiv);
      this.sensitivitySlider.position[0] = 0.05;
      this.sensitivitySlider.position[1] = 0.85;
      this.sensitivitySlider.textString = "Sensitivity ";
      this.sensitivitySlider.getElement().style.zIndex = "2";
      this.sensitivitySlider.getInputElement().min = "1";
      this.sensitivitySlider.getInputElement().max = "100";
      const sensitivityCookie = GetCookie("sensitivity");
      if (sensitivityCookie != "") {
        this.sensitivitySlider.getInputElement().value = sensitivityCookie;
      }
      this.densitySlider = guiRenderer.getNewSlider(this.metaGuiDiv);
      this.densitySlider.position[0] = 0.05;
      this.densitySlider.position[1] = 0.9;
      this.densitySlider.textString = "Fog density ";
      this.densitySlider.getElement().style.zIndex = "2";
      this.densitySlider.getInputElement().min = "0";
      this.densitySlider.getInputElement().max = "120";
      this.densitySlider.getInputElement().value = "100";
      const densityCookie = GetCookie("fogDensity");
      if (densityCookie != "") {
        this.densitySlider.getInputElement().value = densityCookie;
      }
      this.ambientSlider = guiRenderer.getNewSlider(this.metaGuiDiv);
      this.ambientSlider.position[0] = 0.05;
      this.ambientSlider.position[1] = 0.95;
      this.ambientSlider.textString = "Ambient multiplier ";
      this.ambientSlider.getElement().style.zIndex = "2";
      this.ambientSlider.getInputElement().min = "0";
      this.ambientSlider.getInputElement().max = "100";
      this.ambientSlider.getInputElement().value = "0";
      const ambientCookie = GetCookie("ambientMultiplier");
      if (ambientCookie != "") {
        this.ambientSlider.getInputElement().value = ambientCookie;
      }
    }
  };

  // src/States/GameContext.ts
  var sensitivity = 1;
  var fastForwardRate = 1;
  var GameContext = class {
    renderer;
    inventoryRenderer;
    guiRenderer;
    game;
    metaGui;
    oWasPressed = false;
    replayLog = null;
    verifyReplay = false;
    constructor() {
      this.renderer = new Renderer3D();
      document.body.appendChild(this.renderer.domElement);
      this.renderer.useVolumetric = true;
      this.renderer.setFogTexture("Assets/Textures/Fog.png");
      this.inventoryRenderer = new Renderer2D();
      this.guiRenderer = new GUIRenderer();
      document.body.appendChild(this.guiRenderer.domElement);
      this.guiRenderer.domElement.className = "guiContainer";
      this.metaGui = new MetaGUI(this.guiRenderer);
      this.metaGui.metaGuiDiv.setHidden(true);
    }
    resize(width, height) {
      if (!this.game) {
        return;
      }
      this.game.resize(width, height);
    }
    onExit() {
      if (this.game) {
        this.game.onExit();
      }
      SetCookie(
        "volumetricRenderScale",
        this.metaGui.volumetricRenderScaleSlider.getValue()
      );
      SetCookie(
        "volumetricBlur",
        this.metaGui.volumetricBlurCheckbox.getChecked()
      );
      SetCookie("fogDensity", this.metaGui.densitySlider.getValue());
      SetCookie("sensitivity", this.metaGui.sensitivitySlider.getValue());
      SetCookie("ambientMultiplier", this.metaGui.ambientSlider.getValue());
      SetCookie(
        "volumetric",
        this.metaGui.volumetricLightingCheckbox.getChecked()
      );
    }
    async loadMeshes(progress2) {
      return new Promise((resolve, rejects) => {
        let inventoryMeshes = ["Assets/objs/cube.obj"];
        let meshes = [
          "Assets/objs/cube.obj",
          "Assets/objs/cape.obj",
          "Assets/objs/catHead.obj",
          "Assets/objs/pyramic.obj",
          "Assets/gltf/NPCS/Demon.glb",
          "Assets/gltf/NPCS/Fish.glb",
          "Assets/gltf/NPCS/Frog.glb",
          "Assets/gltf/NPCS/Ghost Skull.glb",
          "Assets/gltf/NPCS/Skeleton.glb",
          "Assets/gltf/NPCS/HoodedAdventurer.glb",
          // "Assets/gltf/NPCS/Troll.glb",
          "Assets/objs/dungeonPack/wall_half.obj",
          "Assets/objs/dungeonPack/floor_tile_big_grate_open.obj"
        ];
        for (const mapPieces of wallPieceModels) {
          for (const path of mapPieces.paths) {
            meshes.push(path);
          }
        }
        progress2.requested = meshes.length + inventoryMeshes.length;
        this.renderer.meshStore.loadMeshes(meshes, progress2).then(() => {
          this.inventoryRenderer.meshStore.loadMeshes(inventoryMeshes, progress2).then(() => {
            resolve();
          });
        });
      });
    }
    start(seed) {
      if (this.replayLog && this.replayLog[0].type == 0 /* START_GAME */) {
        seed = this.replayLog[0].payload.seed;
      }
      this.game = new Game4(
        this.renderer,
        this.guiRenderer,
        this.inventoryRenderer,
        seed
      );
      this.game.gui.gameGuiDiv.setHidden(false);
    }
    update(dt) {
      if (!this.game) {
        return;
      }
      if (this.replayLog) {
        if (this.verifyReplay) {
          fastForwardRate = 1e5;
        } else {
          fastForwardRate = 10;
        }
        this.game.replayUpdate(this.replayLog, dt);
        if (this.replayLog.length == 0) {
          this.verifyReplay = false;
          this.replayLog = null;
        }
      } else {
        fastForwardRate = 1;
        this.game.update(dt);
      }
      if (Input.keys["O"]) {
        if (!this.oWasPressed) {
          this.metaGui.metaGuiDiv.toggleHidden();
        }
        this.oWasPressed = true;
      } else {
        this.oWasPressed = false;
      }
    }
    preRendereringUpdate(dt) {
      if (!this.game || this.verifyReplay) {
        return;
      }
      this.game.preRenderingUpdate(dt);
      sensitivity = this.metaGui.sensitivitySlider.getValue() * 0.04;
      this.renderer.setFogBlur(this.metaGui.volumetricBlurCheckbox.getChecked());
      this.renderer.setFogRenderScale(
        this.metaGui.volumetricRenderScaleSlider.getValue() * 0.01
      );
      this.renderer.setFogDensity(this.metaGui.densitySlider.getValue() * 5e-3);
      this.renderer.useVolumetric = this.metaGui.volumetricLightingCheckbox.getChecked();
      this.game.getLevel().scene.getDirectionalLight().ambientMultiplier = this.metaGui.ambientSlider.getValue() * 0.01;
    }
    draw() {
      if (!this.game || this.verifyReplay) {
        return;
      }
      this.game.draw();
    }
  };

  // src/States/SplashScreen.ts
  var LoadingScreen = class {
    guiRenderer;
    loadingScreenDiv;
    text;
    constructor() {
      this.guiRenderer = new GUIRenderer();
      document.body.appendChild(this.guiRenderer.domElement);
      this.guiRenderer.domElement.className = "guiContainer";
      this.loadingScreenDiv = this.guiRenderer.getNewDiv();
      this.loadingScreenDiv.getElement().style.position = "absolute";
      this.loadingScreenDiv.getElement().style.width = "100%";
      this.loadingScreenDiv.getElement().style.height = "100%";
      this.text = this.guiRenderer.getNew2DText(this.loadingScreenDiv);
      this.text.textString = "Praccen's web engine is loading";
      vec2_exports.set(this.text.position, 0.5, 0.5);
      this.text.scaleWithWindow = true;
      this.text.center = true;
    }
    destroy() {
      try {
        document.body.removeChild(this.guiRenderer.domElement);
      } catch (e) {
      }
    }
    draw(progress2) {
      if (progress2.requested > 0) {
        if (progress2.loaded < progress2.requested) {
          this.text.textString = "Praccen's web engine is loading " + (100 * progress2.loaded / progress2.requested).toFixed(0) + "%";
        } else {
          this.text.textString = "Praccen's web engine is loaded";
        }
      }
      this.guiRenderer.draw(null);
    }
  };

  // src/main.ts
  window.addEventListener("contextmenu", function(e) {
    e.preventDefault();
  });
  var splashScreen = new LoadingScreen();
  var gameContext = new GameContext();
  function update(dt) {
    gameContext.update(dt);
  }
  function preRendereringUpdate(dt) {
    gameContext.preRendereringUpdate(dt);
  }
  function resize() {
    let width = window.innerWidth;
    let height = window.innerHeight;
    splashScreen.guiRenderer.setSize(width, height);
    gameContext.resize(width, height);
  }
  resize();
  window.addEventListener("resize", () => {
    resize();
  });
  window.addEventListener("beforeunload", function(e) {
    gameContext.onExit();
  });
  var lastUpdateTime = Date.now();
  var frames = 0;
  var fpsUpdateTimer = 0;
  var accumulativeDt = 0;
  var tickRate = 1 / 144;
  var maxUpdatesPerFrame = 20;
  function animate() {
    let now = Date.now();
    let dt = (now - lastUpdateTime) * 1e-3;
    lastUpdateTime = now;
    frames++;
    fpsUpdateTimer += dt;
    if (fpsUpdateTimer > 0.5) {
      gameContext.metaGui.fpsDisplay.textString = Math.floor(
        frames / fpsUpdateTimer
      ).toString();
      frames = 0;
      fpsUpdateTimer = 0;
    }
    accumulativeDt += dt * fastForwardRate;
    let updates = 0;
    while (accumulativeDt >= tickRate) {
      update(tickRate);
      accumulativeDt -= tickRate;
      updates++;
      if (updates >= maxUpdatesPerFrame * fastForwardRate) {
        accumulativeDt %= tickRate;
      }
    }
    preRendereringUpdate(updates * tickRate);
    gameContext.draw();
    if (localStorage.getItem("CloseGame") == void 0) {
      requestAnimationFrame(animate);
    }
  }
  var progress = { requested: 0, loaded: 0 };
  var readyToStart = false;
  gameContext.loadMeshes(progress).then(() => {
    readyToStart = true;
  });
  function loadingScreenAnimate() {
    if (!readyToStart || localStorage.getItem("StartGame") == void 0) {
      splashScreen.loadingScreenDiv.setHidden(false);
      splashScreen.draw(progress);
      if (localStorage.getItem("CloseGame") == void 0) {
        requestAnimationFrame(loadingScreenAnimate);
      }
    } else {
      splashScreen.destroy();
      gameContext.start(
        localStorage.getItem("Seed") ? localStorage.getItem("Seed") : "seed"
      );
      let replayId = localStorage.getItem("ReplayId");
      if (replayId != void 0) {
        let replays = JSON.parse(localStorage.getItem("Replays"));
        gameContext.replayLog = replays[replayId];
        let verifyReplay = localStorage.getItem("VerifyReplay");
        if (verifyReplay != void 0 && verifyReplay === "true") {
          gameContext.verifyReplay = true;
        } else {
          gameContext.verifyReplay = false;
        }
      }
      resize();
      requestAnimationFrame(animate);
    }
  }
  requestAnimationFrame(loadingScreenAnimate);
  return __toCommonJS(main_exports);
})();
//# sourceMappingURL=main.iife.js.map