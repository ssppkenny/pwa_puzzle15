goog.provide('cljs.core.async');
goog.scope(function(){
  cljs.core.async.goog$module$goog$array = goog.module.get('goog.array');
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async15707 = (function (f,blockable,meta15708){
this.f = f;
this.blockable = blockable;
this.meta15708 = meta15708;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async15707.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_15709,meta15708__$1){
var self__ = this;
var _15709__$1 = this;
return (new cljs.core.async.t_cljs$core$async15707(self__.f,self__.blockable,meta15708__$1));
}));

(cljs.core.async.t_cljs$core$async15707.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_15709){
var self__ = this;
var _15709__$1 = this;
return self__.meta15708;
}));

(cljs.core.async.t_cljs$core$async15707.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async15707.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async15707.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.blockable;
}));

(cljs.core.async.t_cljs$core$async15707.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.f;
}));

(cljs.core.async.t_cljs$core$async15707.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"blockable","blockable",-28395259,null),new cljs.core.Symbol(null,"meta15708","meta15708",324216887,null)], null);
}));

(cljs.core.async.t_cljs$core$async15707.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async15707.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async15707");

(cljs.core.async.t_cljs$core$async15707.cljs$lang$ctorPrWriter = (function (this__5330__auto__,writer__5331__auto__,opt__5332__auto__){
return cljs.core._write(writer__5331__auto__,"cljs.core.async/t_cljs$core$async15707");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async15707.
 */
cljs.core.async.__GT_t_cljs$core$async15707 = (function cljs$core$async$__GT_t_cljs$core$async15707(f,blockable,meta15708){
return (new cljs.core.async.t_cljs$core$async15707(f,blockable,meta15708));
});


cljs.core.async.fn_handler = (function cljs$core$async$fn_handler(var_args){
var G__15705 = arguments.length;
switch (G__15705) {
case 1:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1 = (function (f){
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(f,true);
}));

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2 = (function (f,blockable){
return (new cljs.core.async.t_cljs$core$async15707(f,blockable,cljs.core.PersistentArrayMap.EMPTY));
}));

(cljs.core.async.fn_handler.cljs$lang$maxFixedArity = 2);

/**
 * Returns a fixed buffer of size n. When full, puts will block/park.
 */
cljs.core.async.buffer = (function cljs$core$async$buffer(n){
return cljs.core.async.impl.buffers.fixed_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete but
 *   val will be dropped (no transfer).
 */
cljs.core.async.dropping_buffer = (function cljs$core$async$dropping_buffer(n){
return cljs.core.async.impl.buffers.dropping_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete, and be
 *   buffered, but oldest elements in buffer will be dropped (not
 *   transferred).
 */
cljs.core.async.sliding_buffer = (function cljs$core$async$sliding_buffer(n){
return cljs.core.async.impl.buffers.sliding_buffer(n);
});
/**
 * Returns true if a channel created with buff will never block. That is to say,
 * puts into this buffer will never cause the buffer to be full. 
 */
cljs.core.async.unblocking_buffer_QMARK_ = (function cljs$core$async$unblocking_buffer_QMARK_(buff){
if((!((buff == null)))){
if(((false) || ((cljs.core.PROTOCOL_SENTINEL === buff.cljs$core$async$impl$protocols$UnblockingBuffer$)))){
return true;
} else {
if((!buff.cljs$lang$protocol_mask$partition$)){
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
}
});
/**
 * Creates a channel with an optional buffer, an optional transducer (like (map f),
 *   (filter p) etc or a composition thereof), and an optional exception handler.
 *   If buf-or-n is a number, will create and use a fixed buffer of that size. If a
 *   transducer is supplied a buffer must be specified. ex-handler must be a
 *   fn of one argument - if an exception occurs during transformation it will be called
 *   with the thrown value as an argument, and any non-nil return value will be placed
 *   in the channel.
 */
cljs.core.async.chan = (function cljs$core$async$chan(var_args){
var G__15727 = arguments.length;
switch (G__15727) {
case 0:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1 = (function (buf_or_n){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,null,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2 = (function (buf_or_n,xform){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,xform,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3 = (function (buf_or_n,xform,ex_handler){
var buf_or_n__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(buf_or_n,(0)))?null:buf_or_n);
if(cljs.core.truth_(xform)){
if(cljs.core.truth_(buf_or_n__$1)){
} else {
throw (new Error(["Assert failed: ","buffer must be supplied when transducer is","\n","buf-or-n"].join('')));
}
} else {
}

return cljs.core.async.impl.channels.chan.cljs$core$IFn$_invoke$arity$3(((typeof buf_or_n__$1 === 'number')?cljs.core.async.buffer(buf_or_n__$1):buf_or_n__$1),xform,ex_handler);
}));

(cljs.core.async.chan.cljs$lang$maxFixedArity = 3);

/**
 * Creates a promise channel with an optional transducer, and an optional
 *   exception-handler. A promise channel can take exactly one value that consumers
 *   will receive. Once full, puts complete but val is dropped (no transfer).
 *   Consumers will block until either a value is placed in the channel or the
 *   channel is closed. See chan for the semantics of xform and ex-handler.
 */
cljs.core.async.promise_chan = (function cljs$core$async$promise_chan(var_args){
var G__15732 = arguments.length;
switch (G__15732) {
case 0:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1 = (function (xform){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2(xform,null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2 = (function (xform,ex_handler){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(cljs.core.async.impl.buffers.promise_buffer(),xform,ex_handler);
}));

(cljs.core.async.promise_chan.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel that will close after msecs
 */
cljs.core.async.timeout = (function cljs$core$async$timeout(msecs){
return cljs.core.async.impl.timers.timeout(msecs);
});
/**
 * takes a val from port. Must be called inside a (go ...) block. Will
 *   return nil if closed. Will park if nothing is available.
 *   Returns true unless port is already closed
 */
cljs.core.async._LT__BANG_ = (function cljs$core$async$_LT__BANG_(port){
throw (new Error("<! used not in (go ...) block"));
});
/**
 * Asynchronously takes a val from port, passing to fn1. Will pass nil
 * if closed. If on-caller? (default true) is true, and value is
 * immediately available, will call fn1 on calling thread.
 * Returns nil.
 */
cljs.core.async.take_BANG_ = (function cljs$core$async$take_BANG_(var_args){
var G__15734 = arguments.length;
switch (G__15734) {
case 2:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,fn1){
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3(port,fn1,true);
}));

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,fn1,on_caller_QMARK_){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(ret)){
var val_17497 = cljs.core.deref(ret);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_17497) : fn1.call(null,val_17497));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_17497) : fn1.call(null,val_17497));
}));
}
} else {
}

return null;
}));

(cljs.core.async.take_BANG_.cljs$lang$maxFixedArity = 3);

cljs.core.async.nop = (function cljs$core$async$nop(_){
return null;
});
cljs.core.async.fhnop = cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(cljs.core.async.nop);
/**
 * puts a val into port. nil values are not allowed. Must be called
 *   inside a (go ...) block. Will park if no buffer space is available.
 *   Returns true unless port is already closed.
 */
cljs.core.async._GT__BANG_ = (function cljs$core$async$_GT__BANG_(port,val){
throw (new Error(">! used not in (go ...) block"));
});
/**
 * Asynchronously puts a val into port, calling fn1 (if supplied) when
 * complete. nil values are not allowed. Will throw if closed. If
 * on-caller? (default true) is true, and the put is immediately
 * accepted, will call fn1 on calling thread.  Returns nil.
 */
cljs.core.async.put_BANG_ = (function cljs$core$async$put_BANG_(var_args){
var G__15745 = arguments.length;
switch (G__15745) {
case 2:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,val){
var temp__5802__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fhnop);
if(cljs.core.truth_(temp__5802__auto__)){
var ret = temp__5802__auto__;
return cljs.core.deref(ret);
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,val,fn1){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4(port,val,fn1,true);
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4 = (function (port,val,fn1,on_caller_QMARK_){
var temp__5802__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(temp__5802__auto__)){
var retb = temp__5802__auto__;
var ret = cljs.core.deref(retb);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null,ret));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null,ret));
}));
}

return ret;
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$lang$maxFixedArity = 4);

cljs.core.async.close_BANG_ = (function cljs$core$async$close_BANG_(port){
return cljs.core.async.impl.protocols.close_BANG_(port);
});
cljs.core.async.random_array = (function cljs$core$async$random_array(n){
var a = (new Array(n));
var n__5636__auto___17505 = n;
var x_17506 = (0);
while(true){
if((x_17506 < n__5636__auto___17505)){
(a[x_17506] = x_17506);

var G__17507 = (x_17506 + (1));
x_17506 = G__17507;
continue;
} else {
}
break;
}

cljs.core.async.goog$module$goog$array.shuffle(a);

return a;
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async15756 = (function (flag,meta15757){
this.flag = flag;
this.meta15757 = meta15757;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async15756.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_15758,meta15757__$1){
var self__ = this;
var _15758__$1 = this;
return (new cljs.core.async.t_cljs$core$async15756(self__.flag,meta15757__$1));
}));

(cljs.core.async.t_cljs$core$async15756.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_15758){
var self__ = this;
var _15758__$1 = this;
return self__.meta15757;
}));

(cljs.core.async.t_cljs$core$async15756.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async15756.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.flag);
}));

(cljs.core.async.t_cljs$core$async15756.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async15756.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.flag,null);

return true;
}));

(cljs.core.async.t_cljs$core$async15756.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"meta15757","meta15757",1452566482,null)], null);
}));

(cljs.core.async.t_cljs$core$async15756.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async15756.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async15756");

(cljs.core.async.t_cljs$core$async15756.cljs$lang$ctorPrWriter = (function (this__5330__auto__,writer__5331__auto__,opt__5332__auto__){
return cljs.core._write(writer__5331__auto__,"cljs.core.async/t_cljs$core$async15756");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async15756.
 */
cljs.core.async.__GT_t_cljs$core$async15756 = (function cljs$core$async$__GT_t_cljs$core$async15756(flag,meta15757){
return (new cljs.core.async.t_cljs$core$async15756(flag,meta15757));
});


cljs.core.async.alt_flag = (function cljs$core$async$alt_flag(){
var flag = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
return (new cljs.core.async.t_cljs$core$async15756(flag,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async15775 = (function (flag,cb,meta15776){
this.flag = flag;
this.cb = cb;
this.meta15776 = meta15776;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async15775.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_15777,meta15776__$1){
var self__ = this;
var _15777__$1 = this;
return (new cljs.core.async.t_cljs$core$async15775(self__.flag,self__.cb,meta15776__$1));
}));

(cljs.core.async.t_cljs$core$async15775.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_15777){
var self__ = this;
var _15777__$1 = this;
return self__.meta15776;
}));

(cljs.core.async.t_cljs$core$async15775.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async15775.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.flag);
}));

(cljs.core.async.t_cljs$core$async15775.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async15775.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.async.impl.protocols.commit(self__.flag);

return self__.cb;
}));

(cljs.core.async.t_cljs$core$async15775.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"cb","cb",-2064487928,null),new cljs.core.Symbol(null,"meta15776","meta15776",1626999875,null)], null);
}));

(cljs.core.async.t_cljs$core$async15775.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async15775.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async15775");

(cljs.core.async.t_cljs$core$async15775.cljs$lang$ctorPrWriter = (function (this__5330__auto__,writer__5331__auto__,opt__5332__auto__){
return cljs.core._write(writer__5331__auto__,"cljs.core.async/t_cljs$core$async15775");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async15775.
 */
cljs.core.async.__GT_t_cljs$core$async15775 = (function cljs$core$async$__GT_t_cljs$core$async15775(flag,cb,meta15776){
return (new cljs.core.async.t_cljs$core$async15775(flag,cb,meta15776));
});


cljs.core.async.alt_handler = (function cljs$core$async$alt_handler(flag,cb){
return (new cljs.core.async.t_cljs$core$async15775(flag,cb,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * returns derefable [val port] if immediate, nil if enqueued
 */
cljs.core.async.do_alts = (function cljs$core$async$do_alts(fret,ports,opts){
if((cljs.core.count(ports) > (0))){
} else {
throw (new Error(["Assert failed: ","alts must have at least one channel operation","\n","(pos? (count ports))"].join('')));
}

var flag = cljs.core.async.alt_flag();
var n = cljs.core.count(ports);
var idxs = cljs.core.async.random_array(n);
var priority = new cljs.core.Keyword(null,"priority","priority",1431093715).cljs$core$IFn$_invoke$arity$1(opts);
var ret = (function (){var i = (0);
while(true){
if((i < n)){
var idx = (cljs.core.truth_(priority)?i:(idxs[i]));
var port = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports,idx);
var wport = ((cljs.core.vector_QMARK_(port))?(port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((0)) : port.call(null,(0))):null);
var vbox = (cljs.core.truth_(wport)?(function (){var val = (port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((1)) : port.call(null,(1)));
return cljs.core.async.impl.protocols.put_BANG_(wport,val,cljs.core.async.alt_handler(flag,((function (i,val,idx,port,wport,flag,n,idxs,priority){
return (function (p1__15782_SHARP_){
var G__15785 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__15782_SHARP_,wport], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__15785) : fret.call(null,G__15785));
});})(i,val,idx,port,wport,flag,n,idxs,priority))
));
})():cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.alt_handler(flag,((function (i,idx,port,wport,flag,n,idxs,priority){
return (function (p1__15783_SHARP_){
var G__15787 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__15783_SHARP_,port], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__15787) : fret.call(null,G__15787));
});})(i,idx,port,wport,flag,n,idxs,priority))
)));
if(cljs.core.truth_(vbox)){
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.deref(vbox),(function (){var or__5045__auto__ = wport;
if(cljs.core.truth_(or__5045__auto__)){
return or__5045__auto__;
} else {
return port;
}
})()], null));
} else {
var G__17522 = (i + (1));
i = G__17522;
continue;
}
} else {
return null;
}
break;
}
})();
var or__5045__auto__ = ret;
if(cljs.core.truth_(or__5045__auto__)){
return or__5045__auto__;
} else {
if(cljs.core.contains_QMARK_(opts,new cljs.core.Keyword(null,"default","default",-1987822328))){
var temp__5804__auto__ = (function (){var and__5043__auto__ = flag.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1(null);
if(cljs.core.truth_(and__5043__auto__)){
return flag.cljs$core$async$impl$protocols$Handler$commit$arity$1(null);
} else {
return and__5043__auto__;
}
})();
if(cljs.core.truth_(temp__5804__auto__)){
var got = temp__5804__auto__;
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"default","default",-1987822328).cljs$core$IFn$_invoke$arity$1(opts),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Completes at most one of several channel operations. Must be called
 * inside a (go ...) block. ports is a vector of channel endpoints,
 * which can be either a channel to take from or a vector of
 *   [channel-to-put-to val-to-put], in any combination. Takes will be
 *   made as if by <!, and puts will be made as if by >!. Unless
 *   the :priority option is true, if more than one port operation is
 *   ready a non-deterministic choice will be made. If no operation is
 *   ready and a :default value is supplied, [default-val :default] will
 *   be returned, otherwise alts! will park until the first operation to
 *   become ready completes. Returns [val port] of the completed
 *   operation, where val is the value taken for takes, and a
 *   boolean (true unless already closed, as per put!) for puts.
 * 
 *   opts are passed as :key val ... Supported options:
 * 
 *   :default val - the value to use if none of the operations are immediately ready
 *   :priority true - (default nil) when true, the operations will be tried in order.
 * 
 *   Note: there is no guarantee that the port exps or val exprs will be
 *   used, nor in what order should they be, so they should not be
 *   depended upon for side effects.
 */
cljs.core.async.alts_BANG_ = (function cljs$core$async$alts_BANG_(var_args){
var args__5775__auto__ = [];
var len__5769__auto___17529 = arguments.length;
var i__5770__auto___17530 = (0);
while(true){
if((i__5770__auto___17530 < len__5769__auto___17529)){
args__5775__auto__.push((arguments[i__5770__auto___17530]));

var G__17531 = (i__5770__auto___17530 + (1));
i__5770__auto___17530 = G__17531;
continue;
} else {
}
break;
}

var argseq__5776__auto__ = ((((1) < args__5775__auto__.length))?(new cljs.core.IndexedSeq(args__5775__auto__.slice((1)),(0),null)):null);
return cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5776__auto__);
});

(cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ports,p__15791){
var map__15792 = p__15791;
var map__15792__$1 = cljs.core.__destructure_map(map__15792);
var opts = map__15792__$1;
throw (new Error("alts! used not in (go ...) block"));
}));

(cljs.core.async.alts_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(cljs.core.async.alts_BANG_.cljs$lang$applyTo = (function (seq15788){
var G__15789 = cljs.core.first(seq15788);
var seq15788__$1 = cljs.core.next(seq15788);
var self__5754__auto__ = this;
return self__5754__auto__.cljs$core$IFn$_invoke$arity$variadic(G__15789,seq15788__$1);
}));

/**
 * Puts a val into port if it's possible to do so immediately.
 *   nil values are not allowed. Never blocks. Returns true if offer succeeds.
 */
cljs.core.async.offer_BANG_ = (function cljs$core$async$offer_BANG_(port,val){
var ret = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes a val from port if it's possible to do so immediately.
 *   Never blocks. Returns value if successful, nil otherwise.
 */
cljs.core.async.poll_BANG_ = (function cljs$core$async$poll_BANG_(port){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes elements from the from channel and supplies them to the to
 * channel. By default, the to channel will be closed when the from
 * channel closes, but can be determined by the close?  parameter. Will
 * stop consuming the from channel if the to channel closes
 */
cljs.core.async.pipe = (function cljs$core$async$pipe(var_args){
var G__15796 = arguments.length;
switch (G__15796) {
case 2:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2 = (function (from,to){
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3(from,to,true);
}));

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3 = (function (from,to,close_QMARK_){
var c__15596__auto___17543 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15597__auto__ = (function (){var switch__15332__auto__ = (function (state_15825){
var state_val_15826 = (state_15825[(1)]);
if((state_val_15826 === (7))){
var inst_15821 = (state_15825[(2)]);
var state_15825__$1 = state_15825;
var statearr_15827_17544 = state_15825__$1;
(statearr_15827_17544[(2)] = inst_15821);

(statearr_15827_17544[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15826 === (1))){
var state_15825__$1 = state_15825;
var statearr_15828_17546 = state_15825__$1;
(statearr_15828_17546[(2)] = null);

(statearr_15828_17546[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15826 === (4))){
var inst_15801 = (state_15825[(7)]);
var inst_15801__$1 = (state_15825[(2)]);
var inst_15802 = (inst_15801__$1 == null);
var state_15825__$1 = (function (){var statearr_15829 = state_15825;
(statearr_15829[(7)] = inst_15801__$1);

return statearr_15829;
})();
if(cljs.core.truth_(inst_15802)){
var statearr_15830_17550 = state_15825__$1;
(statearr_15830_17550[(1)] = (5));

} else {
var statearr_15831_17551 = state_15825__$1;
(statearr_15831_17551[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15826 === (13))){
var state_15825__$1 = state_15825;
var statearr_15832_17552 = state_15825__$1;
(statearr_15832_17552[(2)] = null);

(statearr_15832_17552[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15826 === (6))){
var inst_15801 = (state_15825[(7)]);
var state_15825__$1 = state_15825;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15825__$1,(11),to,inst_15801);
} else {
if((state_val_15826 === (3))){
var inst_15823 = (state_15825[(2)]);
var state_15825__$1 = state_15825;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15825__$1,inst_15823);
} else {
if((state_val_15826 === (12))){
var state_15825__$1 = state_15825;
var statearr_15833_17553 = state_15825__$1;
(statearr_15833_17553[(2)] = null);

(statearr_15833_17553[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15826 === (2))){
var state_15825__$1 = state_15825;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15825__$1,(4),from);
} else {
if((state_val_15826 === (11))){
var inst_15811 = (state_15825[(2)]);
var state_15825__$1 = state_15825;
if(cljs.core.truth_(inst_15811)){
var statearr_15834_17558 = state_15825__$1;
(statearr_15834_17558[(1)] = (12));

} else {
var statearr_15835_17559 = state_15825__$1;
(statearr_15835_17559[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15826 === (9))){
var state_15825__$1 = state_15825;
var statearr_15836_17560 = state_15825__$1;
(statearr_15836_17560[(2)] = null);

(statearr_15836_17560[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15826 === (5))){
var state_15825__$1 = state_15825;
if(cljs.core.truth_(close_QMARK_)){
var statearr_15837_17561 = state_15825__$1;
(statearr_15837_17561[(1)] = (8));

} else {
var statearr_15838_17562 = state_15825__$1;
(statearr_15838_17562[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15826 === (14))){
var inst_15819 = (state_15825[(2)]);
var state_15825__$1 = state_15825;
var statearr_15839_17564 = state_15825__$1;
(statearr_15839_17564[(2)] = inst_15819);

(statearr_15839_17564[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15826 === (10))){
var inst_15808 = (state_15825[(2)]);
var state_15825__$1 = state_15825;
var statearr_15840_17568 = state_15825__$1;
(statearr_15840_17568[(2)] = inst_15808);

(statearr_15840_17568[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15826 === (8))){
var inst_15805 = cljs.core.async.close_BANG_(to);
var state_15825__$1 = state_15825;
var statearr_15841_17569 = state_15825__$1;
(statearr_15841_17569[(2)] = inst_15805);

(statearr_15841_17569[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__15333__auto__ = null;
var cljs$core$async$state_machine__15333__auto____0 = (function (){
var statearr_15842 = [null,null,null,null,null,null,null,null];
(statearr_15842[(0)] = cljs$core$async$state_machine__15333__auto__);

(statearr_15842[(1)] = (1));

return statearr_15842;
});
var cljs$core$async$state_machine__15333__auto____1 = (function (state_15825){
while(true){
var ret_value__15334__auto__ = (function (){try{while(true){
var result__15335__auto__ = switch__15332__auto__(state_15825);
if(cljs.core.keyword_identical_QMARK_(result__15335__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__15335__auto__;
}
break;
}
}catch (e15843){var ex__15336__auto__ = e15843;
var statearr_15844_17570 = state_15825;
(statearr_15844_17570[(2)] = ex__15336__auto__);


if(cljs.core.seq((state_15825[(4)]))){
var statearr_15845_17573 = state_15825;
(statearr_15845_17573[(1)] = cljs.core.first((state_15825[(4)])));

} else {
throw ex__15336__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__15334__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17574 = state_15825;
state_15825 = G__17574;
continue;
} else {
return ret_value__15334__auto__;
}
break;
}
});
cljs$core$async$state_machine__15333__auto__ = function(state_15825){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__15333__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__15333__auto____1.call(this,state_15825);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__15333__auto____0;
cljs$core$async$state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__15333__auto____1;
return cljs$core$async$state_machine__15333__auto__;
})()
})();
var state__15598__auto__ = (function (){var statearr_15846 = f__15597__auto__();
(statearr_15846[(6)] = c__15596__auto___17543);

return statearr_15846;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15598__auto__);
}));


return to;
}));

(cljs.core.async.pipe.cljs$lang$maxFixedArity = 3);

cljs.core.async.pipeline_STAR_ = (function cljs$core$async$pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,type){
if((n > (0))){
} else {
throw (new Error("Assert failed: (pos? n)"));
}

var jobs = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var results = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var process__$1 = (function (p__15851){
var vec__15852 = p__15851;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15852,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15852,(1),null);
var job = vec__15852;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((1),xf,ex_handler);
var c__15596__auto___17577 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15597__auto__ = (function (){var switch__15332__auto__ = (function (state_15859){
var state_val_15860 = (state_15859[(1)]);
if((state_val_15860 === (1))){
var state_15859__$1 = state_15859;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15859__$1,(2),res,v);
} else {
if((state_val_15860 === (2))){
var inst_15856 = (state_15859[(2)]);
var inst_15857 = cljs.core.async.close_BANG_(res);
var state_15859__$1 = (function (){var statearr_15861 = state_15859;
(statearr_15861[(7)] = inst_15856);

return statearr_15861;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_15859__$1,inst_15857);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____0 = (function (){
var statearr_15863 = [null,null,null,null,null,null,null,null];
(statearr_15863[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__);

(statearr_15863[(1)] = (1));

return statearr_15863;
});
var cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____1 = (function (state_15859){
while(true){
var ret_value__15334__auto__ = (function (){try{while(true){
var result__15335__auto__ = switch__15332__auto__(state_15859);
if(cljs.core.keyword_identical_QMARK_(result__15335__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__15335__auto__;
}
break;
}
}catch (e15865){var ex__15336__auto__ = e15865;
var statearr_15866_17581 = state_15859;
(statearr_15866_17581[(2)] = ex__15336__auto__);


if(cljs.core.seq((state_15859[(4)]))){
var statearr_15867_17585 = state_15859;
(statearr_15867_17585[(1)] = cljs.core.first((state_15859[(4)])));

} else {
throw ex__15336__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__15334__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17586 = state_15859;
state_15859 = G__17586;
continue;
} else {
return ret_value__15334__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__ = function(state_15859){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____1.call(this,state_15859);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__;
})()
})();
var state__15598__auto__ = (function (){var statearr_15869 = f__15597__auto__();
(statearr_15869[(6)] = c__15596__auto___17577);

return statearr_15869;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15598__auto__);
}));


cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var async = (function (p__15871){
var vec__15873 = p__15871;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15873,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15873,(1),null);
var job = vec__15873;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
(xf.cljs$core$IFn$_invoke$arity$2 ? xf.cljs$core$IFn$_invoke$arity$2(v,res) : xf.call(null,v,res));

cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var n__5636__auto___17587 = n;
var __17588 = (0);
while(true){
if((__17588 < n__5636__auto___17587)){
var G__15876_17589 = type;
var G__15876_17590__$1 = (((G__15876_17589 instanceof cljs.core.Keyword))?G__15876_17589.fqn:null);
switch (G__15876_17590__$1) {
case "compute":
var c__15596__auto___17592 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__17588,c__15596__auto___17592,G__15876_17589,G__15876_17590__$1,n__5636__auto___17587,jobs,results,process__$1,async){
return (function (){
var f__15597__auto__ = (function (){var switch__15332__auto__ = ((function (__17588,c__15596__auto___17592,G__15876_17589,G__15876_17590__$1,n__5636__auto___17587,jobs,results,process__$1,async){
return (function (state_15890){
var state_val_15891 = (state_15890[(1)]);
if((state_val_15891 === (1))){
var state_15890__$1 = state_15890;
var statearr_15894_17593 = state_15890__$1;
(statearr_15894_17593[(2)] = null);

(statearr_15894_17593[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15891 === (2))){
var state_15890__$1 = state_15890;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15890__$1,(4),jobs);
} else {
if((state_val_15891 === (3))){
var inst_15888 = (state_15890[(2)]);
var state_15890__$1 = state_15890;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15890__$1,inst_15888);
} else {
if((state_val_15891 === (4))){
var inst_15879 = (state_15890[(2)]);
var inst_15880 = process__$1(inst_15879);
var state_15890__$1 = state_15890;
if(cljs.core.truth_(inst_15880)){
var statearr_15896_17594 = state_15890__$1;
(statearr_15896_17594[(1)] = (5));

} else {
var statearr_15897_17595 = state_15890__$1;
(statearr_15897_17595[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15891 === (5))){
var state_15890__$1 = state_15890;
var statearr_15898_17596 = state_15890__$1;
(statearr_15898_17596[(2)] = null);

(statearr_15898_17596[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15891 === (6))){
var state_15890__$1 = state_15890;
var statearr_15899_17597 = state_15890__$1;
(statearr_15899_17597[(2)] = null);

(statearr_15899_17597[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15891 === (7))){
var inst_15886 = (state_15890[(2)]);
var state_15890__$1 = state_15890;
var statearr_15901_17598 = state_15890__$1;
(statearr_15901_17598[(2)] = inst_15886);

(statearr_15901_17598[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__17588,c__15596__auto___17592,G__15876_17589,G__15876_17590__$1,n__5636__auto___17587,jobs,results,process__$1,async))
;
return ((function (__17588,switch__15332__auto__,c__15596__auto___17592,G__15876_17589,G__15876_17590__$1,n__5636__auto___17587,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____0 = (function (){
var statearr_15903 = [null,null,null,null,null,null,null];
(statearr_15903[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__);

(statearr_15903[(1)] = (1));

return statearr_15903;
});
var cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____1 = (function (state_15890){
while(true){
var ret_value__15334__auto__ = (function (){try{while(true){
var result__15335__auto__ = switch__15332__auto__(state_15890);
if(cljs.core.keyword_identical_QMARK_(result__15335__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__15335__auto__;
}
break;
}
}catch (e15906){var ex__15336__auto__ = e15906;
var statearr_15907_17599 = state_15890;
(statearr_15907_17599[(2)] = ex__15336__auto__);


if(cljs.core.seq((state_15890[(4)]))){
var statearr_15910_17600 = state_15890;
(statearr_15910_17600[(1)] = cljs.core.first((state_15890[(4)])));

} else {
throw ex__15336__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__15334__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17601 = state_15890;
state_15890 = G__17601;
continue;
} else {
return ret_value__15334__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__ = function(state_15890){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____1.call(this,state_15890);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__;
})()
;})(__17588,switch__15332__auto__,c__15596__auto___17592,G__15876_17589,G__15876_17590__$1,n__5636__auto___17587,jobs,results,process__$1,async))
})();
var state__15598__auto__ = (function (){var statearr_15914 = f__15597__auto__();
(statearr_15914[(6)] = c__15596__auto___17592);

return statearr_15914;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15598__auto__);
});})(__17588,c__15596__auto___17592,G__15876_17589,G__15876_17590__$1,n__5636__auto___17587,jobs,results,process__$1,async))
);


break;
case "async":
var c__15596__auto___17602 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__17588,c__15596__auto___17602,G__15876_17589,G__15876_17590__$1,n__5636__auto___17587,jobs,results,process__$1,async){
return (function (){
var f__15597__auto__ = (function (){var switch__15332__auto__ = ((function (__17588,c__15596__auto___17602,G__15876_17589,G__15876_17590__$1,n__5636__auto___17587,jobs,results,process__$1,async){
return (function (state_15934){
var state_val_15935 = (state_15934[(1)]);
if((state_val_15935 === (1))){
var state_15934__$1 = state_15934;
var statearr_15941_17603 = state_15934__$1;
(statearr_15941_17603[(2)] = null);

(statearr_15941_17603[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15935 === (2))){
var state_15934__$1 = state_15934;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15934__$1,(4),jobs);
} else {
if((state_val_15935 === (3))){
var inst_15932 = (state_15934[(2)]);
var state_15934__$1 = state_15934;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15934__$1,inst_15932);
} else {
if((state_val_15935 === (4))){
var inst_15922 = (state_15934[(2)]);
var inst_15923 = async(inst_15922);
var state_15934__$1 = state_15934;
if(cljs.core.truth_(inst_15923)){
var statearr_15942_17604 = state_15934__$1;
(statearr_15942_17604[(1)] = (5));

} else {
var statearr_15943_17605 = state_15934__$1;
(statearr_15943_17605[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15935 === (5))){
var state_15934__$1 = state_15934;
var statearr_15945_17606 = state_15934__$1;
(statearr_15945_17606[(2)] = null);

(statearr_15945_17606[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15935 === (6))){
var state_15934__$1 = state_15934;
var statearr_15949_17607 = state_15934__$1;
(statearr_15949_17607[(2)] = null);

(statearr_15949_17607[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15935 === (7))){
var inst_15930 = (state_15934[(2)]);
var state_15934__$1 = state_15934;
var statearr_15950_17608 = state_15934__$1;
(statearr_15950_17608[(2)] = inst_15930);

(statearr_15950_17608[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__17588,c__15596__auto___17602,G__15876_17589,G__15876_17590__$1,n__5636__auto___17587,jobs,results,process__$1,async))
;
return ((function (__17588,switch__15332__auto__,c__15596__auto___17602,G__15876_17589,G__15876_17590__$1,n__5636__auto___17587,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____0 = (function (){
var statearr_15951 = [null,null,null,null,null,null,null];
(statearr_15951[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__);

(statearr_15951[(1)] = (1));

return statearr_15951;
});
var cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____1 = (function (state_15934){
while(true){
var ret_value__15334__auto__ = (function (){try{while(true){
var result__15335__auto__ = switch__15332__auto__(state_15934);
if(cljs.core.keyword_identical_QMARK_(result__15335__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__15335__auto__;
}
break;
}
}catch (e15952){var ex__15336__auto__ = e15952;
var statearr_15953_17609 = state_15934;
(statearr_15953_17609[(2)] = ex__15336__auto__);


if(cljs.core.seq((state_15934[(4)]))){
var statearr_15954_17610 = state_15934;
(statearr_15954_17610[(1)] = cljs.core.first((state_15934[(4)])));

} else {
throw ex__15336__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__15334__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17611 = state_15934;
state_15934 = G__17611;
continue;
} else {
return ret_value__15334__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__ = function(state_15934){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____1.call(this,state_15934);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__;
})()
;})(__17588,switch__15332__auto__,c__15596__auto___17602,G__15876_17589,G__15876_17590__$1,n__5636__auto___17587,jobs,results,process__$1,async))
})();
var state__15598__auto__ = (function (){var statearr_15959 = f__15597__auto__();
(statearr_15959[(6)] = c__15596__auto___17602);

return statearr_15959;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15598__auto__);
});})(__17588,c__15596__auto___17602,G__15876_17589,G__15876_17590__$1,n__5636__auto___17587,jobs,results,process__$1,async))
);


break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__15876_17590__$1)].join('')));

}

var G__17612 = (__17588 + (1));
__17588 = G__17612;
continue;
} else {
}
break;
}

var c__15596__auto___17613 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15597__auto__ = (function (){var switch__15332__auto__ = (function (state_15981){
var state_val_15982 = (state_15981[(1)]);
if((state_val_15982 === (7))){
var inst_15977 = (state_15981[(2)]);
var state_15981__$1 = state_15981;
var statearr_15990_17614 = state_15981__$1;
(statearr_15990_17614[(2)] = inst_15977);

(statearr_15990_17614[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15982 === (1))){
var state_15981__$1 = state_15981;
var statearr_15991_17615 = state_15981__$1;
(statearr_15991_17615[(2)] = null);

(statearr_15991_17615[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15982 === (4))){
var inst_15962 = (state_15981[(7)]);
var inst_15962__$1 = (state_15981[(2)]);
var inst_15963 = (inst_15962__$1 == null);
var state_15981__$1 = (function (){var statearr_15992 = state_15981;
(statearr_15992[(7)] = inst_15962__$1);

return statearr_15992;
})();
if(cljs.core.truth_(inst_15963)){
var statearr_15993_17616 = state_15981__$1;
(statearr_15993_17616[(1)] = (5));

} else {
var statearr_15994_17617 = state_15981__$1;
(statearr_15994_17617[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15982 === (6))){
var inst_15962 = (state_15981[(7)]);
var inst_15967 = (state_15981[(8)]);
var inst_15967__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var inst_15968 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_15969 = [inst_15962,inst_15967__$1];
var inst_15970 = (new cljs.core.PersistentVector(null,2,(5),inst_15968,inst_15969,null));
var state_15981__$1 = (function (){var statearr_15995 = state_15981;
(statearr_15995[(8)] = inst_15967__$1);

return statearr_15995;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15981__$1,(8),jobs,inst_15970);
} else {
if((state_val_15982 === (3))){
var inst_15979 = (state_15981[(2)]);
var state_15981__$1 = state_15981;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15981__$1,inst_15979);
} else {
if((state_val_15982 === (2))){
var state_15981__$1 = state_15981;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15981__$1,(4),from);
} else {
if((state_val_15982 === (9))){
var inst_15974 = (state_15981[(2)]);
var state_15981__$1 = (function (){var statearr_15997 = state_15981;
(statearr_15997[(9)] = inst_15974);

return statearr_15997;
})();
var statearr_16001_17618 = state_15981__$1;
(statearr_16001_17618[(2)] = null);

(statearr_16001_17618[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15982 === (5))){
var inst_15965 = cljs.core.async.close_BANG_(jobs);
var state_15981__$1 = state_15981;
var statearr_16005_17619 = state_15981__$1;
(statearr_16005_17619[(2)] = inst_15965);

(statearr_16005_17619[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15982 === (8))){
var inst_15967 = (state_15981[(8)]);
var inst_15972 = (state_15981[(2)]);
var state_15981__$1 = (function (){var statearr_16006 = state_15981;
(statearr_16006[(10)] = inst_15972);

return statearr_16006;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15981__$1,(9),results,inst_15967);
} else {
return null;
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____0 = (function (){
var statearr_16011 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_16011[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__);

(statearr_16011[(1)] = (1));

return statearr_16011;
});
var cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____1 = (function (state_15981){
while(true){
var ret_value__15334__auto__ = (function (){try{while(true){
var result__15335__auto__ = switch__15332__auto__(state_15981);
if(cljs.core.keyword_identical_QMARK_(result__15335__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__15335__auto__;
}
break;
}
}catch (e16012){var ex__15336__auto__ = e16012;
var statearr_16013_17620 = state_15981;
(statearr_16013_17620[(2)] = ex__15336__auto__);


if(cljs.core.seq((state_15981[(4)]))){
var statearr_16014_17621 = state_15981;
(statearr_16014_17621[(1)] = cljs.core.first((state_15981[(4)])));

} else {
throw ex__15336__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__15334__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17622 = state_15981;
state_15981 = G__17622;
continue;
} else {
return ret_value__15334__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__ = function(state_15981){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____1.call(this,state_15981);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__;
})()
})();
var state__15598__auto__ = (function (){var statearr_16015 = f__15597__auto__();
(statearr_16015[(6)] = c__15596__auto___17613);

return statearr_16015;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15598__auto__);
}));


var c__15596__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15597__auto__ = (function (){var switch__15332__auto__ = (function (state_16063){
var state_val_16064 = (state_16063[(1)]);
if((state_val_16064 === (7))){
var inst_16059 = (state_16063[(2)]);
var state_16063__$1 = state_16063;
var statearr_16068_17623 = state_16063__$1;
(statearr_16068_17623[(2)] = inst_16059);

(statearr_16068_17623[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16064 === (20))){
var state_16063__$1 = state_16063;
var statearr_16070_17624 = state_16063__$1;
(statearr_16070_17624[(2)] = null);

(statearr_16070_17624[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16064 === (1))){
var state_16063__$1 = state_16063;
var statearr_16077_17625 = state_16063__$1;
(statearr_16077_17625[(2)] = null);

(statearr_16077_17625[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16064 === (4))){
var inst_16021 = (state_16063[(7)]);
var inst_16021__$1 = (state_16063[(2)]);
var inst_16022 = (inst_16021__$1 == null);
var state_16063__$1 = (function (){var statearr_16078 = state_16063;
(statearr_16078[(7)] = inst_16021__$1);

return statearr_16078;
})();
if(cljs.core.truth_(inst_16022)){
var statearr_16079_17626 = state_16063__$1;
(statearr_16079_17626[(1)] = (5));

} else {
var statearr_16080_17627 = state_16063__$1;
(statearr_16080_17627[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16064 === (15))){
var inst_16034 = (state_16063[(8)]);
var state_16063__$1 = state_16063;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16063__$1,(18),to,inst_16034);
} else {
if((state_val_16064 === (21))){
var inst_16054 = (state_16063[(2)]);
var state_16063__$1 = state_16063;
var statearr_16081_17628 = state_16063__$1;
(statearr_16081_17628[(2)] = inst_16054);

(statearr_16081_17628[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16064 === (13))){
var inst_16056 = (state_16063[(2)]);
var state_16063__$1 = (function (){var statearr_16082 = state_16063;
(statearr_16082[(9)] = inst_16056);

return statearr_16082;
})();
var statearr_16083_17629 = state_16063__$1;
(statearr_16083_17629[(2)] = null);

(statearr_16083_17629[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16064 === (6))){
var inst_16021 = (state_16063[(7)]);
var state_16063__$1 = state_16063;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16063__$1,(11),inst_16021);
} else {
if((state_val_16064 === (17))){
var inst_16043 = (state_16063[(2)]);
var state_16063__$1 = state_16063;
if(cljs.core.truth_(inst_16043)){
var statearr_16084_17630 = state_16063__$1;
(statearr_16084_17630[(1)] = (19));

} else {
var statearr_16085_17631 = state_16063__$1;
(statearr_16085_17631[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16064 === (3))){
var inst_16061 = (state_16063[(2)]);
var state_16063__$1 = state_16063;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16063__$1,inst_16061);
} else {
if((state_val_16064 === (12))){
var inst_16031 = (state_16063[(10)]);
var state_16063__$1 = state_16063;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16063__$1,(14),inst_16031);
} else {
if((state_val_16064 === (2))){
var state_16063__$1 = state_16063;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16063__$1,(4),results);
} else {
if((state_val_16064 === (19))){
var state_16063__$1 = state_16063;
var statearr_16086_17632 = state_16063__$1;
(statearr_16086_17632[(2)] = null);

(statearr_16086_17632[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16064 === (11))){
var inst_16031 = (state_16063[(2)]);
var state_16063__$1 = (function (){var statearr_16087 = state_16063;
(statearr_16087[(10)] = inst_16031);

return statearr_16087;
})();
var statearr_16088_17633 = state_16063__$1;
(statearr_16088_17633[(2)] = null);

(statearr_16088_17633[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16064 === (9))){
var state_16063__$1 = state_16063;
var statearr_16089_17634 = state_16063__$1;
(statearr_16089_17634[(2)] = null);

(statearr_16089_17634[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16064 === (5))){
var state_16063__$1 = state_16063;
if(cljs.core.truth_(close_QMARK_)){
var statearr_16090_17635 = state_16063__$1;
(statearr_16090_17635[(1)] = (8));

} else {
var statearr_16091_17636 = state_16063__$1;
(statearr_16091_17636[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16064 === (14))){
var inst_16034 = (state_16063[(8)]);
var inst_16036 = (state_16063[(11)]);
var inst_16034__$1 = (state_16063[(2)]);
var inst_16035 = (inst_16034__$1 == null);
var inst_16036__$1 = cljs.core.not(inst_16035);
var state_16063__$1 = (function (){var statearr_16092 = state_16063;
(statearr_16092[(8)] = inst_16034__$1);

(statearr_16092[(11)] = inst_16036__$1);

return statearr_16092;
})();
if(inst_16036__$1){
var statearr_16094_17637 = state_16063__$1;
(statearr_16094_17637[(1)] = (15));

} else {
var statearr_16096_17638 = state_16063__$1;
(statearr_16096_17638[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16064 === (16))){
var inst_16036 = (state_16063[(11)]);
var state_16063__$1 = state_16063;
var statearr_16097_17639 = state_16063__$1;
(statearr_16097_17639[(2)] = inst_16036);

(statearr_16097_17639[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16064 === (10))){
var inst_16028 = (state_16063[(2)]);
var state_16063__$1 = state_16063;
var statearr_16098_17640 = state_16063__$1;
(statearr_16098_17640[(2)] = inst_16028);

(statearr_16098_17640[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16064 === (18))){
var inst_16040 = (state_16063[(2)]);
var state_16063__$1 = state_16063;
var statearr_16099_17641 = state_16063__$1;
(statearr_16099_17641[(2)] = inst_16040);

(statearr_16099_17641[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16064 === (8))){
var inst_16025 = cljs.core.async.close_BANG_(to);
var state_16063__$1 = state_16063;
var statearr_16102_17642 = state_16063__$1;
(statearr_16102_17642[(2)] = inst_16025);

(statearr_16102_17642[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____0 = (function (){
var statearr_16103 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_16103[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__);

(statearr_16103[(1)] = (1));

return statearr_16103;
});
var cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____1 = (function (state_16063){
while(true){
var ret_value__15334__auto__ = (function (){try{while(true){
var result__15335__auto__ = switch__15332__auto__(state_16063);
if(cljs.core.keyword_identical_QMARK_(result__15335__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__15335__auto__;
}
break;
}
}catch (e16104){var ex__15336__auto__ = e16104;
var statearr_16105_17643 = state_16063;
(statearr_16105_17643[(2)] = ex__15336__auto__);


if(cljs.core.seq((state_16063[(4)]))){
var statearr_16106_17644 = state_16063;
(statearr_16106_17644[(1)] = cljs.core.first((state_16063[(4)])));

} else {
throw ex__15336__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__15334__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17645 = state_16063;
state_16063 = G__17645;
continue;
} else {
return ret_value__15334__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__ = function(state_16063){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____1.call(this,state_16063);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__15333__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__15333__auto__;
})()
})();
var state__15598__auto__ = (function (){var statearr_16114 = f__15597__auto__();
(statearr_16114[(6)] = c__15596__auto__);

return statearr_16114;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15598__auto__);
}));

return c__15596__auto__;
});
/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the async function af, with parallelism n. af
 *   must be a function of two arguments, the first an input value and
 *   the second a channel on which to place the result(s). The
 *   presumption is that af will return immediately, having launched some
 *   asynchronous operation whose completion/callback will put results on
 *   the channel, then close! it. Outputs will be returned in order
 *   relative to the inputs. By default, the to channel will be closed
 *   when the from channel closes, but can be determined by the close?
 *   parameter. Will stop consuming the from channel if the to channel
 *   closes. See also pipeline, pipeline-blocking.
 */
cljs.core.async.pipeline_async = (function cljs$core$async$pipeline_async(var_args){
var G__16131 = arguments.length;
switch (G__16131) {
case 4:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4 = (function (n,to,af,from){
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5(n,to,af,from,true);
}));

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5 = (function (n,to,af,from,close_QMARK_){
return cljs.core.async.pipeline_STAR_(n,to,af,from,close_QMARK_,null,new cljs.core.Keyword(null,"async","async",1050769601));
}));

(cljs.core.async.pipeline_async.cljs$lang$maxFixedArity = 5);

/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the transducer xf, with parallelism n. Because
 *   it is parallel, the transducer will be applied independently to each
 *   element, not across elements, and may produce zero or more outputs
 *   per input.  Outputs will be returned in order relative to the
 *   inputs. By default, the to channel will be closed when the from
 *   channel closes, but can be determined by the close?  parameter. Will
 *   stop consuming the from channel if the to channel closes.
 * 
 *   Note this is supplied for API compatibility with the Clojure version.
 *   Values of N > 1 will not result in actual concurrency in a
 *   single-threaded runtime.
 */
cljs.core.async.pipeline = (function cljs$core$async$pipeline(var_args){
var G__16139 = arguments.length;
switch (G__16139) {
case 4:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
case 6:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4 = (function (n,to,xf,from){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5(n,to,xf,from,true);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5 = (function (n,to,xf,from,close_QMARK_){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6(n,to,xf,from,close_QMARK_,null);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6 = (function (n,to,xf,from,close_QMARK_,ex_handler){
return cljs.core.async.pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,new cljs.core.Keyword(null,"compute","compute",1555393130));
}));

(cljs.core.async.pipeline.cljs$lang$maxFixedArity = 6);

/**
 * Takes a predicate and a source channel and returns a vector of two
 *   channels, the first of which will contain the values for which the
 *   predicate returned true, the second those for which it returned
 *   false.
 * 
 *   The out channels will be unbuffered by default, or two buf-or-ns can
 *   be supplied. The channels will close after the source channel has
 *   closed.
 */
cljs.core.async.split = (function cljs$core$async$split(var_args){
var G__16141 = arguments.length;
switch (G__16141) {
case 2:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4(p,ch,null,null);
}));

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$4 = (function (p,ch,t_buf_or_n,f_buf_or_n){
var tc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(t_buf_or_n);
var fc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(f_buf_or_n);
var c__15596__auto___17649 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15597__auto__ = (function (){var switch__15332__auto__ = (function (state_16174){
var state_val_16175 = (state_16174[(1)]);
if((state_val_16175 === (7))){
var inst_16170 = (state_16174[(2)]);
var state_16174__$1 = state_16174;
var statearr_16179_17650 = state_16174__$1;
(statearr_16179_17650[(2)] = inst_16170);

(statearr_16179_17650[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16175 === (1))){
var state_16174__$1 = state_16174;
var statearr_16180_17651 = state_16174__$1;
(statearr_16180_17651[(2)] = null);

(statearr_16180_17651[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16175 === (4))){
var inst_16148 = (state_16174[(7)]);
var inst_16148__$1 = (state_16174[(2)]);
var inst_16149 = (inst_16148__$1 == null);
var state_16174__$1 = (function (){var statearr_16185 = state_16174;
(statearr_16185[(7)] = inst_16148__$1);

return statearr_16185;
})();
if(cljs.core.truth_(inst_16149)){
var statearr_16186_17652 = state_16174__$1;
(statearr_16186_17652[(1)] = (5));

} else {
var statearr_16187_17653 = state_16174__$1;
(statearr_16187_17653[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16175 === (13))){
var state_16174__$1 = state_16174;
var statearr_16188_17654 = state_16174__$1;
(statearr_16188_17654[(2)] = null);

(statearr_16188_17654[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16175 === (6))){
var inst_16148 = (state_16174[(7)]);
var inst_16157 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_16148) : p.call(null,inst_16148));
var state_16174__$1 = state_16174;
if(cljs.core.truth_(inst_16157)){
var statearr_16189_17655 = state_16174__$1;
(statearr_16189_17655[(1)] = (9));

} else {
var statearr_16193_17656 = state_16174__$1;
(statearr_16193_17656[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16175 === (3))){
var inst_16172 = (state_16174[(2)]);
var state_16174__$1 = state_16174;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16174__$1,inst_16172);
} else {
if((state_val_16175 === (12))){
var state_16174__$1 = state_16174;
var statearr_16194_17657 = state_16174__$1;
(statearr_16194_17657[(2)] = null);

(statearr_16194_17657[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16175 === (2))){
var state_16174__$1 = state_16174;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16174__$1,(4),ch);
} else {
if((state_val_16175 === (11))){
var inst_16148 = (state_16174[(7)]);
var inst_16161 = (state_16174[(2)]);
var state_16174__$1 = state_16174;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16174__$1,(8),inst_16161,inst_16148);
} else {
if((state_val_16175 === (9))){
var state_16174__$1 = state_16174;
var statearr_16198_17659 = state_16174__$1;
(statearr_16198_17659[(2)] = tc);

(statearr_16198_17659[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16175 === (5))){
var inst_16151 = cljs.core.async.close_BANG_(tc);
var inst_16152 = cljs.core.async.close_BANG_(fc);
var state_16174__$1 = (function (){var statearr_16199 = state_16174;
(statearr_16199[(8)] = inst_16151);

return statearr_16199;
})();
var statearr_16200_17663 = state_16174__$1;
(statearr_16200_17663[(2)] = inst_16152);

(statearr_16200_17663[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16175 === (14))){
var inst_16168 = (state_16174[(2)]);
var state_16174__$1 = state_16174;
var statearr_16201_17664 = state_16174__$1;
(statearr_16201_17664[(2)] = inst_16168);

(statearr_16201_17664[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16175 === (10))){
var state_16174__$1 = state_16174;
var statearr_16202_17665 = state_16174__$1;
(statearr_16202_17665[(2)] = fc);

(statearr_16202_17665[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16175 === (8))){
var inst_16163 = (state_16174[(2)]);
var state_16174__$1 = state_16174;
if(cljs.core.truth_(inst_16163)){
var statearr_16203_17666 = state_16174__$1;
(statearr_16203_17666[(1)] = (12));

} else {
var statearr_16204_17667 = state_16174__$1;
(statearr_16204_17667[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__15333__auto__ = null;
var cljs$core$async$state_machine__15333__auto____0 = (function (){
var statearr_16205 = [null,null,null,null,null,null,null,null,null];
(statearr_16205[(0)] = cljs$core$async$state_machine__15333__auto__);

(statearr_16205[(1)] = (1));

return statearr_16205;
});
var cljs$core$async$state_machine__15333__auto____1 = (function (state_16174){
while(true){
var ret_value__15334__auto__ = (function (){try{while(true){
var result__15335__auto__ = switch__15332__auto__(state_16174);
if(cljs.core.keyword_identical_QMARK_(result__15335__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__15335__auto__;
}
break;
}
}catch (e16206){var ex__15336__auto__ = e16206;
var statearr_16207_17668 = state_16174;
(statearr_16207_17668[(2)] = ex__15336__auto__);


if(cljs.core.seq((state_16174[(4)]))){
var statearr_16208_17669 = state_16174;
(statearr_16208_17669[(1)] = cljs.core.first((state_16174[(4)])));

} else {
throw ex__15336__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__15334__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17670 = state_16174;
state_16174 = G__17670;
continue;
} else {
return ret_value__15334__auto__;
}
break;
}
});
cljs$core$async$state_machine__15333__auto__ = function(state_16174){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__15333__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__15333__auto____1.call(this,state_16174);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__15333__auto____0;
cljs$core$async$state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__15333__auto____1;
return cljs$core$async$state_machine__15333__auto__;
})()
})();
var state__15598__auto__ = (function (){var statearr_16209 = f__15597__auto__();
(statearr_16209[(6)] = c__15596__auto___17649);

return statearr_16209;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15598__auto__);
}));


return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [tc,fc], null);
}));

(cljs.core.async.split.cljs$lang$maxFixedArity = 4);

/**
 * f should be a function of 2 arguments. Returns a channel containing
 *   the single result of applying f to init and the first item from the
 *   channel, then applying f to that result and the 2nd item, etc. If
 *   the channel closes without yielding items, returns init and f is not
 *   called. ch must close before reduce produces a result.
 */
cljs.core.async.reduce = (function cljs$core$async$reduce(f,init,ch){
var c__15596__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15597__auto__ = (function (){var switch__15332__auto__ = (function (state_16231){
var state_val_16232 = (state_16231[(1)]);
if((state_val_16232 === (7))){
var inst_16227 = (state_16231[(2)]);
var state_16231__$1 = state_16231;
var statearr_16233_17671 = state_16231__$1;
(statearr_16233_17671[(2)] = inst_16227);

(statearr_16233_17671[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16232 === (1))){
var inst_16210 = init;
var inst_16211 = inst_16210;
var state_16231__$1 = (function (){var statearr_16234 = state_16231;
(statearr_16234[(7)] = inst_16211);

return statearr_16234;
})();
var statearr_16235_17672 = state_16231__$1;
(statearr_16235_17672[(2)] = null);

(statearr_16235_17672[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16232 === (4))){
var inst_16214 = (state_16231[(8)]);
var inst_16214__$1 = (state_16231[(2)]);
var inst_16215 = (inst_16214__$1 == null);
var state_16231__$1 = (function (){var statearr_16236 = state_16231;
(statearr_16236[(8)] = inst_16214__$1);

return statearr_16236;
})();
if(cljs.core.truth_(inst_16215)){
var statearr_16237_17673 = state_16231__$1;
(statearr_16237_17673[(1)] = (5));

} else {
var statearr_16238_17674 = state_16231__$1;
(statearr_16238_17674[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16232 === (6))){
var inst_16211 = (state_16231[(7)]);
var inst_16214 = (state_16231[(8)]);
var inst_16218 = (state_16231[(9)]);
var inst_16218__$1 = (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(inst_16211,inst_16214) : f.call(null,inst_16211,inst_16214));
var inst_16219 = cljs.core.reduced_QMARK_(inst_16218__$1);
var state_16231__$1 = (function (){var statearr_16239 = state_16231;
(statearr_16239[(9)] = inst_16218__$1);

return statearr_16239;
})();
if(inst_16219){
var statearr_16240_17675 = state_16231__$1;
(statearr_16240_17675[(1)] = (8));

} else {
var statearr_16241_17676 = state_16231__$1;
(statearr_16241_17676[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16232 === (3))){
var inst_16229 = (state_16231[(2)]);
var state_16231__$1 = state_16231;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16231__$1,inst_16229);
} else {
if((state_val_16232 === (2))){
var state_16231__$1 = state_16231;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16231__$1,(4),ch);
} else {
if((state_val_16232 === (9))){
var inst_16218 = (state_16231[(9)]);
var inst_16211 = inst_16218;
var state_16231__$1 = (function (){var statearr_16242 = state_16231;
(statearr_16242[(7)] = inst_16211);

return statearr_16242;
})();
var statearr_16243_17677 = state_16231__$1;
(statearr_16243_17677[(2)] = null);

(statearr_16243_17677[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16232 === (5))){
var inst_16211 = (state_16231[(7)]);
var state_16231__$1 = state_16231;
var statearr_16244_17678 = state_16231__$1;
(statearr_16244_17678[(2)] = inst_16211);

(statearr_16244_17678[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16232 === (10))){
var inst_16225 = (state_16231[(2)]);
var state_16231__$1 = state_16231;
var statearr_16245_17679 = state_16231__$1;
(statearr_16245_17679[(2)] = inst_16225);

(statearr_16245_17679[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16232 === (8))){
var inst_16218 = (state_16231[(9)]);
var inst_16221 = cljs.core.deref(inst_16218);
var state_16231__$1 = state_16231;
var statearr_16246_17680 = state_16231__$1;
(statearr_16246_17680[(2)] = inst_16221);

(statearr_16246_17680[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$reduce_$_state_machine__15333__auto__ = null;
var cljs$core$async$reduce_$_state_machine__15333__auto____0 = (function (){
var statearr_16248 = [null,null,null,null,null,null,null,null,null,null];
(statearr_16248[(0)] = cljs$core$async$reduce_$_state_machine__15333__auto__);

(statearr_16248[(1)] = (1));

return statearr_16248;
});
var cljs$core$async$reduce_$_state_machine__15333__auto____1 = (function (state_16231){
while(true){
var ret_value__15334__auto__ = (function (){try{while(true){
var result__15335__auto__ = switch__15332__auto__(state_16231);
if(cljs.core.keyword_identical_QMARK_(result__15335__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__15335__auto__;
}
break;
}
}catch (e16249){var ex__15336__auto__ = e16249;
var statearr_16250_17681 = state_16231;
(statearr_16250_17681[(2)] = ex__15336__auto__);


if(cljs.core.seq((state_16231[(4)]))){
var statearr_16251_17682 = state_16231;
(statearr_16251_17682[(1)] = cljs.core.first((state_16231[(4)])));

} else {
throw ex__15336__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__15334__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17683 = state_16231;
state_16231 = G__17683;
continue;
} else {
return ret_value__15334__auto__;
}
break;
}
});
cljs$core$async$reduce_$_state_machine__15333__auto__ = function(state_16231){
switch(arguments.length){
case 0:
return cljs$core$async$reduce_$_state_machine__15333__auto____0.call(this);
case 1:
return cljs$core$async$reduce_$_state_machine__15333__auto____1.call(this,state_16231);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$reduce_$_state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$reduce_$_state_machine__15333__auto____0;
cljs$core$async$reduce_$_state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$reduce_$_state_machine__15333__auto____1;
return cljs$core$async$reduce_$_state_machine__15333__auto__;
})()
})();
var state__15598__auto__ = (function (){var statearr_16252 = f__15597__auto__();
(statearr_16252[(6)] = c__15596__auto__);

return statearr_16252;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15598__auto__);
}));

return c__15596__auto__;
});
/**
 * async/reduces a channel with a transformation (xform f).
 *   Returns a channel containing the result.  ch must close before
 *   transduce produces a result.
 */
cljs.core.async.transduce = (function cljs$core$async$transduce(xform,f,init,ch){
var f__$1 = (xform.cljs$core$IFn$_invoke$arity$1 ? xform.cljs$core$IFn$_invoke$arity$1(f) : xform.call(null,f));
var c__15596__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15597__auto__ = (function (){var switch__15332__auto__ = (function (state_16258){
var state_val_16259 = (state_16258[(1)]);
if((state_val_16259 === (1))){
var inst_16253 = cljs.core.async.reduce(f__$1,init,ch);
var state_16258__$1 = state_16258;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16258__$1,(2),inst_16253);
} else {
if((state_val_16259 === (2))){
var inst_16255 = (state_16258[(2)]);
var inst_16256 = (f__$1.cljs$core$IFn$_invoke$arity$1 ? f__$1.cljs$core$IFn$_invoke$arity$1(inst_16255) : f__$1.call(null,inst_16255));
var state_16258__$1 = state_16258;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16258__$1,inst_16256);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$transduce_$_state_machine__15333__auto__ = null;
var cljs$core$async$transduce_$_state_machine__15333__auto____0 = (function (){
var statearr_16260 = [null,null,null,null,null,null,null];
(statearr_16260[(0)] = cljs$core$async$transduce_$_state_machine__15333__auto__);

(statearr_16260[(1)] = (1));

return statearr_16260;
});
var cljs$core$async$transduce_$_state_machine__15333__auto____1 = (function (state_16258){
while(true){
var ret_value__15334__auto__ = (function (){try{while(true){
var result__15335__auto__ = switch__15332__auto__(state_16258);
if(cljs.core.keyword_identical_QMARK_(result__15335__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__15335__auto__;
}
break;
}
}catch (e16261){var ex__15336__auto__ = e16261;
var statearr_16262_17684 = state_16258;
(statearr_16262_17684[(2)] = ex__15336__auto__);


if(cljs.core.seq((state_16258[(4)]))){
var statearr_16263_17685 = state_16258;
(statearr_16263_17685[(1)] = cljs.core.first((state_16258[(4)])));

} else {
throw ex__15336__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__15334__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17686 = state_16258;
state_16258 = G__17686;
continue;
} else {
return ret_value__15334__auto__;
}
break;
}
});
cljs$core$async$transduce_$_state_machine__15333__auto__ = function(state_16258){
switch(arguments.length){
case 0:
return cljs$core$async$transduce_$_state_machine__15333__auto____0.call(this);
case 1:
return cljs$core$async$transduce_$_state_machine__15333__auto____1.call(this,state_16258);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$transduce_$_state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$transduce_$_state_machine__15333__auto____0;
cljs$core$async$transduce_$_state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$transduce_$_state_machine__15333__auto____1;
return cljs$core$async$transduce_$_state_machine__15333__auto__;
})()
})();
var state__15598__auto__ = (function (){var statearr_16264 = f__15597__auto__();
(statearr_16264[(6)] = c__15596__auto__);

return statearr_16264;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15598__auto__);
}));

return c__15596__auto__;
});
/**
 * Puts the contents of coll into the supplied channel.
 * 
 *   By default the channel will be closed after the items are copied,
 *   but can be determined by the close? parameter.
 * 
 *   Returns a channel which will close after the items are copied.
 */
cljs.core.async.onto_chan_BANG_ = (function cljs$core$async$onto_chan_BANG_(var_args){
var G__16266 = arguments.length;
switch (G__16266) {
case 2:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
var c__15596__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15597__auto__ = (function (){var switch__15332__auto__ = (function (state_16299){
var state_val_16300 = (state_16299[(1)]);
if((state_val_16300 === (7))){
var inst_16278 = (state_16299[(2)]);
var state_16299__$1 = state_16299;
var statearr_16304_17688 = state_16299__$1;
(statearr_16304_17688[(2)] = inst_16278);

(statearr_16304_17688[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16300 === (1))){
var inst_16272 = cljs.core.seq(coll);
var inst_16273 = inst_16272;
var state_16299__$1 = (function (){var statearr_16306 = state_16299;
(statearr_16306[(7)] = inst_16273);

return statearr_16306;
})();
var statearr_16307_17689 = state_16299__$1;
(statearr_16307_17689[(2)] = null);

(statearr_16307_17689[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16300 === (4))){
var inst_16273 = (state_16299[(7)]);
var inst_16276 = cljs.core.first(inst_16273);
var state_16299__$1 = state_16299;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16299__$1,(7),ch,inst_16276);
} else {
if((state_val_16300 === (13))){
var inst_16293 = (state_16299[(2)]);
var state_16299__$1 = state_16299;
var statearr_16308_17690 = state_16299__$1;
(statearr_16308_17690[(2)] = inst_16293);

(statearr_16308_17690[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16300 === (6))){
var inst_16284 = (state_16299[(2)]);
var state_16299__$1 = state_16299;
if(cljs.core.truth_(inst_16284)){
var statearr_16309_17691 = state_16299__$1;
(statearr_16309_17691[(1)] = (8));

} else {
var statearr_16310_17692 = state_16299__$1;
(statearr_16310_17692[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16300 === (3))){
var inst_16297 = (state_16299[(2)]);
var state_16299__$1 = state_16299;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16299__$1,inst_16297);
} else {
if((state_val_16300 === (12))){
var state_16299__$1 = state_16299;
var statearr_16311_17693 = state_16299__$1;
(statearr_16311_17693[(2)] = null);

(statearr_16311_17693[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16300 === (2))){
var inst_16273 = (state_16299[(7)]);
var state_16299__$1 = state_16299;
if(cljs.core.truth_(inst_16273)){
var statearr_16312_17694 = state_16299__$1;
(statearr_16312_17694[(1)] = (4));

} else {
var statearr_16313_17695 = state_16299__$1;
(statearr_16313_17695[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16300 === (11))){
var inst_16290 = cljs.core.async.close_BANG_(ch);
var state_16299__$1 = state_16299;
var statearr_16314_17696 = state_16299__$1;
(statearr_16314_17696[(2)] = inst_16290);

(statearr_16314_17696[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16300 === (9))){
var state_16299__$1 = state_16299;
if(cljs.core.truth_(close_QMARK_)){
var statearr_16317_17697 = state_16299__$1;
(statearr_16317_17697[(1)] = (11));

} else {
var statearr_16321_17698 = state_16299__$1;
(statearr_16321_17698[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16300 === (5))){
var inst_16273 = (state_16299[(7)]);
var state_16299__$1 = state_16299;
var statearr_16322_17699 = state_16299__$1;
(statearr_16322_17699[(2)] = inst_16273);

(statearr_16322_17699[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16300 === (10))){
var inst_16295 = (state_16299[(2)]);
var state_16299__$1 = state_16299;
var statearr_16323_17700 = state_16299__$1;
(statearr_16323_17700[(2)] = inst_16295);

(statearr_16323_17700[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16300 === (8))){
var inst_16273 = (state_16299[(7)]);
var inst_16286 = cljs.core.next(inst_16273);
var inst_16273__$1 = inst_16286;
var state_16299__$1 = (function (){var statearr_16324 = state_16299;
(statearr_16324[(7)] = inst_16273__$1);

return statearr_16324;
})();
var statearr_16325_17701 = state_16299__$1;
(statearr_16325_17701[(2)] = null);

(statearr_16325_17701[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__15333__auto__ = null;
var cljs$core$async$state_machine__15333__auto____0 = (function (){
var statearr_16326 = [null,null,null,null,null,null,null,null];
(statearr_16326[(0)] = cljs$core$async$state_machine__15333__auto__);

(statearr_16326[(1)] = (1));

return statearr_16326;
});
var cljs$core$async$state_machine__15333__auto____1 = (function (state_16299){
while(true){
var ret_value__15334__auto__ = (function (){try{while(true){
var result__15335__auto__ = switch__15332__auto__(state_16299);
if(cljs.core.keyword_identical_QMARK_(result__15335__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__15335__auto__;
}
break;
}
}catch (e16327){var ex__15336__auto__ = e16327;
var statearr_16328_17702 = state_16299;
(statearr_16328_17702[(2)] = ex__15336__auto__);


if(cljs.core.seq((state_16299[(4)]))){
var statearr_16332_17703 = state_16299;
(statearr_16332_17703[(1)] = cljs.core.first((state_16299[(4)])));

} else {
throw ex__15336__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__15334__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17704 = state_16299;
state_16299 = G__17704;
continue;
} else {
return ret_value__15334__auto__;
}
break;
}
});
cljs$core$async$state_machine__15333__auto__ = function(state_16299){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__15333__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__15333__auto____1.call(this,state_16299);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__15333__auto____0;
cljs$core$async$state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__15333__auto____1;
return cljs$core$async$state_machine__15333__auto__;
})()
})();
var state__15598__auto__ = (function (){var statearr_16333 = f__15597__auto__();
(statearr_16333[(6)] = c__15596__auto__);

return statearr_16333;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15598__auto__);
}));

return c__15596__auto__;
}));

(cljs.core.async.onto_chan_BANG_.cljs$lang$maxFixedArity = 3);

/**
 * Creates and returns a channel which contains the contents of coll,
 *   closing when exhausted.
 */
cljs.core.async.to_chan_BANG_ = (function cljs$core$async$to_chan_BANG_(coll){
var ch = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.bounded_count((100),coll));
cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2(ch,coll);

return ch;
});
/**
 * Deprecated - use onto-chan!
 */
cljs.core.async.onto_chan = (function cljs$core$async$onto_chan(var_args){
var G__16341 = arguments.length;
switch (G__16341) {
case 2:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,close_QMARK_);
}));

(cljs.core.async.onto_chan.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - use to-chan!
 */
cljs.core.async.to_chan = (function cljs$core$async$to_chan(coll){
return cljs.core.async.to_chan_BANG_(coll);
});

/**
 * @interface
 */
cljs.core.async.Mux = function(){};

var cljs$core$async$Mux$muxch_STAR_$dyn_17706 = (function (_){
var x__5393__auto__ = (((_ == null))?null:_);
var m__5394__auto__ = (cljs.core.async.muxch_STAR_[goog.typeOf(x__5393__auto__)]);
if((!((m__5394__auto__ == null)))){
return (m__5394__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5394__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5394__auto__.call(null,_));
} else {
var m__5392__auto__ = (cljs.core.async.muxch_STAR_["_"]);
if((!((m__5392__auto__ == null)))){
return (m__5392__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5392__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5392__auto__.call(null,_));
} else {
throw cljs.core.missing_protocol("Mux.muxch*",_);
}
}
});
cljs.core.async.muxch_STAR_ = (function cljs$core$async$muxch_STAR_(_){
if((((!((_ == null)))) && ((!((_.cljs$core$async$Mux$muxch_STAR_$arity$1 == null)))))){
return _.cljs$core$async$Mux$muxch_STAR_$arity$1(_);
} else {
return cljs$core$async$Mux$muxch_STAR_$dyn_17706(_);
}
});


/**
 * @interface
 */
cljs.core.async.Mult = function(){};

var cljs$core$async$Mult$tap_STAR_$dyn_17707 = (function (m,ch,close_QMARK_){
var x__5393__auto__ = (((m == null))?null:m);
var m__5394__auto__ = (cljs.core.async.tap_STAR_[goog.typeOf(x__5393__auto__)]);
if((!((m__5394__auto__ == null)))){
return (m__5394__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5394__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5394__auto__.call(null,m,ch,close_QMARK_));
} else {
var m__5392__auto__ = (cljs.core.async.tap_STAR_["_"]);
if((!((m__5392__auto__ == null)))){
return (m__5392__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5392__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5392__auto__.call(null,m,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Mult.tap*",m);
}
}
});
cljs.core.async.tap_STAR_ = (function cljs$core$async$tap_STAR_(m,ch,close_QMARK_){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$tap_STAR_$arity$3 == null)))))){
return m.cljs$core$async$Mult$tap_STAR_$arity$3(m,ch,close_QMARK_);
} else {
return cljs$core$async$Mult$tap_STAR_$dyn_17707(m,ch,close_QMARK_);
}
});

var cljs$core$async$Mult$untap_STAR_$dyn_17708 = (function (m,ch){
var x__5393__auto__ = (((m == null))?null:m);
var m__5394__auto__ = (cljs.core.async.untap_STAR_[goog.typeOf(x__5393__auto__)]);
if((!((m__5394__auto__ == null)))){
return (m__5394__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5394__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5394__auto__.call(null,m,ch));
} else {
var m__5392__auto__ = (cljs.core.async.untap_STAR_["_"]);
if((!((m__5392__auto__ == null)))){
return (m__5392__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5392__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5392__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mult.untap*",m);
}
}
});
cljs.core.async.untap_STAR_ = (function cljs$core$async$untap_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mult$untap_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mult$untap_STAR_$dyn_17708(m,ch);
}
});

var cljs$core$async$Mult$untap_all_STAR_$dyn_17709 = (function (m){
var x__5393__auto__ = (((m == null))?null:m);
var m__5394__auto__ = (cljs.core.async.untap_all_STAR_[goog.typeOf(x__5393__auto__)]);
if((!((m__5394__auto__ == null)))){
return (m__5394__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5394__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5394__auto__.call(null,m));
} else {
var m__5392__auto__ = (cljs.core.async.untap_all_STAR_["_"]);
if((!((m__5392__auto__ == null)))){
return (m__5392__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5392__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5392__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mult.untap-all*",m);
}
}
});
cljs.core.async.untap_all_STAR_ = (function cljs$core$async$untap_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mult$untap_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mult$untap_all_STAR_$dyn_17709(m);
}
});


/**
* @constructor
 * @implements {cljs.core.async.Mult}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async16347 = (function (ch,cs,meta16348){
this.ch = ch;
this.cs = cs;
this.meta16348 = meta16348;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async16347.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_16349,meta16348__$1){
var self__ = this;
var _16349__$1 = this;
return (new cljs.core.async.t_cljs$core$async16347(self__.ch,self__.cs,meta16348__$1));
}));

(cljs.core.async.t_cljs$core$async16347.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_16349){
var self__ = this;
var _16349__$1 = this;
return self__.meta16348;
}));

(cljs.core.async.t_cljs$core$async16347.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16347.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async16347.prototype.cljs$core$async$Mult$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16347.prototype.cljs$core$async$Mult$tap_STAR_$arity$3 = (function (_,ch__$1,close_QMARK_){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch__$1,close_QMARK_);

return null;
}));

(cljs.core.async.t_cljs$core$async16347.prototype.cljs$core$async$Mult$untap_STAR_$arity$2 = (function (_,ch__$1){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch__$1);

return null;
}));

(cljs.core.async.t_cljs$core$async16347.prototype.cljs$core$async$Mult$untap_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return null;
}));

(cljs.core.async.t_cljs$core$async16347.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"meta16348","meta16348",340888740,null)], null);
}));

(cljs.core.async.t_cljs$core$async16347.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async16347.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async16347");

(cljs.core.async.t_cljs$core$async16347.cljs$lang$ctorPrWriter = (function (this__5330__auto__,writer__5331__auto__,opt__5332__auto__){
return cljs.core._write(writer__5331__auto__,"cljs.core.async/t_cljs$core$async16347");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async16347.
 */
cljs.core.async.__GT_t_cljs$core$async16347 = (function cljs$core$async$__GT_t_cljs$core$async16347(ch,cs,meta16348){
return (new cljs.core.async.t_cljs$core$async16347(ch,cs,meta16348));
});


/**
 * Creates and returns a mult(iple) of the supplied channel. Channels
 *   containing copies of the channel can be created with 'tap', and
 *   detached with 'untap'.
 * 
 *   Each item is distributed to all taps in parallel and synchronously,
 *   i.e. each tap must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow taps from holding up the mult.
 * 
 *   Items received when there are no taps get dropped.
 * 
 *   If a tap puts to a closed channel, it will be removed from the mult.
 */
cljs.core.async.mult = (function cljs$core$async$mult(ch){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var m = (new cljs.core.async.t_cljs$core$async16347(ch,cs,cljs.core.PersistentArrayMap.EMPTY));
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = (function (_){
if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,true);
} else {
return null;
}
});
var c__15596__auto___17710 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15597__auto__ = (function (){var switch__15332__auto__ = (function (state_16496){
var state_val_16497 = (state_16496[(1)]);
if((state_val_16497 === (7))){
var inst_16492 = (state_16496[(2)]);
var state_16496__$1 = state_16496;
var statearr_16498_17711 = state_16496__$1;
(statearr_16498_17711[(2)] = inst_16492);

(statearr_16498_17711[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (20))){
var inst_16395 = (state_16496[(7)]);
var inst_16407 = cljs.core.first(inst_16395);
var inst_16408 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_16407,(0),null);
var inst_16409 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_16407,(1),null);
var state_16496__$1 = (function (){var statearr_16499 = state_16496;
(statearr_16499[(8)] = inst_16408);

return statearr_16499;
})();
if(cljs.core.truth_(inst_16409)){
var statearr_16500_17712 = state_16496__$1;
(statearr_16500_17712[(1)] = (22));

} else {
var statearr_16501_17713 = state_16496__$1;
(statearr_16501_17713[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (27))){
var inst_16439 = (state_16496[(9)]);
var inst_16437 = (state_16496[(10)]);
var inst_16358 = (state_16496[(11)]);
var inst_16444 = (state_16496[(12)]);
var inst_16444__$1 = cljs.core._nth(inst_16437,inst_16439);
var inst_16445 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_16444__$1,inst_16358,done);
var state_16496__$1 = (function (){var statearr_16502 = state_16496;
(statearr_16502[(12)] = inst_16444__$1);

return statearr_16502;
})();
if(cljs.core.truth_(inst_16445)){
var statearr_16503_17714 = state_16496__$1;
(statearr_16503_17714[(1)] = (30));

} else {
var statearr_16504_17715 = state_16496__$1;
(statearr_16504_17715[(1)] = (31));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (1))){
var state_16496__$1 = state_16496;
var statearr_16505_17716 = state_16496__$1;
(statearr_16505_17716[(2)] = null);

(statearr_16505_17716[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (24))){
var inst_16395 = (state_16496[(7)]);
var inst_16414 = (state_16496[(2)]);
var inst_16415 = cljs.core.next(inst_16395);
var inst_16367 = inst_16415;
var inst_16368 = null;
var inst_16369 = (0);
var inst_16370 = (0);
var state_16496__$1 = (function (){var statearr_16506 = state_16496;
(statearr_16506[(13)] = inst_16414);

(statearr_16506[(14)] = inst_16369);

(statearr_16506[(15)] = inst_16368);

(statearr_16506[(16)] = inst_16370);

(statearr_16506[(17)] = inst_16367);

return statearr_16506;
})();
var statearr_16507_17717 = state_16496__$1;
(statearr_16507_17717[(2)] = null);

(statearr_16507_17717[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (39))){
var state_16496__$1 = state_16496;
var statearr_16511_17718 = state_16496__$1;
(statearr_16511_17718[(2)] = null);

(statearr_16511_17718[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (4))){
var inst_16358 = (state_16496[(11)]);
var inst_16358__$1 = (state_16496[(2)]);
var inst_16359 = (inst_16358__$1 == null);
var state_16496__$1 = (function (){var statearr_16512 = state_16496;
(statearr_16512[(11)] = inst_16358__$1);

return statearr_16512;
})();
if(cljs.core.truth_(inst_16359)){
var statearr_16513_17719 = state_16496__$1;
(statearr_16513_17719[(1)] = (5));

} else {
var statearr_16514_17720 = state_16496__$1;
(statearr_16514_17720[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (15))){
var inst_16369 = (state_16496[(14)]);
var inst_16368 = (state_16496[(15)]);
var inst_16370 = (state_16496[(16)]);
var inst_16367 = (state_16496[(17)]);
var inst_16385 = (state_16496[(2)]);
var inst_16386 = (inst_16370 + (1));
var tmp16508 = inst_16369;
var tmp16509 = inst_16368;
var tmp16510 = inst_16367;
var inst_16367__$1 = tmp16510;
var inst_16368__$1 = tmp16509;
var inst_16369__$1 = tmp16508;
var inst_16370__$1 = inst_16386;
var state_16496__$1 = (function (){var statearr_16515 = state_16496;
(statearr_16515[(14)] = inst_16369__$1);

(statearr_16515[(15)] = inst_16368__$1);

(statearr_16515[(16)] = inst_16370__$1);

(statearr_16515[(17)] = inst_16367__$1);

(statearr_16515[(18)] = inst_16385);

return statearr_16515;
})();
var statearr_16516_17721 = state_16496__$1;
(statearr_16516_17721[(2)] = null);

(statearr_16516_17721[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (21))){
var inst_16418 = (state_16496[(2)]);
var state_16496__$1 = state_16496;
var statearr_16520_17722 = state_16496__$1;
(statearr_16520_17722[(2)] = inst_16418);

(statearr_16520_17722[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (31))){
var inst_16444 = (state_16496[(12)]);
var inst_16448 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_16444);
var state_16496__$1 = state_16496;
var statearr_16521_17723 = state_16496__$1;
(statearr_16521_17723[(2)] = inst_16448);

(statearr_16521_17723[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (32))){
var inst_16439 = (state_16496[(9)]);
var inst_16437 = (state_16496[(10)]);
var inst_16436 = (state_16496[(19)]);
var inst_16438 = (state_16496[(20)]);
var inst_16450 = (state_16496[(2)]);
var inst_16451 = (inst_16439 + (1));
var tmp16517 = inst_16437;
var tmp16518 = inst_16436;
var tmp16519 = inst_16438;
var inst_16436__$1 = tmp16518;
var inst_16437__$1 = tmp16517;
var inst_16438__$1 = tmp16519;
var inst_16439__$1 = inst_16451;
var state_16496__$1 = (function (){var statearr_16522 = state_16496;
(statearr_16522[(21)] = inst_16450);

(statearr_16522[(9)] = inst_16439__$1);

(statearr_16522[(10)] = inst_16437__$1);

(statearr_16522[(19)] = inst_16436__$1);

(statearr_16522[(20)] = inst_16438__$1);

return statearr_16522;
})();
var statearr_16523_17724 = state_16496__$1;
(statearr_16523_17724[(2)] = null);

(statearr_16523_17724[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (40))){
var inst_16465 = (state_16496[(22)]);
var inst_16469 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_16465);
var state_16496__$1 = state_16496;
var statearr_16524_17725 = state_16496__$1;
(statearr_16524_17725[(2)] = inst_16469);

(statearr_16524_17725[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (33))){
var inst_16455 = (state_16496[(23)]);
var inst_16458 = cljs.core.chunked_seq_QMARK_(inst_16455);
var state_16496__$1 = state_16496;
if(inst_16458){
var statearr_16525_17726 = state_16496__$1;
(statearr_16525_17726[(1)] = (36));

} else {
var statearr_16526_17727 = state_16496__$1;
(statearr_16526_17727[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (13))){
var inst_16379 = (state_16496[(24)]);
var inst_16382 = cljs.core.async.close_BANG_(inst_16379);
var state_16496__$1 = state_16496;
var statearr_16527_17728 = state_16496__$1;
(statearr_16527_17728[(2)] = inst_16382);

(statearr_16527_17728[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (22))){
var inst_16408 = (state_16496[(8)]);
var inst_16411 = cljs.core.async.close_BANG_(inst_16408);
var state_16496__$1 = state_16496;
var statearr_16528_17729 = state_16496__$1;
(statearr_16528_17729[(2)] = inst_16411);

(statearr_16528_17729[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (36))){
var inst_16455 = (state_16496[(23)]);
var inst_16460 = cljs.core.chunk_first(inst_16455);
var inst_16461 = cljs.core.chunk_rest(inst_16455);
var inst_16462 = cljs.core.count(inst_16460);
var inst_16436 = inst_16461;
var inst_16437 = inst_16460;
var inst_16438 = inst_16462;
var inst_16439 = (0);
var state_16496__$1 = (function (){var statearr_16529 = state_16496;
(statearr_16529[(9)] = inst_16439);

(statearr_16529[(10)] = inst_16437);

(statearr_16529[(19)] = inst_16436);

(statearr_16529[(20)] = inst_16438);

return statearr_16529;
})();
var statearr_16530_17730 = state_16496__$1;
(statearr_16530_17730[(2)] = null);

(statearr_16530_17730[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (41))){
var inst_16455 = (state_16496[(23)]);
var inst_16471 = (state_16496[(2)]);
var inst_16472 = cljs.core.next(inst_16455);
var inst_16436 = inst_16472;
var inst_16437 = null;
var inst_16438 = (0);
var inst_16439 = (0);
var state_16496__$1 = (function (){var statearr_16531 = state_16496;
(statearr_16531[(25)] = inst_16471);

(statearr_16531[(9)] = inst_16439);

(statearr_16531[(10)] = inst_16437);

(statearr_16531[(19)] = inst_16436);

(statearr_16531[(20)] = inst_16438);

return statearr_16531;
})();
var statearr_16532_17731 = state_16496__$1;
(statearr_16532_17731[(2)] = null);

(statearr_16532_17731[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (43))){
var state_16496__$1 = state_16496;
var statearr_16533_17732 = state_16496__$1;
(statearr_16533_17732[(2)] = null);

(statearr_16533_17732[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (29))){
var inst_16480 = (state_16496[(2)]);
var state_16496__$1 = state_16496;
var statearr_16534_17733 = state_16496__$1;
(statearr_16534_17733[(2)] = inst_16480);

(statearr_16534_17733[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (44))){
var inst_16489 = (state_16496[(2)]);
var state_16496__$1 = (function (){var statearr_16535 = state_16496;
(statearr_16535[(26)] = inst_16489);

return statearr_16535;
})();
var statearr_16536_17734 = state_16496__$1;
(statearr_16536_17734[(2)] = null);

(statearr_16536_17734[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (6))){
var inst_16428 = (state_16496[(27)]);
var inst_16427 = cljs.core.deref(cs);
var inst_16428__$1 = cljs.core.keys(inst_16427);
var inst_16429 = cljs.core.count(inst_16428__$1);
var inst_16430 = cljs.core.reset_BANG_(dctr,inst_16429);
var inst_16435 = cljs.core.seq(inst_16428__$1);
var inst_16436 = inst_16435;
var inst_16437 = null;
var inst_16438 = (0);
var inst_16439 = (0);
var state_16496__$1 = (function (){var statearr_16538 = state_16496;
(statearr_16538[(28)] = inst_16430);

(statearr_16538[(9)] = inst_16439);

(statearr_16538[(10)] = inst_16437);

(statearr_16538[(27)] = inst_16428__$1);

(statearr_16538[(19)] = inst_16436);

(statearr_16538[(20)] = inst_16438);

return statearr_16538;
})();
var statearr_16539_17735 = state_16496__$1;
(statearr_16539_17735[(2)] = null);

(statearr_16539_17735[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (28))){
var inst_16455 = (state_16496[(23)]);
var inst_16436 = (state_16496[(19)]);
var inst_16455__$1 = cljs.core.seq(inst_16436);
var state_16496__$1 = (function (){var statearr_16540 = state_16496;
(statearr_16540[(23)] = inst_16455__$1);

return statearr_16540;
})();
if(inst_16455__$1){
var statearr_16541_17736 = state_16496__$1;
(statearr_16541_17736[(1)] = (33));

} else {
var statearr_16542_17737 = state_16496__$1;
(statearr_16542_17737[(1)] = (34));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (25))){
var inst_16439 = (state_16496[(9)]);
var inst_16438 = (state_16496[(20)]);
var inst_16441 = (inst_16439 < inst_16438);
var inst_16442 = inst_16441;
var state_16496__$1 = state_16496;
if(cljs.core.truth_(inst_16442)){
var statearr_16543_17738 = state_16496__$1;
(statearr_16543_17738[(1)] = (27));

} else {
var statearr_16544_17739 = state_16496__$1;
(statearr_16544_17739[(1)] = (28));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (34))){
var state_16496__$1 = state_16496;
var statearr_16545_17740 = state_16496__$1;
(statearr_16545_17740[(2)] = null);

(statearr_16545_17740[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (17))){
var state_16496__$1 = state_16496;
var statearr_16546_17741 = state_16496__$1;
(statearr_16546_17741[(2)] = null);

(statearr_16546_17741[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (3))){
var inst_16494 = (state_16496[(2)]);
var state_16496__$1 = state_16496;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16496__$1,inst_16494);
} else {
if((state_val_16497 === (12))){
var inst_16423 = (state_16496[(2)]);
var state_16496__$1 = state_16496;
var statearr_16548_17742 = state_16496__$1;
(statearr_16548_17742[(2)] = inst_16423);

(statearr_16548_17742[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (2))){
var state_16496__$1 = state_16496;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16496__$1,(4),ch);
} else {
if((state_val_16497 === (23))){
var state_16496__$1 = state_16496;
var statearr_16549_17743 = state_16496__$1;
(statearr_16549_17743[(2)] = null);

(statearr_16549_17743[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (35))){
var inst_16478 = (state_16496[(2)]);
var state_16496__$1 = state_16496;
var statearr_16551_17744 = state_16496__$1;
(statearr_16551_17744[(2)] = inst_16478);

(statearr_16551_17744[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (19))){
var inst_16395 = (state_16496[(7)]);
var inst_16399 = cljs.core.chunk_first(inst_16395);
var inst_16400 = cljs.core.chunk_rest(inst_16395);
var inst_16401 = cljs.core.count(inst_16399);
var inst_16367 = inst_16400;
var inst_16368 = inst_16399;
var inst_16369 = inst_16401;
var inst_16370 = (0);
var state_16496__$1 = (function (){var statearr_16555 = state_16496;
(statearr_16555[(14)] = inst_16369);

(statearr_16555[(15)] = inst_16368);

(statearr_16555[(16)] = inst_16370);

(statearr_16555[(17)] = inst_16367);

return statearr_16555;
})();
var statearr_16556_17745 = state_16496__$1;
(statearr_16556_17745[(2)] = null);

(statearr_16556_17745[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (11))){
var inst_16395 = (state_16496[(7)]);
var inst_16367 = (state_16496[(17)]);
var inst_16395__$1 = cljs.core.seq(inst_16367);
var state_16496__$1 = (function (){var statearr_16557 = state_16496;
(statearr_16557[(7)] = inst_16395__$1);

return statearr_16557;
})();
if(inst_16395__$1){
var statearr_16559_17746 = state_16496__$1;
(statearr_16559_17746[(1)] = (16));

} else {
var statearr_16560_17747 = state_16496__$1;
(statearr_16560_17747[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (9))){
var inst_16425 = (state_16496[(2)]);
var state_16496__$1 = state_16496;
var statearr_16565_17748 = state_16496__$1;
(statearr_16565_17748[(2)] = inst_16425);

(statearr_16565_17748[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (5))){
var inst_16365 = cljs.core.deref(cs);
var inst_16366 = cljs.core.seq(inst_16365);
var inst_16367 = inst_16366;
var inst_16368 = null;
var inst_16369 = (0);
var inst_16370 = (0);
var state_16496__$1 = (function (){var statearr_16566 = state_16496;
(statearr_16566[(14)] = inst_16369);

(statearr_16566[(15)] = inst_16368);

(statearr_16566[(16)] = inst_16370);

(statearr_16566[(17)] = inst_16367);

return statearr_16566;
})();
var statearr_16567_17749 = state_16496__$1;
(statearr_16567_17749[(2)] = null);

(statearr_16567_17749[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (14))){
var state_16496__$1 = state_16496;
var statearr_16568_17750 = state_16496__$1;
(statearr_16568_17750[(2)] = null);

(statearr_16568_17750[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (45))){
var inst_16486 = (state_16496[(2)]);
var state_16496__$1 = state_16496;
var statearr_16569_17751 = state_16496__$1;
(statearr_16569_17751[(2)] = inst_16486);

(statearr_16569_17751[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (26))){
var inst_16428 = (state_16496[(27)]);
var inst_16482 = (state_16496[(2)]);
var inst_16483 = cljs.core.seq(inst_16428);
var state_16496__$1 = (function (){var statearr_16571 = state_16496;
(statearr_16571[(29)] = inst_16482);

return statearr_16571;
})();
if(inst_16483){
var statearr_16572_17752 = state_16496__$1;
(statearr_16572_17752[(1)] = (42));

} else {
var statearr_16579_17753 = state_16496__$1;
(statearr_16579_17753[(1)] = (43));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (16))){
var inst_16395 = (state_16496[(7)]);
var inst_16397 = cljs.core.chunked_seq_QMARK_(inst_16395);
var state_16496__$1 = state_16496;
if(inst_16397){
var statearr_16580_17754 = state_16496__$1;
(statearr_16580_17754[(1)] = (19));

} else {
var statearr_16581_17755 = state_16496__$1;
(statearr_16581_17755[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (38))){
var inst_16475 = (state_16496[(2)]);
var state_16496__$1 = state_16496;
var statearr_16582_17756 = state_16496__$1;
(statearr_16582_17756[(2)] = inst_16475);

(statearr_16582_17756[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (30))){
var state_16496__$1 = state_16496;
var statearr_16583_17757 = state_16496__$1;
(statearr_16583_17757[(2)] = null);

(statearr_16583_17757[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (10))){
var inst_16368 = (state_16496[(15)]);
var inst_16370 = (state_16496[(16)]);
var inst_16378 = cljs.core._nth(inst_16368,inst_16370);
var inst_16379 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_16378,(0),null);
var inst_16380 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_16378,(1),null);
var state_16496__$1 = (function (){var statearr_16584 = state_16496;
(statearr_16584[(24)] = inst_16379);

return statearr_16584;
})();
if(cljs.core.truth_(inst_16380)){
var statearr_16585_17758 = state_16496__$1;
(statearr_16585_17758[(1)] = (13));

} else {
var statearr_16586_17759 = state_16496__$1;
(statearr_16586_17759[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (18))){
var inst_16421 = (state_16496[(2)]);
var state_16496__$1 = state_16496;
var statearr_16587_17760 = state_16496__$1;
(statearr_16587_17760[(2)] = inst_16421);

(statearr_16587_17760[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (42))){
var state_16496__$1 = state_16496;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16496__$1,(45),dchan);
} else {
if((state_val_16497 === (37))){
var inst_16455 = (state_16496[(23)]);
var inst_16358 = (state_16496[(11)]);
var inst_16465 = (state_16496[(22)]);
var inst_16465__$1 = cljs.core.first(inst_16455);
var inst_16466 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_16465__$1,inst_16358,done);
var state_16496__$1 = (function (){var statearr_16590 = state_16496;
(statearr_16590[(22)] = inst_16465__$1);

return statearr_16590;
})();
if(cljs.core.truth_(inst_16466)){
var statearr_16591_17761 = state_16496__$1;
(statearr_16591_17761[(1)] = (39));

} else {
var statearr_16592_17762 = state_16496__$1;
(statearr_16592_17762[(1)] = (40));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (8))){
var inst_16369 = (state_16496[(14)]);
var inst_16370 = (state_16496[(16)]);
var inst_16372 = (inst_16370 < inst_16369);
var inst_16373 = inst_16372;
var state_16496__$1 = state_16496;
if(cljs.core.truth_(inst_16373)){
var statearr_16593_17763 = state_16496__$1;
(statearr_16593_17763[(1)] = (10));

} else {
var statearr_16594_17764 = state_16496__$1;
(statearr_16594_17764[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mult_$_state_machine__15333__auto__ = null;
var cljs$core$async$mult_$_state_machine__15333__auto____0 = (function (){
var statearr_16595 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_16595[(0)] = cljs$core$async$mult_$_state_machine__15333__auto__);

(statearr_16595[(1)] = (1));

return statearr_16595;
});
var cljs$core$async$mult_$_state_machine__15333__auto____1 = (function (state_16496){
while(true){
var ret_value__15334__auto__ = (function (){try{while(true){
var result__15335__auto__ = switch__15332__auto__(state_16496);
if(cljs.core.keyword_identical_QMARK_(result__15335__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__15335__auto__;
}
break;
}
}catch (e16596){var ex__15336__auto__ = e16596;
var statearr_16597_17765 = state_16496;
(statearr_16597_17765[(2)] = ex__15336__auto__);


if(cljs.core.seq((state_16496[(4)]))){
var statearr_16598_17766 = state_16496;
(statearr_16598_17766[(1)] = cljs.core.first((state_16496[(4)])));

} else {
throw ex__15336__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__15334__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17767 = state_16496;
state_16496 = G__17767;
continue;
} else {
return ret_value__15334__auto__;
}
break;
}
});
cljs$core$async$mult_$_state_machine__15333__auto__ = function(state_16496){
switch(arguments.length){
case 0:
return cljs$core$async$mult_$_state_machine__15333__auto____0.call(this);
case 1:
return cljs$core$async$mult_$_state_machine__15333__auto____1.call(this,state_16496);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mult_$_state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mult_$_state_machine__15333__auto____0;
cljs$core$async$mult_$_state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mult_$_state_machine__15333__auto____1;
return cljs$core$async$mult_$_state_machine__15333__auto__;
})()
})();
var state__15598__auto__ = (function (){var statearr_16606 = f__15597__auto__();
(statearr_16606[(6)] = c__15596__auto___17710);

return statearr_16606;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15598__auto__);
}));


return m;
});
/**
 * Copies the mult source onto the supplied channel.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.tap = (function cljs$core$async$tap(var_args){
var G__16612 = arguments.length;
switch (G__16612) {
case 2:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2 = (function (mult,ch){
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(mult,ch,true);
}));

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3 = (function (mult,ch,close_QMARK_){
cljs.core.async.tap_STAR_(mult,ch,close_QMARK_);

return ch;
}));

(cljs.core.async.tap.cljs$lang$maxFixedArity = 3);

/**
 * Disconnects a target channel from a mult
 */
cljs.core.async.untap = (function cljs$core$async$untap(mult,ch){
return cljs.core.async.untap_STAR_(mult,ch);
});
/**
 * Disconnects all target channels from a mult
 */
cljs.core.async.untap_all = (function cljs$core$async$untap_all(mult){
return cljs.core.async.untap_all_STAR_(mult);
});

/**
 * @interface
 */
cljs.core.async.Mix = function(){};

var cljs$core$async$Mix$admix_STAR_$dyn_17769 = (function (m,ch){
var x__5393__auto__ = (((m == null))?null:m);
var m__5394__auto__ = (cljs.core.async.admix_STAR_[goog.typeOf(x__5393__auto__)]);
if((!((m__5394__auto__ == null)))){
return (m__5394__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5394__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5394__auto__.call(null,m,ch));
} else {
var m__5392__auto__ = (cljs.core.async.admix_STAR_["_"]);
if((!((m__5392__auto__ == null)))){
return (m__5392__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5392__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5392__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.admix*",m);
}
}
});
cljs.core.async.admix_STAR_ = (function cljs$core$async$admix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$admix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$admix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$admix_STAR_$dyn_17769(m,ch);
}
});

var cljs$core$async$Mix$unmix_STAR_$dyn_17770 = (function (m,ch){
var x__5393__auto__ = (((m == null))?null:m);
var m__5394__auto__ = (cljs.core.async.unmix_STAR_[goog.typeOf(x__5393__auto__)]);
if((!((m__5394__auto__ == null)))){
return (m__5394__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5394__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5394__auto__.call(null,m,ch));
} else {
var m__5392__auto__ = (cljs.core.async.unmix_STAR_["_"]);
if((!((m__5392__auto__ == null)))){
return (m__5392__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5392__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5392__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.unmix*",m);
}
}
});
cljs.core.async.unmix_STAR_ = (function cljs$core$async$unmix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$unmix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$unmix_STAR_$dyn_17770(m,ch);
}
});

var cljs$core$async$Mix$unmix_all_STAR_$dyn_17771 = (function (m){
var x__5393__auto__ = (((m == null))?null:m);
var m__5394__auto__ = (cljs.core.async.unmix_all_STAR_[goog.typeOf(x__5393__auto__)]);
if((!((m__5394__auto__ == null)))){
return (m__5394__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5394__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5394__auto__.call(null,m));
} else {
var m__5392__auto__ = (cljs.core.async.unmix_all_STAR_["_"]);
if((!((m__5392__auto__ == null)))){
return (m__5392__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5392__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5392__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mix.unmix-all*",m);
}
}
});
cljs.core.async.unmix_all_STAR_ = (function cljs$core$async$unmix_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mix$unmix_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mix$unmix_all_STAR_$dyn_17771(m);
}
});

var cljs$core$async$Mix$toggle_STAR_$dyn_17772 = (function (m,state_map){
var x__5393__auto__ = (((m == null))?null:m);
var m__5394__auto__ = (cljs.core.async.toggle_STAR_[goog.typeOf(x__5393__auto__)]);
if((!((m__5394__auto__ == null)))){
return (m__5394__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5394__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5394__auto__.call(null,m,state_map));
} else {
var m__5392__auto__ = (cljs.core.async.toggle_STAR_["_"]);
if((!((m__5392__auto__ == null)))){
return (m__5392__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5392__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5392__auto__.call(null,m,state_map));
} else {
throw cljs.core.missing_protocol("Mix.toggle*",m);
}
}
});
cljs.core.async.toggle_STAR_ = (function cljs$core$async$toggle_STAR_(m,state_map){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$toggle_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$toggle_STAR_$arity$2(m,state_map);
} else {
return cljs$core$async$Mix$toggle_STAR_$dyn_17772(m,state_map);
}
});

var cljs$core$async$Mix$solo_mode_STAR_$dyn_17773 = (function (m,mode){
var x__5393__auto__ = (((m == null))?null:m);
var m__5394__auto__ = (cljs.core.async.solo_mode_STAR_[goog.typeOf(x__5393__auto__)]);
if((!((m__5394__auto__ == null)))){
return (m__5394__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5394__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5394__auto__.call(null,m,mode));
} else {
var m__5392__auto__ = (cljs.core.async.solo_mode_STAR_["_"]);
if((!((m__5392__auto__ == null)))){
return (m__5392__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5392__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5392__auto__.call(null,m,mode));
} else {
throw cljs.core.missing_protocol("Mix.solo-mode*",m);
}
}
});
cljs.core.async.solo_mode_STAR_ = (function cljs$core$async$solo_mode_STAR_(m,mode){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$solo_mode_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$solo_mode_STAR_$arity$2(m,mode);
} else {
return cljs$core$async$Mix$solo_mode_STAR_$dyn_17773(m,mode);
}
});

cljs.core.async.ioc_alts_BANG_ = (function cljs$core$async$ioc_alts_BANG_(var_args){
var args__5775__auto__ = [];
var len__5769__auto___17774 = arguments.length;
var i__5770__auto___17775 = (0);
while(true){
if((i__5770__auto___17775 < len__5769__auto___17774)){
args__5775__auto__.push((arguments[i__5770__auto___17775]));

var G__17776 = (i__5770__auto___17775 + (1));
i__5770__auto___17775 = G__17776;
continue;
} else {
}
break;
}

var argseq__5776__auto__ = ((((3) < args__5775__auto__.length))?(new cljs.core.IndexedSeq(args__5775__auto__.slice((3)),(0),null)):null);
return cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5776__auto__);
});

(cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (state,cont_block,ports,p__16661){
var map__16662 = p__16661;
var map__16662__$1 = cljs.core.__destructure_map(map__16662);
var opts = map__16662__$1;
var statearr_16663_17777 = state;
(statearr_16663_17777[(1)] = cont_block);


var temp__5804__auto__ = cljs.core.async.do_alts((function (val){
var statearr_16664_17778 = state;
(statearr_16664_17778[(2)] = val);


return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state);
}),ports,opts);
if(cljs.core.truth_(temp__5804__auto__)){
var cb = temp__5804__auto__;
var statearr_16665_17779 = state;
(statearr_16665_17779[(2)] = cljs.core.deref(cb));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}));

(cljs.core.async.ioc_alts_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(cljs.core.async.ioc_alts_BANG_.cljs$lang$applyTo = (function (seq16648){
var G__16649 = cljs.core.first(seq16648);
var seq16648__$1 = cljs.core.next(seq16648);
var G__16650 = cljs.core.first(seq16648__$1);
var seq16648__$2 = cljs.core.next(seq16648__$1);
var G__16651 = cljs.core.first(seq16648__$2);
var seq16648__$3 = cljs.core.next(seq16648__$2);
var self__5754__auto__ = this;
return self__5754__auto__.cljs$core$IFn$_invoke$arity$variadic(G__16649,G__16650,G__16651,seq16648__$3);
}));


/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mix}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async16679 = (function (change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta16680){
this.change = change;
this.solo_mode = solo_mode;
this.pick = pick;
this.cs = cs;
this.calc_state = calc_state;
this.out = out;
this.changed = changed;
this.solo_modes = solo_modes;
this.attrs = attrs;
this.meta16680 = meta16680;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async16679.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_16681,meta16680__$1){
var self__ = this;
var _16681__$1 = this;
return (new cljs.core.async.t_cljs$core$async16679(self__.change,self__.solo_mode,self__.pick,self__.cs,self__.calc_state,self__.out,self__.changed,self__.solo_modes,self__.attrs,meta16680__$1));
}));

(cljs.core.async.t_cljs$core$async16679.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_16681){
var self__ = this;
var _16681__$1 = this;
return self__.meta16680;
}));

(cljs.core.async.t_cljs$core$async16679.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16679.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.out;
}));

(cljs.core.async.t_cljs$core$async16679.prototype.cljs$core$async$Mix$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16679.prototype.cljs$core$async$Mix$admix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async16679.prototype.cljs$core$async$Mix$unmix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async16679.prototype.cljs$core$async$Mix$unmix_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async16679.prototype.cljs$core$async$Mix$toggle_STAR_$arity$2 = (function (_,state_map){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.merge_with,cljs.core.merge),state_map);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async16679.prototype.cljs$core$async$Mix$solo_mode_STAR_$arity$2 = (function (_,mode){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.solo_modes.cljs$core$IFn$_invoke$arity$1 ? self__.solo_modes.cljs$core$IFn$_invoke$arity$1(mode) : self__.solo_modes.call(null,mode)))){
} else {
throw (new Error(["Assert failed: ",["mode must be one of: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.solo_modes)].join(''),"\n","(solo-modes mode)"].join('')));
}

cljs.core.reset_BANG_(self__.solo_mode,mode);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async16679.getBasis = (function (){
return new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"change","change",477485025,null),new cljs.core.Symbol(null,"solo-mode","solo-mode",2031788074,null),new cljs.core.Symbol(null,"pick","pick",1300068175,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"calc-state","calc-state",-349968968,null),new cljs.core.Symbol(null,"out","out",729986010,null),new cljs.core.Symbol(null,"changed","changed",-2083710852,null),new cljs.core.Symbol(null,"solo-modes","solo-modes",882180540,null),new cljs.core.Symbol(null,"attrs","attrs",-450137186,null),new cljs.core.Symbol(null,"meta16680","meta16680",2083745153,null)], null);
}));

(cljs.core.async.t_cljs$core$async16679.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async16679.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async16679");

(cljs.core.async.t_cljs$core$async16679.cljs$lang$ctorPrWriter = (function (this__5330__auto__,writer__5331__auto__,opt__5332__auto__){
return cljs.core._write(writer__5331__auto__,"cljs.core.async/t_cljs$core$async16679");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async16679.
 */
cljs.core.async.__GT_t_cljs$core$async16679 = (function cljs$core$async$__GT_t_cljs$core$async16679(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta16680){
return (new cljs.core.async.t_cljs$core$async16679(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta16680));
});


/**
 * Creates and returns a mix of one or more input channels which will
 *   be put on the supplied out channel. Input sources can be added to
 *   the mix with 'admix', and removed with 'unmix'. A mix supports
 *   soloing, muting and pausing multiple inputs atomically using
 *   'toggle', and can solo using either muting or pausing as determined
 *   by 'solo-mode'.
 * 
 *   Each channel can have zero or more boolean modes set via 'toggle':
 * 
 *   :solo - when true, only this (ond other soloed) channel(s) will appear
 *        in the mix output channel. :mute and :pause states of soloed
 *        channels are ignored. If solo-mode is :mute, non-soloed
 *        channels are muted, if :pause, non-soloed channels are
 *        paused.
 * 
 *   :mute - muted channels will have their contents consumed but not included in the mix
 *   :pause - paused channels will not have their contents consumed (and thus also not included in the mix)
 */
cljs.core.async.mix = (function cljs$core$async$mix(out){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var solo_modes = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pause","pause",-2095325672),null,new cljs.core.Keyword(null,"mute","mute",1151223646),null], null), null);
var attrs = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(solo_modes,new cljs.core.Keyword(null,"solo","solo",-316350075));
var solo_mode = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"mute","mute",1151223646));
var change = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.async.sliding_buffer((1)));
var changed = (function (){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(change,true);
});
var pick = (function (attr,chs){
return cljs.core.reduce_kv((function (ret,c,v){
if(cljs.core.truth_((attr.cljs$core$IFn$_invoke$arity$1 ? attr.cljs$core$IFn$_invoke$arity$1(v) : attr.call(null,v)))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,c);
} else {
return ret;
}
}),cljs.core.PersistentHashSet.EMPTY,chs);
});
var calc_state = (function (){
var chs = cljs.core.deref(cs);
var mode = cljs.core.deref(solo_mode);
var solos = pick(new cljs.core.Keyword(null,"solo","solo",-316350075),chs);
var pauses = pick(new cljs.core.Keyword(null,"pause","pause",-2095325672),chs);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"solos","solos",1441458643),solos,new cljs.core.Keyword(null,"mutes","mutes",1068806309),pick(new cljs.core.Keyword(null,"mute","mute",1151223646),chs),new cljs.core.Keyword(null,"reads","reads",-1215067361),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"pause","pause",-2095325672))) && ((!(cljs.core.empty_QMARK_(solos))))))?cljs.core.vec(solos):cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(pauses,cljs.core.keys(chs)))),change)], null);
});
var m = (new cljs.core.async.t_cljs$core$async16679(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,cljs.core.PersistentArrayMap.EMPTY));
var c__15596__auto___17780 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15597__auto__ = (function (){var switch__15332__auto__ = (function (state_16760){
var state_val_16761 = (state_16760[(1)]);
if((state_val_16761 === (7))){
var inst_16720 = (state_16760[(2)]);
var state_16760__$1 = state_16760;
if(cljs.core.truth_(inst_16720)){
var statearr_16764_17781 = state_16760__$1;
(statearr_16764_17781[(1)] = (8));

} else {
var statearr_16765_17782 = state_16760__$1;
(statearr_16765_17782[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16761 === (20))){
var inst_16713 = (state_16760[(7)]);
var state_16760__$1 = state_16760;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16760__$1,(23),out,inst_16713);
} else {
if((state_val_16761 === (1))){
var inst_16696 = calc_state();
var inst_16697 = cljs.core.__destructure_map(inst_16696);
var inst_16698 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_16697,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_16699 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_16697,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_16700 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_16697,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var inst_16701 = inst_16696;
var state_16760__$1 = (function (){var statearr_16766 = state_16760;
(statearr_16766[(8)] = inst_16701);

(statearr_16766[(9)] = inst_16700);

(statearr_16766[(10)] = inst_16698);

(statearr_16766[(11)] = inst_16699);

return statearr_16766;
})();
var statearr_16767_17783 = state_16760__$1;
(statearr_16767_17783[(2)] = null);

(statearr_16767_17783[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16761 === (24))){
var inst_16704 = (state_16760[(12)]);
var inst_16701 = inst_16704;
var state_16760__$1 = (function (){var statearr_16770 = state_16760;
(statearr_16770[(8)] = inst_16701);

return statearr_16770;
})();
var statearr_16771_17784 = state_16760__$1;
(statearr_16771_17784[(2)] = null);

(statearr_16771_17784[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16761 === (4))){
var inst_16713 = (state_16760[(7)]);
var inst_16715 = (state_16760[(13)]);
var inst_16712 = (state_16760[(2)]);
var inst_16713__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_16712,(0),null);
var inst_16714 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_16712,(1),null);
var inst_16715__$1 = (inst_16713__$1 == null);
var state_16760__$1 = (function (){var statearr_16772 = state_16760;
(statearr_16772[(7)] = inst_16713__$1);

(statearr_16772[(14)] = inst_16714);

(statearr_16772[(13)] = inst_16715__$1);

return statearr_16772;
})();
if(cljs.core.truth_(inst_16715__$1)){
var statearr_16773_17785 = state_16760__$1;
(statearr_16773_17785[(1)] = (5));

} else {
var statearr_16774_17786 = state_16760__$1;
(statearr_16774_17786[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16761 === (15))){
var inst_16705 = (state_16760[(15)]);
var inst_16734 = (state_16760[(16)]);
var inst_16734__$1 = cljs.core.empty_QMARK_(inst_16705);
var state_16760__$1 = (function (){var statearr_16775 = state_16760;
(statearr_16775[(16)] = inst_16734__$1);

return statearr_16775;
})();
if(inst_16734__$1){
var statearr_16776_17787 = state_16760__$1;
(statearr_16776_17787[(1)] = (17));

} else {
var statearr_16777_17788 = state_16760__$1;
(statearr_16777_17788[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16761 === (21))){
var inst_16704 = (state_16760[(12)]);
var inst_16701 = inst_16704;
var state_16760__$1 = (function (){var statearr_16778 = state_16760;
(statearr_16778[(8)] = inst_16701);

return statearr_16778;
})();
var statearr_16779_17789 = state_16760__$1;
(statearr_16779_17789[(2)] = null);

(statearr_16779_17789[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16761 === (13))){
var inst_16727 = (state_16760[(2)]);
var inst_16728 = calc_state();
var inst_16701 = inst_16728;
var state_16760__$1 = (function (){var statearr_16780 = state_16760;
(statearr_16780[(8)] = inst_16701);

(statearr_16780[(17)] = inst_16727);

return statearr_16780;
})();
var statearr_16781_17790 = state_16760__$1;
(statearr_16781_17790[(2)] = null);

(statearr_16781_17790[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16761 === (22))){
var inst_16754 = (state_16760[(2)]);
var state_16760__$1 = state_16760;
var statearr_16782_17791 = state_16760__$1;
(statearr_16782_17791[(2)] = inst_16754);

(statearr_16782_17791[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16761 === (6))){
var inst_16714 = (state_16760[(14)]);
var inst_16718 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_16714,change);
var state_16760__$1 = state_16760;
var statearr_16783_17792 = state_16760__$1;
(statearr_16783_17792[(2)] = inst_16718);

(statearr_16783_17792[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16761 === (25))){
var state_16760__$1 = state_16760;
var statearr_16784_17793 = state_16760__$1;
(statearr_16784_17793[(2)] = null);

(statearr_16784_17793[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16761 === (17))){
var inst_16714 = (state_16760[(14)]);
var inst_16706 = (state_16760[(18)]);
var inst_16736 = (inst_16706.cljs$core$IFn$_invoke$arity$1 ? inst_16706.cljs$core$IFn$_invoke$arity$1(inst_16714) : inst_16706.call(null,inst_16714));
var inst_16737 = cljs.core.not(inst_16736);
var state_16760__$1 = state_16760;
var statearr_16785_17794 = state_16760__$1;
(statearr_16785_17794[(2)] = inst_16737);

(statearr_16785_17794[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16761 === (3))){
var inst_16758 = (state_16760[(2)]);
var state_16760__$1 = state_16760;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16760__$1,inst_16758);
} else {
if((state_val_16761 === (12))){
var state_16760__$1 = state_16760;
var statearr_16786_17795 = state_16760__$1;
(statearr_16786_17795[(2)] = null);

(statearr_16786_17795[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16761 === (2))){
var inst_16701 = (state_16760[(8)]);
var inst_16704 = (state_16760[(12)]);
var inst_16704__$1 = cljs.core.__destructure_map(inst_16701);
var inst_16705 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_16704__$1,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_16706 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_16704__$1,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_16707 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_16704__$1,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var state_16760__$1 = (function (){var statearr_16787 = state_16760;
(statearr_16787[(15)] = inst_16705);

(statearr_16787[(12)] = inst_16704__$1);

(statearr_16787[(18)] = inst_16706);

return statearr_16787;
})();
return cljs.core.async.ioc_alts_BANG_(state_16760__$1,(4),inst_16707);
} else {
if((state_val_16761 === (23))){
var inst_16745 = (state_16760[(2)]);
var state_16760__$1 = state_16760;
if(cljs.core.truth_(inst_16745)){
var statearr_16788_17796 = state_16760__$1;
(statearr_16788_17796[(1)] = (24));

} else {
var statearr_16789_17797 = state_16760__$1;
(statearr_16789_17797[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16761 === (19))){
var inst_16740 = (state_16760[(2)]);
var state_16760__$1 = state_16760;
var statearr_16790_17798 = state_16760__$1;
(statearr_16790_17798[(2)] = inst_16740);

(statearr_16790_17798[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16761 === (11))){
var inst_16714 = (state_16760[(14)]);
var inst_16724 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(cs,cljs.core.dissoc,inst_16714);
var state_16760__$1 = state_16760;
var statearr_16791_17799 = state_16760__$1;
(statearr_16791_17799[(2)] = inst_16724);

(statearr_16791_17799[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16761 === (9))){
var inst_16705 = (state_16760[(15)]);
var inst_16714 = (state_16760[(14)]);
var inst_16731 = (state_16760[(19)]);
var inst_16731__$1 = (inst_16705.cljs$core$IFn$_invoke$arity$1 ? inst_16705.cljs$core$IFn$_invoke$arity$1(inst_16714) : inst_16705.call(null,inst_16714));
var state_16760__$1 = (function (){var statearr_16792 = state_16760;
(statearr_16792[(19)] = inst_16731__$1);

return statearr_16792;
})();
if(cljs.core.truth_(inst_16731__$1)){
var statearr_16793_17800 = state_16760__$1;
(statearr_16793_17800[(1)] = (14));

} else {
var statearr_16794_17801 = state_16760__$1;
(statearr_16794_17801[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16761 === (5))){
var inst_16715 = (state_16760[(13)]);
var state_16760__$1 = state_16760;
var statearr_16795_17802 = state_16760__$1;
(statearr_16795_17802[(2)] = inst_16715);

(statearr_16795_17802[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16761 === (14))){
var inst_16731 = (state_16760[(19)]);
var state_16760__$1 = state_16760;
var statearr_16796_17803 = state_16760__$1;
(statearr_16796_17803[(2)] = inst_16731);

(statearr_16796_17803[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16761 === (26))){
var inst_16750 = (state_16760[(2)]);
var state_16760__$1 = state_16760;
var statearr_16797_17804 = state_16760__$1;
(statearr_16797_17804[(2)] = inst_16750);

(statearr_16797_17804[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16761 === (16))){
var inst_16742 = (state_16760[(2)]);
var state_16760__$1 = state_16760;
if(cljs.core.truth_(inst_16742)){
var statearr_16798_17805 = state_16760__$1;
(statearr_16798_17805[(1)] = (20));

} else {
var statearr_16799_17806 = state_16760__$1;
(statearr_16799_17806[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16761 === (10))){
var inst_16756 = (state_16760[(2)]);
var state_16760__$1 = state_16760;
var statearr_16800_17807 = state_16760__$1;
(statearr_16800_17807[(2)] = inst_16756);

(statearr_16800_17807[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16761 === (18))){
var inst_16734 = (state_16760[(16)]);
var state_16760__$1 = state_16760;
var statearr_16801_17808 = state_16760__$1;
(statearr_16801_17808[(2)] = inst_16734);

(statearr_16801_17808[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16761 === (8))){
var inst_16713 = (state_16760[(7)]);
var inst_16722 = (inst_16713 == null);
var state_16760__$1 = state_16760;
if(cljs.core.truth_(inst_16722)){
var statearr_16802_17809 = state_16760__$1;
(statearr_16802_17809[(1)] = (11));

} else {
var statearr_16803_17810 = state_16760__$1;
(statearr_16803_17810[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mix_$_state_machine__15333__auto__ = null;
var cljs$core$async$mix_$_state_machine__15333__auto____0 = (function (){
var statearr_16804 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_16804[(0)] = cljs$core$async$mix_$_state_machine__15333__auto__);

(statearr_16804[(1)] = (1));

return statearr_16804;
});
var cljs$core$async$mix_$_state_machine__15333__auto____1 = (function (state_16760){
while(true){
var ret_value__15334__auto__ = (function (){try{while(true){
var result__15335__auto__ = switch__15332__auto__(state_16760);
if(cljs.core.keyword_identical_QMARK_(result__15335__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__15335__auto__;
}
break;
}
}catch (e16805){var ex__15336__auto__ = e16805;
var statearr_16806_17811 = state_16760;
(statearr_16806_17811[(2)] = ex__15336__auto__);


if(cljs.core.seq((state_16760[(4)]))){
var statearr_16807_17812 = state_16760;
(statearr_16807_17812[(1)] = cljs.core.first((state_16760[(4)])));

} else {
throw ex__15336__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__15334__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17813 = state_16760;
state_16760 = G__17813;
continue;
} else {
return ret_value__15334__auto__;
}
break;
}
});
cljs$core$async$mix_$_state_machine__15333__auto__ = function(state_16760){
switch(arguments.length){
case 0:
return cljs$core$async$mix_$_state_machine__15333__auto____0.call(this);
case 1:
return cljs$core$async$mix_$_state_machine__15333__auto____1.call(this,state_16760);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mix_$_state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mix_$_state_machine__15333__auto____0;
cljs$core$async$mix_$_state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mix_$_state_machine__15333__auto____1;
return cljs$core$async$mix_$_state_machine__15333__auto__;
})()
})();
var state__15598__auto__ = (function (){var statearr_16808 = f__15597__auto__();
(statearr_16808[(6)] = c__15596__auto___17780);

return statearr_16808;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15598__auto__);
}));


return m;
});
/**
 * Adds ch as an input to the mix
 */
cljs.core.async.admix = (function cljs$core$async$admix(mix,ch){
return cljs.core.async.admix_STAR_(mix,ch);
});
/**
 * Removes ch as an input to the mix
 */
cljs.core.async.unmix = (function cljs$core$async$unmix(mix,ch){
return cljs.core.async.unmix_STAR_(mix,ch);
});
/**
 * removes all inputs from the mix
 */
cljs.core.async.unmix_all = (function cljs$core$async$unmix_all(mix){
return cljs.core.async.unmix_all_STAR_(mix);
});
/**
 * Atomically sets the state(s) of one or more channels in a mix. The
 *   state map is a map of channels -> channel-state-map. A
 *   channel-state-map is a map of attrs -> boolean, where attr is one or
 *   more of :mute, :pause or :solo. Any states supplied are merged with
 *   the current state.
 * 
 *   Note that channels can be added to a mix via toggle, which can be
 *   used to add channels in a particular (e.g. paused) state.
 */
cljs.core.async.toggle = (function cljs$core$async$toggle(mix,state_map){
return cljs.core.async.toggle_STAR_(mix,state_map);
});
/**
 * Sets the solo mode of the mix. mode must be one of :mute or :pause
 */
cljs.core.async.solo_mode = (function cljs$core$async$solo_mode(mix,mode){
return cljs.core.async.solo_mode_STAR_(mix,mode);
});

/**
 * @interface
 */
cljs.core.async.Pub = function(){};

var cljs$core$async$Pub$sub_STAR_$dyn_17814 = (function (p,v,ch,close_QMARK_){
var x__5393__auto__ = (((p == null))?null:p);
var m__5394__auto__ = (cljs.core.async.sub_STAR_[goog.typeOf(x__5393__auto__)]);
if((!((m__5394__auto__ == null)))){
return (m__5394__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5394__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5394__auto__.call(null,p,v,ch,close_QMARK_));
} else {
var m__5392__auto__ = (cljs.core.async.sub_STAR_["_"]);
if((!((m__5392__auto__ == null)))){
return (m__5392__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5392__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5392__auto__.call(null,p,v,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Pub.sub*",p);
}
}
});
cljs.core.async.sub_STAR_ = (function cljs$core$async$sub_STAR_(p,v,ch,close_QMARK_){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$sub_STAR_$arity$4 == null)))))){
return p.cljs$core$async$Pub$sub_STAR_$arity$4(p,v,ch,close_QMARK_);
} else {
return cljs$core$async$Pub$sub_STAR_$dyn_17814(p,v,ch,close_QMARK_);
}
});

var cljs$core$async$Pub$unsub_STAR_$dyn_17815 = (function (p,v,ch){
var x__5393__auto__ = (((p == null))?null:p);
var m__5394__auto__ = (cljs.core.async.unsub_STAR_[goog.typeOf(x__5393__auto__)]);
if((!((m__5394__auto__ == null)))){
return (m__5394__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5394__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5394__auto__.call(null,p,v,ch));
} else {
var m__5392__auto__ = (cljs.core.async.unsub_STAR_["_"]);
if((!((m__5392__auto__ == null)))){
return (m__5392__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5392__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5392__auto__.call(null,p,v,ch));
} else {
throw cljs.core.missing_protocol("Pub.unsub*",p);
}
}
});
cljs.core.async.unsub_STAR_ = (function cljs$core$async$unsub_STAR_(p,v,ch){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_STAR_$arity$3 == null)))))){
return p.cljs$core$async$Pub$unsub_STAR_$arity$3(p,v,ch);
} else {
return cljs$core$async$Pub$unsub_STAR_$dyn_17815(p,v,ch);
}
});

var cljs$core$async$Pub$unsub_all_STAR_$dyn_17816 = (function() {
var G__17817 = null;
var G__17817__1 = (function (p){
var x__5393__auto__ = (((p == null))?null:p);
var m__5394__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5393__auto__)]);
if((!((m__5394__auto__ == null)))){
return (m__5394__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5394__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5394__auto__.call(null,p));
} else {
var m__5392__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5392__auto__ == null)))){
return (m__5392__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5392__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5392__auto__.call(null,p));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
var G__17817__2 = (function (p,v){
var x__5393__auto__ = (((p == null))?null:p);
var m__5394__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5393__auto__)]);
if((!((m__5394__auto__ == null)))){
return (m__5394__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5394__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5394__auto__.call(null,p,v));
} else {
var m__5392__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5392__auto__ == null)))){
return (m__5392__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5392__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5392__auto__.call(null,p,v));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
G__17817 = function(p,v){
switch(arguments.length){
case 1:
return G__17817__1.call(this,p);
case 2:
return G__17817__2.call(this,p,v);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__17817.cljs$core$IFn$_invoke$arity$1 = G__17817__1;
G__17817.cljs$core$IFn$_invoke$arity$2 = G__17817__2;
return G__17817;
})()
;
cljs.core.async.unsub_all_STAR_ = (function cljs$core$async$unsub_all_STAR_(var_args){
var G__16812 = arguments.length;
switch (G__16812) {
case 1:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1 = (function (p){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$1 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$1(p);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_17816(p);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (p,v){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$2 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$2(p,v);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_17816(p,v);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$lang$maxFixedArity = 2);



/**
* @constructor
 * @implements {cljs.core.async.Pub}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async16828 = (function (ch,topic_fn,buf_fn,mults,ensure_mult,meta16829){
this.ch = ch;
this.topic_fn = topic_fn;
this.buf_fn = buf_fn;
this.mults = mults;
this.ensure_mult = ensure_mult;
this.meta16829 = meta16829;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async16828.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_16830,meta16829__$1){
var self__ = this;
var _16830__$1 = this;
return (new cljs.core.async.t_cljs$core$async16828(self__.ch,self__.topic_fn,self__.buf_fn,self__.mults,self__.ensure_mult,meta16829__$1));
}));

(cljs.core.async.t_cljs$core$async16828.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_16830){
var self__ = this;
var _16830__$1 = this;
return self__.meta16829;
}));

(cljs.core.async.t_cljs$core$async16828.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16828.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async16828.prototype.cljs$core$async$Pub$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16828.prototype.cljs$core$async$Pub$sub_STAR_$arity$4 = (function (p,topic,ch__$1,close_QMARK_){
var self__ = this;
var p__$1 = this;
var m = (self__.ensure_mult.cljs$core$IFn$_invoke$arity$1 ? self__.ensure_mult.cljs$core$IFn$_invoke$arity$1(topic) : self__.ensure_mult.call(null,topic));
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(m,ch__$1,close_QMARK_);
}));

(cljs.core.async.t_cljs$core$async16828.prototype.cljs$core$async$Pub$unsub_STAR_$arity$3 = (function (p,topic,ch__$1){
var self__ = this;
var p__$1 = this;
var temp__5804__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.mults),topic);
if(cljs.core.truth_(temp__5804__auto__)){
var m = temp__5804__auto__;
return cljs.core.async.untap(m,ch__$1);
} else {
return null;
}
}));

(cljs.core.async.t_cljs$core$async16828.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reset_BANG_(self__.mults,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.core.async.t_cljs$core$async16828.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$2 = (function (_,topic){
var self__ = this;
var ___$1 = this;
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.mults,cljs.core.dissoc,topic);
}));

(cljs.core.async.t_cljs$core$async16828.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"topic-fn","topic-fn",-862449736,null),new cljs.core.Symbol(null,"buf-fn","buf-fn",-1200281591,null),new cljs.core.Symbol(null,"mults","mults",-461114485,null),new cljs.core.Symbol(null,"ensure-mult","ensure-mult",1796584816,null),new cljs.core.Symbol(null,"meta16829","meta16829",-1541859196,null)], null);
}));

(cljs.core.async.t_cljs$core$async16828.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async16828.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async16828");

(cljs.core.async.t_cljs$core$async16828.cljs$lang$ctorPrWriter = (function (this__5330__auto__,writer__5331__auto__,opt__5332__auto__){
return cljs.core._write(writer__5331__auto__,"cljs.core.async/t_cljs$core$async16828");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async16828.
 */
cljs.core.async.__GT_t_cljs$core$async16828 = (function cljs$core$async$__GT_t_cljs$core$async16828(ch,topic_fn,buf_fn,mults,ensure_mult,meta16829){
return (new cljs.core.async.t_cljs$core$async16828(ch,topic_fn,buf_fn,mults,ensure_mult,meta16829));
});


/**
 * Creates and returns a pub(lication) of the supplied channel,
 *   partitioned into topics by the topic-fn. topic-fn will be applied to
 *   each value on the channel and the result will determine the 'topic'
 *   on which that value will be put. Channels can be subscribed to
 *   receive copies of topics using 'sub', and unsubscribed using
 *   'unsub'. Each topic will be handled by an internal mult on a
 *   dedicated channel. By default these internal channels are
 *   unbuffered, but a buf-fn can be supplied which, given a topic,
 *   creates a buffer with desired properties.
 * 
 *   Each item is distributed to all subs in parallel and synchronously,
 *   i.e. each sub must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow subs from holding up the pub.
 * 
 *   Items received when there are no matching subs get dropped.
 * 
 *   Note that if buf-fns are used then each topic is handled
 *   asynchronously, i.e. if a channel is subscribed to more than one
 *   topic it should not expect them to be interleaved identically with
 *   the source.
 */
cljs.core.async.pub = (function cljs$core$async$pub(var_args){
var G__16822 = arguments.length;
switch (G__16822) {
case 2:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2 = (function (ch,topic_fn){
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3(ch,topic_fn,cljs.core.constantly(null));
}));

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3 = (function (ch,topic_fn,buf_fn){
var mults = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var ensure_mult = (function (topic){
var or__5045__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(mults),topic);
if(cljs.core.truth_(or__5045__auto__)){
return or__5045__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(mults,(function (p1__16819_SHARP_){
if(cljs.core.truth_((p1__16819_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__16819_SHARP_.cljs$core$IFn$_invoke$arity$1(topic) : p1__16819_SHARP_.call(null,topic)))){
return p1__16819_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__16819_SHARP_,topic,cljs.core.async.mult(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((buf_fn.cljs$core$IFn$_invoke$arity$1 ? buf_fn.cljs$core$IFn$_invoke$arity$1(topic) : buf_fn.call(null,topic)))));
}
})),topic);
}
});
var p = (new cljs.core.async.t_cljs$core$async16828(ch,topic_fn,buf_fn,mults,ensure_mult,cljs.core.PersistentArrayMap.EMPTY));
var c__15596__auto___17820 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15597__auto__ = (function (){var switch__15332__auto__ = (function (state_16902){
var state_val_16903 = (state_16902[(1)]);
if((state_val_16903 === (7))){
var inst_16898 = (state_16902[(2)]);
var state_16902__$1 = state_16902;
var statearr_16904_17821 = state_16902__$1;
(statearr_16904_17821[(2)] = inst_16898);

(statearr_16904_17821[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16903 === (20))){
var state_16902__$1 = state_16902;
var statearr_16905_17822 = state_16902__$1;
(statearr_16905_17822[(2)] = null);

(statearr_16905_17822[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16903 === (1))){
var state_16902__$1 = state_16902;
var statearr_16906_17823 = state_16902__$1;
(statearr_16906_17823[(2)] = null);

(statearr_16906_17823[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16903 === (24))){
var inst_16881 = (state_16902[(7)]);
var inst_16890 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(mults,cljs.core.dissoc,inst_16881);
var state_16902__$1 = state_16902;
var statearr_16907_17824 = state_16902__$1;
(statearr_16907_17824[(2)] = inst_16890);

(statearr_16907_17824[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16903 === (4))){
var inst_16833 = (state_16902[(8)]);
var inst_16833__$1 = (state_16902[(2)]);
var inst_16834 = (inst_16833__$1 == null);
var state_16902__$1 = (function (){var statearr_16908 = state_16902;
(statearr_16908[(8)] = inst_16833__$1);

return statearr_16908;
})();
if(cljs.core.truth_(inst_16834)){
var statearr_16909_17825 = state_16902__$1;
(statearr_16909_17825[(1)] = (5));

} else {
var statearr_16910_17826 = state_16902__$1;
(statearr_16910_17826[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16903 === (15))){
var inst_16875 = (state_16902[(2)]);
var state_16902__$1 = state_16902;
var statearr_16911_17827 = state_16902__$1;
(statearr_16911_17827[(2)] = inst_16875);

(statearr_16911_17827[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16903 === (21))){
var inst_16895 = (state_16902[(2)]);
var state_16902__$1 = (function (){var statearr_16912 = state_16902;
(statearr_16912[(9)] = inst_16895);

return statearr_16912;
})();
var statearr_16913_17828 = state_16902__$1;
(statearr_16913_17828[(2)] = null);

(statearr_16913_17828[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16903 === (13))){
var inst_16857 = (state_16902[(10)]);
var inst_16859 = cljs.core.chunked_seq_QMARK_(inst_16857);
var state_16902__$1 = state_16902;
if(inst_16859){
var statearr_16914_17829 = state_16902__$1;
(statearr_16914_17829[(1)] = (16));

} else {
var statearr_16915_17830 = state_16902__$1;
(statearr_16915_17830[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16903 === (22))){
var inst_16887 = (state_16902[(2)]);
var state_16902__$1 = state_16902;
if(cljs.core.truth_(inst_16887)){
var statearr_16916_17831 = state_16902__$1;
(statearr_16916_17831[(1)] = (23));

} else {
var statearr_16917_17832 = state_16902__$1;
(statearr_16917_17832[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16903 === (6))){
var inst_16833 = (state_16902[(8)]);
var inst_16883 = (state_16902[(11)]);
var inst_16881 = (state_16902[(7)]);
var inst_16881__$1 = (topic_fn.cljs$core$IFn$_invoke$arity$1 ? topic_fn.cljs$core$IFn$_invoke$arity$1(inst_16833) : topic_fn.call(null,inst_16833));
var inst_16882 = cljs.core.deref(mults);
var inst_16883__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_16882,inst_16881__$1);
var state_16902__$1 = (function (){var statearr_16918 = state_16902;
(statearr_16918[(11)] = inst_16883__$1);

(statearr_16918[(7)] = inst_16881__$1);

return statearr_16918;
})();
if(cljs.core.truth_(inst_16883__$1)){
var statearr_16919_17833 = state_16902__$1;
(statearr_16919_17833[(1)] = (19));

} else {
var statearr_16920_17834 = state_16902__$1;
(statearr_16920_17834[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16903 === (25))){
var inst_16892 = (state_16902[(2)]);
var state_16902__$1 = state_16902;
var statearr_16921_17835 = state_16902__$1;
(statearr_16921_17835[(2)] = inst_16892);

(statearr_16921_17835[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16903 === (17))){
var inst_16857 = (state_16902[(10)]);
var inst_16866 = cljs.core.first(inst_16857);
var inst_16867 = cljs.core.async.muxch_STAR_(inst_16866);
var inst_16868 = cljs.core.async.close_BANG_(inst_16867);
var inst_16869 = cljs.core.next(inst_16857);
var inst_16843 = inst_16869;
var inst_16844 = null;
var inst_16845 = (0);
var inst_16846 = (0);
var state_16902__$1 = (function (){var statearr_16922 = state_16902;
(statearr_16922[(12)] = inst_16846);

(statearr_16922[(13)] = inst_16868);

(statearr_16922[(14)] = inst_16845);

(statearr_16922[(15)] = inst_16844);

(statearr_16922[(16)] = inst_16843);

return statearr_16922;
})();
var statearr_16923_17836 = state_16902__$1;
(statearr_16923_17836[(2)] = null);

(statearr_16923_17836[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16903 === (3))){
var inst_16900 = (state_16902[(2)]);
var state_16902__$1 = state_16902;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16902__$1,inst_16900);
} else {
if((state_val_16903 === (12))){
var inst_16877 = (state_16902[(2)]);
var state_16902__$1 = state_16902;
var statearr_16924_17837 = state_16902__$1;
(statearr_16924_17837[(2)] = inst_16877);

(statearr_16924_17837[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16903 === (2))){
var state_16902__$1 = state_16902;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16902__$1,(4),ch);
} else {
if((state_val_16903 === (23))){
var state_16902__$1 = state_16902;
var statearr_16925_17838 = state_16902__$1;
(statearr_16925_17838[(2)] = null);

(statearr_16925_17838[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16903 === (19))){
var inst_16833 = (state_16902[(8)]);
var inst_16883 = (state_16902[(11)]);
var inst_16885 = cljs.core.async.muxch_STAR_(inst_16883);
var state_16902__$1 = state_16902;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16902__$1,(22),inst_16885,inst_16833);
} else {
if((state_val_16903 === (11))){
var inst_16843 = (state_16902[(16)]);
var inst_16857 = (state_16902[(10)]);
var inst_16857__$1 = cljs.core.seq(inst_16843);
var state_16902__$1 = (function (){var statearr_16926 = state_16902;
(statearr_16926[(10)] = inst_16857__$1);

return statearr_16926;
})();
if(inst_16857__$1){
var statearr_16927_17839 = state_16902__$1;
(statearr_16927_17839[(1)] = (13));

} else {
var statearr_16928_17840 = state_16902__$1;
(statearr_16928_17840[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16903 === (9))){
var inst_16879 = (state_16902[(2)]);
var state_16902__$1 = state_16902;
var statearr_16929_17841 = state_16902__$1;
(statearr_16929_17841[(2)] = inst_16879);

(statearr_16929_17841[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16903 === (5))){
var inst_16840 = cljs.core.deref(mults);
var inst_16841 = cljs.core.vals(inst_16840);
var inst_16842 = cljs.core.seq(inst_16841);
var inst_16843 = inst_16842;
var inst_16844 = null;
var inst_16845 = (0);
var inst_16846 = (0);
var state_16902__$1 = (function (){var statearr_16930 = state_16902;
(statearr_16930[(12)] = inst_16846);

(statearr_16930[(14)] = inst_16845);

(statearr_16930[(15)] = inst_16844);

(statearr_16930[(16)] = inst_16843);

return statearr_16930;
})();
var statearr_16931_17842 = state_16902__$1;
(statearr_16931_17842[(2)] = null);

(statearr_16931_17842[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16903 === (14))){
var state_16902__$1 = state_16902;
var statearr_16935_17843 = state_16902__$1;
(statearr_16935_17843[(2)] = null);

(statearr_16935_17843[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16903 === (16))){
var inst_16857 = (state_16902[(10)]);
var inst_16861 = cljs.core.chunk_first(inst_16857);
var inst_16862 = cljs.core.chunk_rest(inst_16857);
var inst_16863 = cljs.core.count(inst_16861);
var inst_16843 = inst_16862;
var inst_16844 = inst_16861;
var inst_16845 = inst_16863;
var inst_16846 = (0);
var state_16902__$1 = (function (){var statearr_16936 = state_16902;
(statearr_16936[(12)] = inst_16846);

(statearr_16936[(14)] = inst_16845);

(statearr_16936[(15)] = inst_16844);

(statearr_16936[(16)] = inst_16843);

return statearr_16936;
})();
var statearr_16937_17844 = state_16902__$1;
(statearr_16937_17844[(2)] = null);

(statearr_16937_17844[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16903 === (10))){
var inst_16846 = (state_16902[(12)]);
var inst_16845 = (state_16902[(14)]);
var inst_16844 = (state_16902[(15)]);
var inst_16843 = (state_16902[(16)]);
var inst_16851 = cljs.core._nth(inst_16844,inst_16846);
var inst_16852 = cljs.core.async.muxch_STAR_(inst_16851);
var inst_16853 = cljs.core.async.close_BANG_(inst_16852);
var inst_16854 = (inst_16846 + (1));
var tmp16932 = inst_16845;
var tmp16933 = inst_16844;
var tmp16934 = inst_16843;
var inst_16843__$1 = tmp16934;
var inst_16844__$1 = tmp16933;
var inst_16845__$1 = tmp16932;
var inst_16846__$1 = inst_16854;
var state_16902__$1 = (function (){var statearr_16938 = state_16902;
(statearr_16938[(12)] = inst_16846__$1);

(statearr_16938[(14)] = inst_16845__$1);

(statearr_16938[(15)] = inst_16844__$1);

(statearr_16938[(17)] = inst_16853);

(statearr_16938[(16)] = inst_16843__$1);

return statearr_16938;
})();
var statearr_16939_17845 = state_16902__$1;
(statearr_16939_17845[(2)] = null);

(statearr_16939_17845[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16903 === (18))){
var inst_16872 = (state_16902[(2)]);
var state_16902__$1 = state_16902;
var statearr_16940_17846 = state_16902__$1;
(statearr_16940_17846[(2)] = inst_16872);

(statearr_16940_17846[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16903 === (8))){
var inst_16846 = (state_16902[(12)]);
var inst_16845 = (state_16902[(14)]);
var inst_16848 = (inst_16846 < inst_16845);
var inst_16849 = inst_16848;
var state_16902__$1 = state_16902;
if(cljs.core.truth_(inst_16849)){
var statearr_16941_17847 = state_16902__$1;
(statearr_16941_17847[(1)] = (10));

} else {
var statearr_16942_17848 = state_16902__$1;
(statearr_16942_17848[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__15333__auto__ = null;
var cljs$core$async$state_machine__15333__auto____0 = (function (){
var statearr_16943 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_16943[(0)] = cljs$core$async$state_machine__15333__auto__);

(statearr_16943[(1)] = (1));

return statearr_16943;
});
var cljs$core$async$state_machine__15333__auto____1 = (function (state_16902){
while(true){
var ret_value__15334__auto__ = (function (){try{while(true){
var result__15335__auto__ = switch__15332__auto__(state_16902);
if(cljs.core.keyword_identical_QMARK_(result__15335__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__15335__auto__;
}
break;
}
}catch (e16944){var ex__15336__auto__ = e16944;
var statearr_16945_17849 = state_16902;
(statearr_16945_17849[(2)] = ex__15336__auto__);


if(cljs.core.seq((state_16902[(4)]))){
var statearr_16946_17850 = state_16902;
(statearr_16946_17850[(1)] = cljs.core.first((state_16902[(4)])));

} else {
throw ex__15336__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__15334__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17851 = state_16902;
state_16902 = G__17851;
continue;
} else {
return ret_value__15334__auto__;
}
break;
}
});
cljs$core$async$state_machine__15333__auto__ = function(state_16902){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__15333__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__15333__auto____1.call(this,state_16902);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__15333__auto____0;
cljs$core$async$state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__15333__auto____1;
return cljs$core$async$state_machine__15333__auto__;
})()
})();
var state__15598__auto__ = (function (){var statearr_16947 = f__15597__auto__();
(statearr_16947[(6)] = c__15596__auto___17820);

return statearr_16947;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15598__auto__);
}));


return p;
}));

(cljs.core.async.pub.cljs$lang$maxFixedArity = 3);

/**
 * Subscribes a channel to a topic of a pub.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.sub = (function cljs$core$async$sub(var_args){
var G__16949 = arguments.length;
switch (G__16949) {
case 3:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3 = (function (p,topic,ch){
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4(p,topic,ch,true);
}));

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4 = (function (p,topic,ch,close_QMARK_){
return cljs.core.async.sub_STAR_(p,topic,ch,close_QMARK_);
}));

(cljs.core.async.sub.cljs$lang$maxFixedArity = 4);

/**
 * Unsubscribes a channel from a topic of a pub
 */
cljs.core.async.unsub = (function cljs$core$async$unsub(p,topic,ch){
return cljs.core.async.unsub_STAR_(p,topic,ch);
});
/**
 * Unsubscribes all channels from a pub, or a topic of a pub
 */
cljs.core.async.unsub_all = (function cljs$core$async$unsub_all(var_args){
var G__16951 = arguments.length;
switch (G__16951) {
case 1:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1 = (function (p){
return cljs.core.async.unsub_all_STAR_(p);
}));

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2 = (function (p,topic){
return cljs.core.async.unsub_all_STAR_(p,topic);
}));

(cljs.core.async.unsub_all.cljs$lang$maxFixedArity = 2);

/**
 * Takes a function and a collection of source channels, and returns a
 *   channel which contains the values produced by applying f to the set
 *   of first items taken from each source channel, followed by applying
 *   f to the set of second items from each channel, until any one of the
 *   channels is closed, at which point the output channel will be
 *   closed. The returned channel will be unbuffered by default, or a
 *   buf-or-n can be supplied
 */
cljs.core.async.map = (function cljs$core$async$map(var_args){
var G__16953 = arguments.length;
switch (G__16953) {
case 2:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$2 = (function (f,chs){
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3(f,chs,null);
}));

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$3 = (function (f,chs,buf_or_n){
var chs__$1 = cljs.core.vec(chs);
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var cnt = cljs.core.count(chs__$1);
var rets = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(cnt);
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (i){
return (function (ret){
(rets[i] = ret);

if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,rets.slice((0)));
} else {
return null;
}
});
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cnt));
if((cnt === (0))){
cljs.core.async.close_BANG_(out);
} else {
var c__15596__auto___17855 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15597__auto__ = (function (){var switch__15332__auto__ = (function (state_16996){
var state_val_16997 = (state_16996[(1)]);
if((state_val_16997 === (7))){
var state_16996__$1 = state_16996;
var statearr_16998_17856 = state_16996__$1;
(statearr_16998_17856[(2)] = null);

(statearr_16998_17856[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16997 === (1))){
var state_16996__$1 = state_16996;
var statearr_16999_17857 = state_16996__$1;
(statearr_16999_17857[(2)] = null);

(statearr_16999_17857[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16997 === (4))){
var inst_16956 = (state_16996[(7)]);
var inst_16957 = (state_16996[(8)]);
var inst_16959 = (inst_16957 < inst_16956);
var state_16996__$1 = state_16996;
if(cljs.core.truth_(inst_16959)){
var statearr_17000_17858 = state_16996__$1;
(statearr_17000_17858[(1)] = (6));

} else {
var statearr_17001_17859 = state_16996__$1;
(statearr_17001_17859[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16997 === (15))){
var inst_16982 = (state_16996[(9)]);
var inst_16987 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,inst_16982);
var state_16996__$1 = state_16996;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16996__$1,(17),out,inst_16987);
} else {
if((state_val_16997 === (13))){
var inst_16982 = (state_16996[(9)]);
var inst_16982__$1 = (state_16996[(2)]);
var inst_16983 = cljs.core.some(cljs.core.nil_QMARK_,inst_16982__$1);
var state_16996__$1 = (function (){var statearr_17002 = state_16996;
(statearr_17002[(9)] = inst_16982__$1);

return statearr_17002;
})();
if(cljs.core.truth_(inst_16983)){
var statearr_17003_17860 = state_16996__$1;
(statearr_17003_17860[(1)] = (14));

} else {
var statearr_17004_17861 = state_16996__$1;
(statearr_17004_17861[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16997 === (6))){
var state_16996__$1 = state_16996;
var statearr_17005_17862 = state_16996__$1;
(statearr_17005_17862[(2)] = null);

(statearr_17005_17862[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16997 === (17))){
var inst_16989 = (state_16996[(2)]);
var state_16996__$1 = (function (){var statearr_17007 = state_16996;
(statearr_17007[(10)] = inst_16989);

return statearr_17007;
})();
var statearr_17008_17863 = state_16996__$1;
(statearr_17008_17863[(2)] = null);

(statearr_17008_17863[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16997 === (3))){
var inst_16994 = (state_16996[(2)]);
var state_16996__$1 = state_16996;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16996__$1,inst_16994);
} else {
if((state_val_16997 === (12))){
var _ = (function (){var statearr_17009 = state_16996;
(statearr_17009[(4)] = cljs.core.rest((state_16996[(4)])));

return statearr_17009;
})();
var state_16996__$1 = state_16996;
var ex17006 = (state_16996__$1[(2)]);
var statearr_17010_17864 = state_16996__$1;
(statearr_17010_17864[(5)] = ex17006);


if((ex17006 instanceof Object)){
var statearr_17011_17865 = state_16996__$1;
(statearr_17011_17865[(1)] = (11));

(statearr_17011_17865[(5)] = null);

} else {
throw ex17006;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16997 === (2))){
var inst_16955 = cljs.core.reset_BANG_(dctr,cnt);
var inst_16956 = cnt;
var inst_16957 = (0);
var state_16996__$1 = (function (){var statearr_17012 = state_16996;
(statearr_17012[(11)] = inst_16955);

(statearr_17012[(7)] = inst_16956);

(statearr_17012[(8)] = inst_16957);

return statearr_17012;
})();
var statearr_17013_17866 = state_16996__$1;
(statearr_17013_17866[(2)] = null);

(statearr_17013_17866[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16997 === (11))){
var inst_16961 = (state_16996[(2)]);
var inst_16962 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec);
var state_16996__$1 = (function (){var statearr_17014 = state_16996;
(statearr_17014[(12)] = inst_16961);

return statearr_17014;
})();
var statearr_17015_17867 = state_16996__$1;
(statearr_17015_17867[(2)] = inst_16962);

(statearr_17015_17867[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16997 === (9))){
var inst_16957 = (state_16996[(8)]);
var _ = (function (){var statearr_17016 = state_16996;
(statearr_17016[(4)] = cljs.core.cons((12),(state_16996[(4)])));

return statearr_17016;
})();
var inst_16968 = (chs__$1.cljs$core$IFn$_invoke$arity$1 ? chs__$1.cljs$core$IFn$_invoke$arity$1(inst_16957) : chs__$1.call(null,inst_16957));
var inst_16969 = (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(inst_16957) : done.call(null,inst_16957));
var inst_16970 = cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2(inst_16968,inst_16969);
var ___$1 = (function (){var statearr_17017 = state_16996;
(statearr_17017[(4)] = cljs.core.rest((state_16996[(4)])));

return statearr_17017;
})();
var state_16996__$1 = state_16996;
var statearr_17018_17868 = state_16996__$1;
(statearr_17018_17868[(2)] = inst_16970);

(statearr_17018_17868[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16997 === (5))){
var inst_16980 = (state_16996[(2)]);
var state_16996__$1 = (function (){var statearr_17019 = state_16996;
(statearr_17019[(13)] = inst_16980);

return statearr_17019;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16996__$1,(13),dchan);
} else {
if((state_val_16997 === (14))){
var inst_16985 = cljs.core.async.close_BANG_(out);
var state_16996__$1 = state_16996;
var statearr_17020_17869 = state_16996__$1;
(statearr_17020_17869[(2)] = inst_16985);

(statearr_17020_17869[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16997 === (16))){
var inst_16992 = (state_16996[(2)]);
var state_16996__$1 = state_16996;
var statearr_17021_17870 = state_16996__$1;
(statearr_17021_17870[(2)] = inst_16992);

(statearr_17021_17870[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16997 === (10))){
var inst_16957 = (state_16996[(8)]);
var inst_16973 = (state_16996[(2)]);
var inst_16974 = (inst_16957 + (1));
var inst_16957__$1 = inst_16974;
var state_16996__$1 = (function (){var statearr_17022 = state_16996;
(statearr_17022[(14)] = inst_16973);

(statearr_17022[(8)] = inst_16957__$1);

return statearr_17022;
})();
var statearr_17023_17871 = state_16996__$1;
(statearr_17023_17871[(2)] = null);

(statearr_17023_17871[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16997 === (8))){
var inst_16978 = (state_16996[(2)]);
var state_16996__$1 = state_16996;
var statearr_17024_17872 = state_16996__$1;
(statearr_17024_17872[(2)] = inst_16978);

(statearr_17024_17872[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__15333__auto__ = null;
var cljs$core$async$state_machine__15333__auto____0 = (function (){
var statearr_17025 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_17025[(0)] = cljs$core$async$state_machine__15333__auto__);

(statearr_17025[(1)] = (1));

return statearr_17025;
});
var cljs$core$async$state_machine__15333__auto____1 = (function (state_16996){
while(true){
var ret_value__15334__auto__ = (function (){try{while(true){
var result__15335__auto__ = switch__15332__auto__(state_16996);
if(cljs.core.keyword_identical_QMARK_(result__15335__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__15335__auto__;
}
break;
}
}catch (e17026){var ex__15336__auto__ = e17026;
var statearr_17027_17873 = state_16996;
(statearr_17027_17873[(2)] = ex__15336__auto__);


if(cljs.core.seq((state_16996[(4)]))){
var statearr_17028_17874 = state_16996;
(statearr_17028_17874[(1)] = cljs.core.first((state_16996[(4)])));

} else {
throw ex__15336__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__15334__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17875 = state_16996;
state_16996 = G__17875;
continue;
} else {
return ret_value__15334__auto__;
}
break;
}
});
cljs$core$async$state_machine__15333__auto__ = function(state_16996){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__15333__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__15333__auto____1.call(this,state_16996);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__15333__auto____0;
cljs$core$async$state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__15333__auto____1;
return cljs$core$async$state_machine__15333__auto__;
})()
})();
var state__15598__auto__ = (function (){var statearr_17029 = f__15597__auto__();
(statearr_17029[(6)] = c__15596__auto___17855);

return statearr_17029;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15598__auto__);
}));

}

return out;
}));

(cljs.core.async.map.cljs$lang$maxFixedArity = 3);

/**
 * Takes a collection of source channels and returns a channel which
 *   contains all values taken from them. The returned channel will be
 *   unbuffered by default, or a buf-or-n can be supplied. The channel
 *   will close after all the source channels have closed.
 */
cljs.core.async.merge = (function cljs$core$async$merge(var_args){
var G__17032 = arguments.length;
switch (G__17032) {
case 1:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1 = (function (chs){
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2(chs,null);
}));

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2 = (function (chs,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__15596__auto___17877 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15597__auto__ = (function (){var switch__15332__auto__ = (function (state_17064){
var state_val_17065 = (state_17064[(1)]);
if((state_val_17065 === (7))){
var inst_17043 = (state_17064[(7)]);
var inst_17044 = (state_17064[(8)]);
var inst_17043__$1 = (state_17064[(2)]);
var inst_17044__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_17043__$1,(0),null);
var inst_17045 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_17043__$1,(1),null);
var inst_17046 = (inst_17044__$1 == null);
var state_17064__$1 = (function (){var statearr_17066 = state_17064;
(statearr_17066[(9)] = inst_17045);

(statearr_17066[(7)] = inst_17043__$1);

(statearr_17066[(8)] = inst_17044__$1);

return statearr_17066;
})();
if(cljs.core.truth_(inst_17046)){
var statearr_17067_17878 = state_17064__$1;
(statearr_17067_17878[(1)] = (8));

} else {
var statearr_17068_17879 = state_17064__$1;
(statearr_17068_17879[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17065 === (1))){
var inst_17033 = cljs.core.vec(chs);
var inst_17034 = inst_17033;
var state_17064__$1 = (function (){var statearr_17069 = state_17064;
(statearr_17069[(10)] = inst_17034);

return statearr_17069;
})();
var statearr_17070_17880 = state_17064__$1;
(statearr_17070_17880[(2)] = null);

(statearr_17070_17880[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17065 === (4))){
var inst_17034 = (state_17064[(10)]);
var state_17064__$1 = state_17064;
return cljs.core.async.ioc_alts_BANG_(state_17064__$1,(7),inst_17034);
} else {
if((state_val_17065 === (6))){
var inst_17060 = (state_17064[(2)]);
var state_17064__$1 = state_17064;
var statearr_17071_17881 = state_17064__$1;
(statearr_17071_17881[(2)] = inst_17060);

(statearr_17071_17881[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17065 === (3))){
var inst_17062 = (state_17064[(2)]);
var state_17064__$1 = state_17064;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17064__$1,inst_17062);
} else {
if((state_val_17065 === (2))){
var inst_17034 = (state_17064[(10)]);
var inst_17036 = cljs.core.count(inst_17034);
var inst_17037 = (inst_17036 > (0));
var state_17064__$1 = state_17064;
if(cljs.core.truth_(inst_17037)){
var statearr_17073_17882 = state_17064__$1;
(statearr_17073_17882[(1)] = (4));

} else {
var statearr_17074_17883 = state_17064__$1;
(statearr_17074_17883[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17065 === (11))){
var inst_17034 = (state_17064[(10)]);
var inst_17053 = (state_17064[(2)]);
var tmp17072 = inst_17034;
var inst_17034__$1 = tmp17072;
var state_17064__$1 = (function (){var statearr_17075 = state_17064;
(statearr_17075[(11)] = inst_17053);

(statearr_17075[(10)] = inst_17034__$1);

return statearr_17075;
})();
var statearr_17076_17884 = state_17064__$1;
(statearr_17076_17884[(2)] = null);

(statearr_17076_17884[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17065 === (9))){
var inst_17044 = (state_17064[(8)]);
var state_17064__$1 = state_17064;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17064__$1,(11),out,inst_17044);
} else {
if((state_val_17065 === (5))){
var inst_17058 = cljs.core.async.close_BANG_(out);
var state_17064__$1 = state_17064;
var statearr_17077_17885 = state_17064__$1;
(statearr_17077_17885[(2)] = inst_17058);

(statearr_17077_17885[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17065 === (10))){
var inst_17056 = (state_17064[(2)]);
var state_17064__$1 = state_17064;
var statearr_17078_17886 = state_17064__$1;
(statearr_17078_17886[(2)] = inst_17056);

(statearr_17078_17886[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17065 === (8))){
var inst_17045 = (state_17064[(9)]);
var inst_17043 = (state_17064[(7)]);
var inst_17034 = (state_17064[(10)]);
var inst_17044 = (state_17064[(8)]);
var inst_17048 = (function (){var cs = inst_17034;
var vec__17039 = inst_17043;
var v = inst_17044;
var c = inst_17045;
return (function (p1__17030_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(c,p1__17030_SHARP_);
});
})();
var inst_17049 = cljs.core.filterv(inst_17048,inst_17034);
var inst_17034__$1 = inst_17049;
var state_17064__$1 = (function (){var statearr_17079 = state_17064;
(statearr_17079[(10)] = inst_17034__$1);

return statearr_17079;
})();
var statearr_17080_17887 = state_17064__$1;
(statearr_17080_17887[(2)] = null);

(statearr_17080_17887[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__15333__auto__ = null;
var cljs$core$async$state_machine__15333__auto____0 = (function (){
var statearr_17081 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_17081[(0)] = cljs$core$async$state_machine__15333__auto__);

(statearr_17081[(1)] = (1));

return statearr_17081;
});
var cljs$core$async$state_machine__15333__auto____1 = (function (state_17064){
while(true){
var ret_value__15334__auto__ = (function (){try{while(true){
var result__15335__auto__ = switch__15332__auto__(state_17064);
if(cljs.core.keyword_identical_QMARK_(result__15335__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__15335__auto__;
}
break;
}
}catch (e17082){var ex__15336__auto__ = e17082;
var statearr_17083_17888 = state_17064;
(statearr_17083_17888[(2)] = ex__15336__auto__);


if(cljs.core.seq((state_17064[(4)]))){
var statearr_17084_17889 = state_17064;
(statearr_17084_17889[(1)] = cljs.core.first((state_17064[(4)])));

} else {
throw ex__15336__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__15334__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17890 = state_17064;
state_17064 = G__17890;
continue;
} else {
return ret_value__15334__auto__;
}
break;
}
});
cljs$core$async$state_machine__15333__auto__ = function(state_17064){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__15333__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__15333__auto____1.call(this,state_17064);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__15333__auto____0;
cljs$core$async$state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__15333__auto____1;
return cljs$core$async$state_machine__15333__auto__;
})()
})();
var state__15598__auto__ = (function (){var statearr_17085 = f__15597__auto__();
(statearr_17085[(6)] = c__15596__auto___17877);

return statearr_17085;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15598__auto__);
}));


return out;
}));

(cljs.core.async.merge.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel containing the single (collection) result of the
 *   items taken from the channel conjoined to the supplied
 *   collection. ch must close before into produces a result.
 */
cljs.core.async.into = (function cljs$core$async$into(coll,ch){
return cljs.core.async.reduce(cljs.core.conj,coll,ch);
});
/**
 * Returns a channel that will return, at most, n items from ch. After n items
 * have been returned, or ch has been closed, the return chanel will close.
 * 
 *   The output channel is unbuffered by default, unless buf-or-n is given.
 */
cljs.core.async.take = (function cljs$core$async$take(var_args){
var G__17087 = arguments.length;
switch (G__17087) {
case 2:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__15596__auto___17892 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15597__auto__ = (function (){var switch__15332__auto__ = (function (state_17111){
var state_val_17112 = (state_17111[(1)]);
if((state_val_17112 === (7))){
var inst_17093 = (state_17111[(7)]);
var inst_17093__$1 = (state_17111[(2)]);
var inst_17094 = (inst_17093__$1 == null);
var inst_17095 = cljs.core.not(inst_17094);
var state_17111__$1 = (function (){var statearr_17113 = state_17111;
(statearr_17113[(7)] = inst_17093__$1);

return statearr_17113;
})();
if(inst_17095){
var statearr_17114_17893 = state_17111__$1;
(statearr_17114_17893[(1)] = (8));

} else {
var statearr_17115_17894 = state_17111__$1;
(statearr_17115_17894[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17112 === (1))){
var inst_17088 = (0);
var state_17111__$1 = (function (){var statearr_17116 = state_17111;
(statearr_17116[(8)] = inst_17088);

return statearr_17116;
})();
var statearr_17117_17895 = state_17111__$1;
(statearr_17117_17895[(2)] = null);

(statearr_17117_17895[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17112 === (4))){
var state_17111__$1 = state_17111;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17111__$1,(7),ch);
} else {
if((state_val_17112 === (6))){
var inst_17106 = (state_17111[(2)]);
var state_17111__$1 = state_17111;
var statearr_17118_17896 = state_17111__$1;
(statearr_17118_17896[(2)] = inst_17106);

(statearr_17118_17896[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17112 === (3))){
var inst_17108 = (state_17111[(2)]);
var inst_17109 = cljs.core.async.close_BANG_(out);
var state_17111__$1 = (function (){var statearr_17119 = state_17111;
(statearr_17119[(9)] = inst_17108);

return statearr_17119;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_17111__$1,inst_17109);
} else {
if((state_val_17112 === (2))){
var inst_17088 = (state_17111[(8)]);
var inst_17090 = (inst_17088 < n);
var state_17111__$1 = state_17111;
if(cljs.core.truth_(inst_17090)){
var statearr_17120_17897 = state_17111__$1;
(statearr_17120_17897[(1)] = (4));

} else {
var statearr_17121_17898 = state_17111__$1;
(statearr_17121_17898[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17112 === (11))){
var inst_17088 = (state_17111[(8)]);
var inst_17098 = (state_17111[(2)]);
var inst_17099 = (inst_17088 + (1));
var inst_17088__$1 = inst_17099;
var state_17111__$1 = (function (){var statearr_17122 = state_17111;
(statearr_17122[(10)] = inst_17098);

(statearr_17122[(8)] = inst_17088__$1);

return statearr_17122;
})();
var statearr_17123_17899 = state_17111__$1;
(statearr_17123_17899[(2)] = null);

(statearr_17123_17899[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17112 === (9))){
var state_17111__$1 = state_17111;
var statearr_17124_17900 = state_17111__$1;
(statearr_17124_17900[(2)] = null);

(statearr_17124_17900[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17112 === (5))){
var state_17111__$1 = state_17111;
var statearr_17125_17901 = state_17111__$1;
(statearr_17125_17901[(2)] = null);

(statearr_17125_17901[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17112 === (10))){
var inst_17103 = (state_17111[(2)]);
var state_17111__$1 = state_17111;
var statearr_17126_17902 = state_17111__$1;
(statearr_17126_17902[(2)] = inst_17103);

(statearr_17126_17902[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17112 === (8))){
var inst_17093 = (state_17111[(7)]);
var state_17111__$1 = state_17111;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17111__$1,(11),out,inst_17093);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__15333__auto__ = null;
var cljs$core$async$state_machine__15333__auto____0 = (function (){
var statearr_17127 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_17127[(0)] = cljs$core$async$state_machine__15333__auto__);

(statearr_17127[(1)] = (1));

return statearr_17127;
});
var cljs$core$async$state_machine__15333__auto____1 = (function (state_17111){
while(true){
var ret_value__15334__auto__ = (function (){try{while(true){
var result__15335__auto__ = switch__15332__auto__(state_17111);
if(cljs.core.keyword_identical_QMARK_(result__15335__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__15335__auto__;
}
break;
}
}catch (e17128){var ex__15336__auto__ = e17128;
var statearr_17129_17903 = state_17111;
(statearr_17129_17903[(2)] = ex__15336__auto__);


if(cljs.core.seq((state_17111[(4)]))){
var statearr_17130_17904 = state_17111;
(statearr_17130_17904[(1)] = cljs.core.first((state_17111[(4)])));

} else {
throw ex__15336__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__15334__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17905 = state_17111;
state_17111 = G__17905;
continue;
} else {
return ret_value__15334__auto__;
}
break;
}
});
cljs$core$async$state_machine__15333__auto__ = function(state_17111){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__15333__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__15333__auto____1.call(this,state_17111);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__15333__auto____0;
cljs$core$async$state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__15333__auto____1;
return cljs$core$async$state_machine__15333__auto__;
})()
})();
var state__15598__auto__ = (function (){var statearr_17131 = f__15597__auto__();
(statearr_17131[(6)] = c__15596__auto___17892);

return statearr_17131;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15598__auto__);
}));


return out;
}));

(cljs.core.async.take.cljs$lang$maxFixedArity = 3);


/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async17136 = (function (f,ch,meta17134,_,fn1,meta17137){
this.f = f;
this.ch = ch;
this.meta17134 = meta17134;
this._ = _;
this.fn1 = fn1;
this.meta17137 = meta17137;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async17136.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_17138,meta17137__$1){
var self__ = this;
var _17138__$1 = this;
return (new cljs.core.async.t_cljs$core$async17136(self__.f,self__.ch,self__.meta17134,self__._,self__.fn1,meta17137__$1));
}));

(cljs.core.async.t_cljs$core$async17136.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_17138){
var self__ = this;
var _17138__$1 = this;
return self__.meta17137;
}));

(cljs.core.async.t_cljs$core$async17136.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17136.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.fn1);
}));

(cljs.core.async.t_cljs$core$async17136.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async17136.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
var f1 = cljs.core.async.impl.protocols.commit(self__.fn1);
return (function (p1__17132_SHARP_){
var G__17139 = (((p1__17132_SHARP_ == null))?null:(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(p1__17132_SHARP_) : self__.f.call(null,p1__17132_SHARP_)));
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(G__17139) : f1.call(null,G__17139));
});
}));

(cljs.core.async.t_cljs$core$async17136.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta17134","meta17134",-1362814173,null),cljs.core.with_meta(new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol("cljs.core.async","t_cljs$core$async17133","cljs.core.async/t_cljs$core$async17133",1468073409,null)], null)),new cljs.core.Symbol(null,"fn1","fn1",895834444,null),new cljs.core.Symbol(null,"meta17137","meta17137",-568810848,null)], null);
}));

(cljs.core.async.t_cljs$core$async17136.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async17136.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async17136");

(cljs.core.async.t_cljs$core$async17136.cljs$lang$ctorPrWriter = (function (this__5330__auto__,writer__5331__auto__,opt__5332__auto__){
return cljs.core._write(writer__5331__auto__,"cljs.core.async/t_cljs$core$async17136");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async17136.
 */
cljs.core.async.__GT_t_cljs$core$async17136 = (function cljs$core$async$__GT_t_cljs$core$async17136(f,ch,meta17134,_,fn1,meta17137){
return (new cljs.core.async.t_cljs$core$async17136(f,ch,meta17134,_,fn1,meta17137));
});



/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async17133 = (function (f,ch,meta17134){
this.f = f;
this.ch = ch;
this.meta17134 = meta17134;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async17133.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_17135,meta17134__$1){
var self__ = this;
var _17135__$1 = this;
return (new cljs.core.async.t_cljs$core$async17133(self__.f,self__.ch,meta17134__$1));
}));

(cljs.core.async.t_cljs$core$async17133.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_17135){
var self__ = this;
var _17135__$1 = this;
return self__.meta17134;
}));

(cljs.core.async.t_cljs$core$async17133.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17133.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async17133.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async17133.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17133.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
var ret = cljs.core.async.impl.protocols.take_BANG_(self__.ch,(new cljs.core.async.t_cljs$core$async17136(self__.f,self__.ch,self__.meta17134,___$1,fn1,cljs.core.PersistentArrayMap.EMPTY)));
if(cljs.core.truth_((function (){var and__5043__auto__ = ret;
if(cljs.core.truth_(and__5043__auto__)){
return (!((cljs.core.deref(ret) == null)));
} else {
return and__5043__auto__;
}
})())){
return cljs.core.async.impl.channels.box((function (){var G__17140 = cljs.core.deref(ret);
return (self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(G__17140) : self__.f.call(null,G__17140));
})());
} else {
return ret;
}
}));

(cljs.core.async.t_cljs$core$async17133.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17133.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
}));

(cljs.core.async.t_cljs$core$async17133.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta17134","meta17134",-1362814173,null)], null);
}));

(cljs.core.async.t_cljs$core$async17133.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async17133.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async17133");

(cljs.core.async.t_cljs$core$async17133.cljs$lang$ctorPrWriter = (function (this__5330__auto__,writer__5331__auto__,opt__5332__auto__){
return cljs.core._write(writer__5331__auto__,"cljs.core.async/t_cljs$core$async17133");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async17133.
 */
cljs.core.async.__GT_t_cljs$core$async17133 = (function cljs$core$async$__GT_t_cljs$core$async17133(f,ch,meta17134){
return (new cljs.core.async.t_cljs$core$async17133(f,ch,meta17134));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_LT_ = (function cljs$core$async$map_LT_(f,ch){
return (new cljs.core.async.t_cljs$core$async17133(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async17141 = (function (f,ch,meta17142){
this.f = f;
this.ch = ch;
this.meta17142 = meta17142;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async17141.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_17143,meta17142__$1){
var self__ = this;
var _17143__$1 = this;
return (new cljs.core.async.t_cljs$core$async17141(self__.f,self__.ch,meta17142__$1));
}));

(cljs.core.async.t_cljs$core$async17141.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_17143){
var self__ = this;
var _17143__$1 = this;
return self__.meta17142;
}));

(cljs.core.async.t_cljs$core$async17141.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17141.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async17141.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17141.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async17141.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17141.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(val) : self__.f.call(null,val)),fn1);
}));

(cljs.core.async.t_cljs$core$async17141.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta17142","meta17142",1530329557,null)], null);
}));

(cljs.core.async.t_cljs$core$async17141.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async17141.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async17141");

(cljs.core.async.t_cljs$core$async17141.cljs$lang$ctorPrWriter = (function (this__5330__auto__,writer__5331__auto__,opt__5332__auto__){
return cljs.core._write(writer__5331__auto__,"cljs.core.async/t_cljs$core$async17141");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async17141.
 */
cljs.core.async.__GT_t_cljs$core$async17141 = (function cljs$core$async$__GT_t_cljs$core$async17141(f,ch,meta17142){
return (new cljs.core.async.t_cljs$core$async17141(f,ch,meta17142));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_GT_ = (function cljs$core$async$map_GT_(f,ch){
return (new cljs.core.async.t_cljs$core$async17141(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async17144 = (function (p,ch,meta17145){
this.p = p;
this.ch = ch;
this.meta17145 = meta17145;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async17144.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_17146,meta17145__$1){
var self__ = this;
var _17146__$1 = this;
return (new cljs.core.async.t_cljs$core$async17144(self__.p,self__.ch,meta17145__$1));
}));

(cljs.core.async.t_cljs$core$async17144.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_17146){
var self__ = this;
var _17146__$1 = this;
return self__.meta17145;
}));

(cljs.core.async.t_cljs$core$async17144.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17144.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async17144.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async17144.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17144.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async17144.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17144.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.p.cljs$core$IFn$_invoke$arity$1 ? self__.p.cljs$core$IFn$_invoke$arity$1(val) : self__.p.call(null,val)))){
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
} else {
return cljs.core.async.impl.channels.box(cljs.core.not(cljs.core.async.impl.protocols.closed_QMARK_(self__.ch)));
}
}));

(cljs.core.async.t_cljs$core$async17144.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p","p",1791580836,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta17145","meta17145",-874665406,null)], null);
}));

(cljs.core.async.t_cljs$core$async17144.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async17144.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async17144");

(cljs.core.async.t_cljs$core$async17144.cljs$lang$ctorPrWriter = (function (this__5330__auto__,writer__5331__auto__,opt__5332__auto__){
return cljs.core._write(writer__5331__auto__,"cljs.core.async/t_cljs$core$async17144");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async17144.
 */
cljs.core.async.__GT_t_cljs$core$async17144 = (function cljs$core$async$__GT_t_cljs$core$async17144(p,ch,meta17145){
return (new cljs.core.async.t_cljs$core$async17144(p,ch,meta17145));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_GT_ = (function cljs$core$async$filter_GT_(p,ch){
return (new cljs.core.async.t_cljs$core$async17144(p,ch,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_GT_ = (function cljs$core$async$remove_GT_(p,ch){
return cljs.core.async.filter_GT_(cljs.core.complement(p),ch);
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_LT_ = (function cljs$core$async$filter_LT_(var_args){
var G__17148 = arguments.length;
switch (G__17148) {
case 2:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__15596__auto___17907 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15597__auto__ = (function (){var switch__15332__auto__ = (function (state_17169){
var state_val_17170 = (state_17169[(1)]);
if((state_val_17170 === (7))){
var inst_17165 = (state_17169[(2)]);
var state_17169__$1 = state_17169;
var statearr_17171_17908 = state_17169__$1;
(statearr_17171_17908[(2)] = inst_17165);

(statearr_17171_17908[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17170 === (1))){
var state_17169__$1 = state_17169;
var statearr_17172_17909 = state_17169__$1;
(statearr_17172_17909[(2)] = null);

(statearr_17172_17909[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17170 === (4))){
var inst_17151 = (state_17169[(7)]);
var inst_17151__$1 = (state_17169[(2)]);
var inst_17152 = (inst_17151__$1 == null);
var state_17169__$1 = (function (){var statearr_17173 = state_17169;
(statearr_17173[(7)] = inst_17151__$1);

return statearr_17173;
})();
if(cljs.core.truth_(inst_17152)){
var statearr_17174_17910 = state_17169__$1;
(statearr_17174_17910[(1)] = (5));

} else {
var statearr_17175_17911 = state_17169__$1;
(statearr_17175_17911[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17170 === (6))){
var inst_17151 = (state_17169[(7)]);
var inst_17156 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_17151) : p.call(null,inst_17151));
var state_17169__$1 = state_17169;
if(cljs.core.truth_(inst_17156)){
var statearr_17176_17912 = state_17169__$1;
(statearr_17176_17912[(1)] = (8));

} else {
var statearr_17177_17913 = state_17169__$1;
(statearr_17177_17913[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17170 === (3))){
var inst_17167 = (state_17169[(2)]);
var state_17169__$1 = state_17169;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17169__$1,inst_17167);
} else {
if((state_val_17170 === (2))){
var state_17169__$1 = state_17169;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17169__$1,(4),ch);
} else {
if((state_val_17170 === (11))){
var inst_17159 = (state_17169[(2)]);
var state_17169__$1 = state_17169;
var statearr_17178_17914 = state_17169__$1;
(statearr_17178_17914[(2)] = inst_17159);

(statearr_17178_17914[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17170 === (9))){
var state_17169__$1 = state_17169;
var statearr_17179_17915 = state_17169__$1;
(statearr_17179_17915[(2)] = null);

(statearr_17179_17915[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17170 === (5))){
var inst_17154 = cljs.core.async.close_BANG_(out);
var state_17169__$1 = state_17169;
var statearr_17180_17916 = state_17169__$1;
(statearr_17180_17916[(2)] = inst_17154);

(statearr_17180_17916[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17170 === (10))){
var inst_17162 = (state_17169[(2)]);
var state_17169__$1 = (function (){var statearr_17181 = state_17169;
(statearr_17181[(8)] = inst_17162);

return statearr_17181;
})();
var statearr_17182_17917 = state_17169__$1;
(statearr_17182_17917[(2)] = null);

(statearr_17182_17917[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17170 === (8))){
var inst_17151 = (state_17169[(7)]);
var state_17169__$1 = state_17169;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17169__$1,(11),out,inst_17151);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__15333__auto__ = null;
var cljs$core$async$state_machine__15333__auto____0 = (function (){
var statearr_17183 = [null,null,null,null,null,null,null,null,null];
(statearr_17183[(0)] = cljs$core$async$state_machine__15333__auto__);

(statearr_17183[(1)] = (1));

return statearr_17183;
});
var cljs$core$async$state_machine__15333__auto____1 = (function (state_17169){
while(true){
var ret_value__15334__auto__ = (function (){try{while(true){
var result__15335__auto__ = switch__15332__auto__(state_17169);
if(cljs.core.keyword_identical_QMARK_(result__15335__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__15335__auto__;
}
break;
}
}catch (e17184){var ex__15336__auto__ = e17184;
var statearr_17185_17918 = state_17169;
(statearr_17185_17918[(2)] = ex__15336__auto__);


if(cljs.core.seq((state_17169[(4)]))){
var statearr_17186_17919 = state_17169;
(statearr_17186_17919[(1)] = cljs.core.first((state_17169[(4)])));

} else {
throw ex__15336__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__15334__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17920 = state_17169;
state_17169 = G__17920;
continue;
} else {
return ret_value__15334__auto__;
}
break;
}
});
cljs$core$async$state_machine__15333__auto__ = function(state_17169){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__15333__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__15333__auto____1.call(this,state_17169);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__15333__auto____0;
cljs$core$async$state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__15333__auto____1;
return cljs$core$async$state_machine__15333__auto__;
})()
})();
var state__15598__auto__ = (function (){var statearr_17187 = f__15597__auto__();
(statearr_17187[(6)] = c__15596__auto___17907);

return statearr_17187;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15598__auto__);
}));


return out;
}));

(cljs.core.async.filter_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_LT_ = (function cljs$core$async$remove_LT_(var_args){
var G__17189 = arguments.length;
switch (G__17189) {
case 2:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(cljs.core.complement(p),ch,buf_or_n);
}));

(cljs.core.async.remove_LT_.cljs$lang$maxFixedArity = 3);

cljs.core.async.mapcat_STAR_ = (function cljs$core$async$mapcat_STAR_(f,in$,out){
var c__15596__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15597__auto__ = (function (){var switch__15332__auto__ = (function (state_17251){
var state_val_17252 = (state_17251[(1)]);
if((state_val_17252 === (7))){
var inst_17247 = (state_17251[(2)]);
var state_17251__$1 = state_17251;
var statearr_17253_17922 = state_17251__$1;
(statearr_17253_17922[(2)] = inst_17247);

(statearr_17253_17922[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17252 === (20))){
var inst_17217 = (state_17251[(7)]);
var inst_17228 = (state_17251[(2)]);
var inst_17229 = cljs.core.next(inst_17217);
var inst_17203 = inst_17229;
var inst_17204 = null;
var inst_17205 = (0);
var inst_17206 = (0);
var state_17251__$1 = (function (){var statearr_17254 = state_17251;
(statearr_17254[(8)] = inst_17203);

(statearr_17254[(9)] = inst_17206);

(statearr_17254[(10)] = inst_17228);

(statearr_17254[(11)] = inst_17205);

(statearr_17254[(12)] = inst_17204);

return statearr_17254;
})();
var statearr_17255_17923 = state_17251__$1;
(statearr_17255_17923[(2)] = null);

(statearr_17255_17923[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17252 === (1))){
var state_17251__$1 = state_17251;
var statearr_17256_17924 = state_17251__$1;
(statearr_17256_17924[(2)] = null);

(statearr_17256_17924[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17252 === (4))){
var inst_17192 = (state_17251[(13)]);
var inst_17192__$1 = (state_17251[(2)]);
var inst_17193 = (inst_17192__$1 == null);
var state_17251__$1 = (function (){var statearr_17257 = state_17251;
(statearr_17257[(13)] = inst_17192__$1);

return statearr_17257;
})();
if(cljs.core.truth_(inst_17193)){
var statearr_17258_17925 = state_17251__$1;
(statearr_17258_17925[(1)] = (5));

} else {
var statearr_17259_17926 = state_17251__$1;
(statearr_17259_17926[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17252 === (15))){
var state_17251__$1 = state_17251;
var statearr_17263_17927 = state_17251__$1;
(statearr_17263_17927[(2)] = null);

(statearr_17263_17927[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17252 === (21))){
var state_17251__$1 = state_17251;
var statearr_17264_17928 = state_17251__$1;
(statearr_17264_17928[(2)] = null);

(statearr_17264_17928[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17252 === (13))){
var inst_17203 = (state_17251[(8)]);
var inst_17206 = (state_17251[(9)]);
var inst_17205 = (state_17251[(11)]);
var inst_17204 = (state_17251[(12)]);
var inst_17213 = (state_17251[(2)]);
var inst_17214 = (inst_17206 + (1));
var tmp17260 = inst_17203;
var tmp17261 = inst_17205;
var tmp17262 = inst_17204;
var inst_17203__$1 = tmp17260;
var inst_17204__$1 = tmp17262;
var inst_17205__$1 = tmp17261;
var inst_17206__$1 = inst_17214;
var state_17251__$1 = (function (){var statearr_17265 = state_17251;
(statearr_17265[(8)] = inst_17203__$1);

(statearr_17265[(9)] = inst_17206__$1);

(statearr_17265[(14)] = inst_17213);

(statearr_17265[(11)] = inst_17205__$1);

(statearr_17265[(12)] = inst_17204__$1);

return statearr_17265;
})();
var statearr_17266_17929 = state_17251__$1;
(statearr_17266_17929[(2)] = null);

(statearr_17266_17929[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17252 === (22))){
var state_17251__$1 = state_17251;
var statearr_17267_17930 = state_17251__$1;
(statearr_17267_17930[(2)] = null);

(statearr_17267_17930[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17252 === (6))){
var inst_17192 = (state_17251[(13)]);
var inst_17201 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_17192) : f.call(null,inst_17192));
var inst_17202 = cljs.core.seq(inst_17201);
var inst_17203 = inst_17202;
var inst_17204 = null;
var inst_17205 = (0);
var inst_17206 = (0);
var state_17251__$1 = (function (){var statearr_17268 = state_17251;
(statearr_17268[(8)] = inst_17203);

(statearr_17268[(9)] = inst_17206);

(statearr_17268[(11)] = inst_17205);

(statearr_17268[(12)] = inst_17204);

return statearr_17268;
})();
var statearr_17269_17931 = state_17251__$1;
(statearr_17269_17931[(2)] = null);

(statearr_17269_17931[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17252 === (17))){
var inst_17217 = (state_17251[(7)]);
var inst_17221 = cljs.core.chunk_first(inst_17217);
var inst_17222 = cljs.core.chunk_rest(inst_17217);
var inst_17223 = cljs.core.count(inst_17221);
var inst_17203 = inst_17222;
var inst_17204 = inst_17221;
var inst_17205 = inst_17223;
var inst_17206 = (0);
var state_17251__$1 = (function (){var statearr_17270 = state_17251;
(statearr_17270[(8)] = inst_17203);

(statearr_17270[(9)] = inst_17206);

(statearr_17270[(11)] = inst_17205);

(statearr_17270[(12)] = inst_17204);

return statearr_17270;
})();
var statearr_17271_17932 = state_17251__$1;
(statearr_17271_17932[(2)] = null);

(statearr_17271_17932[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17252 === (3))){
var inst_17249 = (state_17251[(2)]);
var state_17251__$1 = state_17251;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17251__$1,inst_17249);
} else {
if((state_val_17252 === (12))){
var inst_17237 = (state_17251[(2)]);
var state_17251__$1 = state_17251;
var statearr_17272_17933 = state_17251__$1;
(statearr_17272_17933[(2)] = inst_17237);

(statearr_17272_17933[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17252 === (2))){
var state_17251__$1 = state_17251;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17251__$1,(4),in$);
} else {
if((state_val_17252 === (23))){
var inst_17245 = (state_17251[(2)]);
var state_17251__$1 = state_17251;
var statearr_17273_17934 = state_17251__$1;
(statearr_17273_17934[(2)] = inst_17245);

(statearr_17273_17934[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17252 === (19))){
var inst_17232 = (state_17251[(2)]);
var state_17251__$1 = state_17251;
var statearr_17274_17935 = state_17251__$1;
(statearr_17274_17935[(2)] = inst_17232);

(statearr_17274_17935[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17252 === (11))){
var inst_17203 = (state_17251[(8)]);
var inst_17217 = (state_17251[(7)]);
var inst_17217__$1 = cljs.core.seq(inst_17203);
var state_17251__$1 = (function (){var statearr_17275 = state_17251;
(statearr_17275[(7)] = inst_17217__$1);

return statearr_17275;
})();
if(inst_17217__$1){
var statearr_17276_17936 = state_17251__$1;
(statearr_17276_17936[(1)] = (14));

} else {
var statearr_17277_17937 = state_17251__$1;
(statearr_17277_17937[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17252 === (9))){
var inst_17239 = (state_17251[(2)]);
var inst_17240 = cljs.core.async.impl.protocols.closed_QMARK_(out);
var state_17251__$1 = (function (){var statearr_17278 = state_17251;
(statearr_17278[(15)] = inst_17239);

return statearr_17278;
})();
if(cljs.core.truth_(inst_17240)){
var statearr_17279_17938 = state_17251__$1;
(statearr_17279_17938[(1)] = (21));

} else {
var statearr_17280_17939 = state_17251__$1;
(statearr_17280_17939[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17252 === (5))){
var inst_17195 = cljs.core.async.close_BANG_(out);
var state_17251__$1 = state_17251;
var statearr_17281_17940 = state_17251__$1;
(statearr_17281_17940[(2)] = inst_17195);

(statearr_17281_17940[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17252 === (14))){
var inst_17217 = (state_17251[(7)]);
var inst_17219 = cljs.core.chunked_seq_QMARK_(inst_17217);
var state_17251__$1 = state_17251;
if(inst_17219){
var statearr_17282_17941 = state_17251__$1;
(statearr_17282_17941[(1)] = (17));

} else {
var statearr_17283_17942 = state_17251__$1;
(statearr_17283_17942[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17252 === (16))){
var inst_17235 = (state_17251[(2)]);
var state_17251__$1 = state_17251;
var statearr_17284_17943 = state_17251__$1;
(statearr_17284_17943[(2)] = inst_17235);

(statearr_17284_17943[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17252 === (10))){
var inst_17206 = (state_17251[(9)]);
var inst_17204 = (state_17251[(12)]);
var inst_17211 = cljs.core._nth(inst_17204,inst_17206);
var state_17251__$1 = state_17251;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17251__$1,(13),out,inst_17211);
} else {
if((state_val_17252 === (18))){
var inst_17217 = (state_17251[(7)]);
var inst_17226 = cljs.core.first(inst_17217);
var state_17251__$1 = state_17251;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17251__$1,(20),out,inst_17226);
} else {
if((state_val_17252 === (8))){
var inst_17206 = (state_17251[(9)]);
var inst_17205 = (state_17251[(11)]);
var inst_17208 = (inst_17206 < inst_17205);
var inst_17209 = inst_17208;
var state_17251__$1 = state_17251;
if(cljs.core.truth_(inst_17209)){
var statearr_17285_17944 = state_17251__$1;
(statearr_17285_17944[(1)] = (10));

} else {
var statearr_17286_17945 = state_17251__$1;
(statearr_17286_17945[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mapcat_STAR__$_state_machine__15333__auto__ = null;
var cljs$core$async$mapcat_STAR__$_state_machine__15333__auto____0 = (function (){
var statearr_17287 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_17287[(0)] = cljs$core$async$mapcat_STAR__$_state_machine__15333__auto__);

(statearr_17287[(1)] = (1));

return statearr_17287;
});
var cljs$core$async$mapcat_STAR__$_state_machine__15333__auto____1 = (function (state_17251){
while(true){
var ret_value__15334__auto__ = (function (){try{while(true){
var result__15335__auto__ = switch__15332__auto__(state_17251);
if(cljs.core.keyword_identical_QMARK_(result__15335__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__15335__auto__;
}
break;
}
}catch (e17288){var ex__15336__auto__ = e17288;
var statearr_17289_17946 = state_17251;
(statearr_17289_17946[(2)] = ex__15336__auto__);


if(cljs.core.seq((state_17251[(4)]))){
var statearr_17290_17947 = state_17251;
(statearr_17290_17947[(1)] = cljs.core.first((state_17251[(4)])));

} else {
throw ex__15336__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__15334__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17948 = state_17251;
state_17251 = G__17948;
continue;
} else {
return ret_value__15334__auto__;
}
break;
}
});
cljs$core$async$mapcat_STAR__$_state_machine__15333__auto__ = function(state_17251){
switch(arguments.length){
case 0:
return cljs$core$async$mapcat_STAR__$_state_machine__15333__auto____0.call(this);
case 1:
return cljs$core$async$mapcat_STAR__$_state_machine__15333__auto____1.call(this,state_17251);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mapcat_STAR__$_state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mapcat_STAR__$_state_machine__15333__auto____0;
cljs$core$async$mapcat_STAR__$_state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mapcat_STAR__$_state_machine__15333__auto____1;
return cljs$core$async$mapcat_STAR__$_state_machine__15333__auto__;
})()
})();
var state__15598__auto__ = (function (){var statearr_17291 = f__15597__auto__();
(statearr_17291[(6)] = c__15596__auto__);

return statearr_17291;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15598__auto__);
}));

return c__15596__auto__;
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_LT_ = (function cljs$core$async$mapcat_LT_(var_args){
var G__17293 = arguments.length;
switch (G__17293) {
case 2:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2 = (function (f,in$){
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3(f,in$,null);
}));

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3 = (function (f,in$,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return out;
}));

(cljs.core.async.mapcat_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_GT_ = (function cljs$core$async$mapcat_GT_(var_args){
var G__17295 = arguments.length;
switch (G__17295) {
case 2:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2 = (function (f,out){
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3(f,out,null);
}));

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3 = (function (f,out,buf_or_n){
var in$ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return in$;
}));

(cljs.core.async.mapcat_GT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.unique = (function cljs$core$async$unique(var_args){
var G__17297 = arguments.length;
switch (G__17297) {
case 1:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1 = (function (ch){
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2(ch,null);
}));

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2 = (function (ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__15596__auto___17952 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15597__auto__ = (function (){var switch__15332__auto__ = (function (state_17321){
var state_val_17322 = (state_17321[(1)]);
if((state_val_17322 === (7))){
var inst_17316 = (state_17321[(2)]);
var state_17321__$1 = state_17321;
var statearr_17323_17953 = state_17321__$1;
(statearr_17323_17953[(2)] = inst_17316);

(statearr_17323_17953[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17322 === (1))){
var inst_17298 = null;
var state_17321__$1 = (function (){var statearr_17324 = state_17321;
(statearr_17324[(7)] = inst_17298);

return statearr_17324;
})();
var statearr_17325_17954 = state_17321__$1;
(statearr_17325_17954[(2)] = null);

(statearr_17325_17954[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17322 === (4))){
var inst_17301 = (state_17321[(8)]);
var inst_17301__$1 = (state_17321[(2)]);
var inst_17302 = (inst_17301__$1 == null);
var inst_17303 = cljs.core.not(inst_17302);
var state_17321__$1 = (function (){var statearr_17326 = state_17321;
(statearr_17326[(8)] = inst_17301__$1);

return statearr_17326;
})();
if(inst_17303){
var statearr_17327_17955 = state_17321__$1;
(statearr_17327_17955[(1)] = (5));

} else {
var statearr_17328_17956 = state_17321__$1;
(statearr_17328_17956[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17322 === (6))){
var state_17321__$1 = state_17321;
var statearr_17329_17957 = state_17321__$1;
(statearr_17329_17957[(2)] = null);

(statearr_17329_17957[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17322 === (3))){
var inst_17318 = (state_17321[(2)]);
var inst_17319 = cljs.core.async.close_BANG_(out);
var state_17321__$1 = (function (){var statearr_17330 = state_17321;
(statearr_17330[(9)] = inst_17318);

return statearr_17330;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_17321__$1,inst_17319);
} else {
if((state_val_17322 === (2))){
var state_17321__$1 = state_17321;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17321__$1,(4),ch);
} else {
if((state_val_17322 === (11))){
var inst_17301 = (state_17321[(8)]);
var inst_17310 = (state_17321[(2)]);
var inst_17298 = inst_17301;
var state_17321__$1 = (function (){var statearr_17331 = state_17321;
(statearr_17331[(7)] = inst_17298);

(statearr_17331[(10)] = inst_17310);

return statearr_17331;
})();
var statearr_17332_17958 = state_17321__$1;
(statearr_17332_17958[(2)] = null);

(statearr_17332_17958[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17322 === (9))){
var inst_17301 = (state_17321[(8)]);
var state_17321__$1 = state_17321;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17321__$1,(11),out,inst_17301);
} else {
if((state_val_17322 === (5))){
var inst_17298 = (state_17321[(7)]);
var inst_17301 = (state_17321[(8)]);
var inst_17305 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_17301,inst_17298);
var state_17321__$1 = state_17321;
if(inst_17305){
var statearr_17334_17959 = state_17321__$1;
(statearr_17334_17959[(1)] = (8));

} else {
var statearr_17335_17960 = state_17321__$1;
(statearr_17335_17960[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17322 === (10))){
var inst_17313 = (state_17321[(2)]);
var state_17321__$1 = state_17321;
var statearr_17336_17961 = state_17321__$1;
(statearr_17336_17961[(2)] = inst_17313);

(statearr_17336_17961[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17322 === (8))){
var inst_17298 = (state_17321[(7)]);
var tmp17333 = inst_17298;
var inst_17298__$1 = tmp17333;
var state_17321__$1 = (function (){var statearr_17337 = state_17321;
(statearr_17337[(7)] = inst_17298__$1);

return statearr_17337;
})();
var statearr_17338_17962 = state_17321__$1;
(statearr_17338_17962[(2)] = null);

(statearr_17338_17962[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__15333__auto__ = null;
var cljs$core$async$state_machine__15333__auto____0 = (function (){
var statearr_17339 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_17339[(0)] = cljs$core$async$state_machine__15333__auto__);

(statearr_17339[(1)] = (1));

return statearr_17339;
});
var cljs$core$async$state_machine__15333__auto____1 = (function (state_17321){
while(true){
var ret_value__15334__auto__ = (function (){try{while(true){
var result__15335__auto__ = switch__15332__auto__(state_17321);
if(cljs.core.keyword_identical_QMARK_(result__15335__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__15335__auto__;
}
break;
}
}catch (e17340){var ex__15336__auto__ = e17340;
var statearr_17341_17963 = state_17321;
(statearr_17341_17963[(2)] = ex__15336__auto__);


if(cljs.core.seq((state_17321[(4)]))){
var statearr_17342_17964 = state_17321;
(statearr_17342_17964[(1)] = cljs.core.first((state_17321[(4)])));

} else {
throw ex__15336__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__15334__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17965 = state_17321;
state_17321 = G__17965;
continue;
} else {
return ret_value__15334__auto__;
}
break;
}
});
cljs$core$async$state_machine__15333__auto__ = function(state_17321){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__15333__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__15333__auto____1.call(this,state_17321);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__15333__auto____0;
cljs$core$async$state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__15333__auto____1;
return cljs$core$async$state_machine__15333__auto__;
})()
})();
var state__15598__auto__ = (function (){var statearr_17343 = f__15597__auto__();
(statearr_17343[(6)] = c__15596__auto___17952);

return statearr_17343;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15598__auto__);
}));


return out;
}));

(cljs.core.async.unique.cljs$lang$maxFixedArity = 2);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition = (function cljs$core$async$partition(var_args){
var G__17345 = arguments.length;
switch (G__17345) {
case 2:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__15596__auto___17967 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15597__auto__ = (function (){var switch__15332__auto__ = (function (state_17383){
var state_val_17384 = (state_17383[(1)]);
if((state_val_17384 === (7))){
var inst_17379 = (state_17383[(2)]);
var state_17383__$1 = state_17383;
var statearr_17385_17968 = state_17383__$1;
(statearr_17385_17968[(2)] = inst_17379);

(statearr_17385_17968[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17384 === (1))){
var inst_17346 = (new Array(n));
var inst_17347 = inst_17346;
var inst_17348 = (0);
var state_17383__$1 = (function (){var statearr_17386 = state_17383;
(statearr_17386[(7)] = inst_17348);

(statearr_17386[(8)] = inst_17347);

return statearr_17386;
})();
var statearr_17387_17969 = state_17383__$1;
(statearr_17387_17969[(2)] = null);

(statearr_17387_17969[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17384 === (4))){
var inst_17351 = (state_17383[(9)]);
var inst_17351__$1 = (state_17383[(2)]);
var inst_17352 = (inst_17351__$1 == null);
var inst_17353 = cljs.core.not(inst_17352);
var state_17383__$1 = (function (){var statearr_17388 = state_17383;
(statearr_17388[(9)] = inst_17351__$1);

return statearr_17388;
})();
if(inst_17353){
var statearr_17389_17970 = state_17383__$1;
(statearr_17389_17970[(1)] = (5));

} else {
var statearr_17390_17971 = state_17383__$1;
(statearr_17390_17971[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17384 === (15))){
var inst_17373 = (state_17383[(2)]);
var state_17383__$1 = state_17383;
var statearr_17391_17972 = state_17383__$1;
(statearr_17391_17972[(2)] = inst_17373);

(statearr_17391_17972[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17384 === (13))){
var state_17383__$1 = state_17383;
var statearr_17392_17973 = state_17383__$1;
(statearr_17392_17973[(2)] = null);

(statearr_17392_17973[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17384 === (6))){
var inst_17348 = (state_17383[(7)]);
var inst_17369 = (inst_17348 > (0));
var state_17383__$1 = state_17383;
if(cljs.core.truth_(inst_17369)){
var statearr_17393_17974 = state_17383__$1;
(statearr_17393_17974[(1)] = (12));

} else {
var statearr_17394_17975 = state_17383__$1;
(statearr_17394_17975[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17384 === (3))){
var inst_17381 = (state_17383[(2)]);
var state_17383__$1 = state_17383;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17383__$1,inst_17381);
} else {
if((state_val_17384 === (12))){
var inst_17347 = (state_17383[(8)]);
var inst_17371 = cljs.core.vec(inst_17347);
var state_17383__$1 = state_17383;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17383__$1,(15),out,inst_17371);
} else {
if((state_val_17384 === (2))){
var state_17383__$1 = state_17383;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17383__$1,(4),ch);
} else {
if((state_val_17384 === (11))){
var inst_17363 = (state_17383[(2)]);
var inst_17364 = (new Array(n));
var inst_17347 = inst_17364;
var inst_17348 = (0);
var state_17383__$1 = (function (){var statearr_17395 = state_17383;
(statearr_17395[(7)] = inst_17348);

(statearr_17395[(10)] = inst_17363);

(statearr_17395[(8)] = inst_17347);

return statearr_17395;
})();
var statearr_17396_17976 = state_17383__$1;
(statearr_17396_17976[(2)] = null);

(statearr_17396_17976[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17384 === (9))){
var inst_17347 = (state_17383[(8)]);
var inst_17361 = cljs.core.vec(inst_17347);
var state_17383__$1 = state_17383;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17383__$1,(11),out,inst_17361);
} else {
if((state_val_17384 === (5))){
var inst_17348 = (state_17383[(7)]);
var inst_17347 = (state_17383[(8)]);
var inst_17356 = (state_17383[(11)]);
var inst_17351 = (state_17383[(9)]);
var inst_17355 = (inst_17347[inst_17348] = inst_17351);
var inst_17356__$1 = (inst_17348 + (1));
var inst_17357 = (inst_17356__$1 < n);
var state_17383__$1 = (function (){var statearr_17397 = state_17383;
(statearr_17397[(12)] = inst_17355);

(statearr_17397[(11)] = inst_17356__$1);

return statearr_17397;
})();
if(cljs.core.truth_(inst_17357)){
var statearr_17398_17977 = state_17383__$1;
(statearr_17398_17977[(1)] = (8));

} else {
var statearr_17399_17978 = state_17383__$1;
(statearr_17399_17978[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17384 === (14))){
var inst_17376 = (state_17383[(2)]);
var inst_17377 = cljs.core.async.close_BANG_(out);
var state_17383__$1 = (function (){var statearr_17401 = state_17383;
(statearr_17401[(13)] = inst_17376);

return statearr_17401;
})();
var statearr_17402_17979 = state_17383__$1;
(statearr_17402_17979[(2)] = inst_17377);

(statearr_17402_17979[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17384 === (10))){
var inst_17367 = (state_17383[(2)]);
var state_17383__$1 = state_17383;
var statearr_17403_17980 = state_17383__$1;
(statearr_17403_17980[(2)] = inst_17367);

(statearr_17403_17980[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17384 === (8))){
var inst_17347 = (state_17383[(8)]);
var inst_17356 = (state_17383[(11)]);
var tmp17400 = inst_17347;
var inst_17347__$1 = tmp17400;
var inst_17348 = inst_17356;
var state_17383__$1 = (function (){var statearr_17404 = state_17383;
(statearr_17404[(7)] = inst_17348);

(statearr_17404[(8)] = inst_17347__$1);

return statearr_17404;
})();
var statearr_17405_17981 = state_17383__$1;
(statearr_17405_17981[(2)] = null);

(statearr_17405_17981[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__15333__auto__ = null;
var cljs$core$async$state_machine__15333__auto____0 = (function (){
var statearr_17406 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_17406[(0)] = cljs$core$async$state_machine__15333__auto__);

(statearr_17406[(1)] = (1));

return statearr_17406;
});
var cljs$core$async$state_machine__15333__auto____1 = (function (state_17383){
while(true){
var ret_value__15334__auto__ = (function (){try{while(true){
var result__15335__auto__ = switch__15332__auto__(state_17383);
if(cljs.core.keyword_identical_QMARK_(result__15335__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__15335__auto__;
}
break;
}
}catch (e17407){var ex__15336__auto__ = e17407;
var statearr_17408_17982 = state_17383;
(statearr_17408_17982[(2)] = ex__15336__auto__);


if(cljs.core.seq((state_17383[(4)]))){
var statearr_17409_17983 = state_17383;
(statearr_17409_17983[(1)] = cljs.core.first((state_17383[(4)])));

} else {
throw ex__15336__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__15334__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17984 = state_17383;
state_17383 = G__17984;
continue;
} else {
return ret_value__15334__auto__;
}
break;
}
});
cljs$core$async$state_machine__15333__auto__ = function(state_17383){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__15333__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__15333__auto____1.call(this,state_17383);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__15333__auto____0;
cljs$core$async$state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__15333__auto____1;
return cljs$core$async$state_machine__15333__auto__;
})()
})();
var state__15598__auto__ = (function (){var statearr_17410 = f__15597__auto__();
(statearr_17410[(6)] = c__15596__auto___17967);

return statearr_17410;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15598__auto__);
}));


return out;
}));

(cljs.core.async.partition.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition_by = (function cljs$core$async$partition_by(var_args){
var G__17412 = arguments.length;
switch (G__17412) {
case 2:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2 = (function (f,ch){
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3(f,ch,null);
}));

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3 = (function (f,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__15596__auto___17986 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15597__auto__ = (function (){var switch__15332__auto__ = (function (state_17457){
var state_val_17458 = (state_17457[(1)]);
if((state_val_17458 === (7))){
var inst_17453 = (state_17457[(2)]);
var state_17457__$1 = state_17457;
var statearr_17459_17987 = state_17457__$1;
(statearr_17459_17987[(2)] = inst_17453);

(statearr_17459_17987[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17458 === (1))){
var inst_17413 = [];
var inst_17414 = inst_17413;
var inst_17415 = new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123);
var state_17457__$1 = (function (){var statearr_17460 = state_17457;
(statearr_17460[(7)] = inst_17415);

(statearr_17460[(8)] = inst_17414);

return statearr_17460;
})();
var statearr_17461_17988 = state_17457__$1;
(statearr_17461_17988[(2)] = null);

(statearr_17461_17988[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17458 === (4))){
var inst_17418 = (state_17457[(9)]);
var inst_17418__$1 = (state_17457[(2)]);
var inst_17419 = (inst_17418__$1 == null);
var inst_17420 = cljs.core.not(inst_17419);
var state_17457__$1 = (function (){var statearr_17462 = state_17457;
(statearr_17462[(9)] = inst_17418__$1);

return statearr_17462;
})();
if(inst_17420){
var statearr_17463_17989 = state_17457__$1;
(statearr_17463_17989[(1)] = (5));

} else {
var statearr_17464_17990 = state_17457__$1;
(statearr_17464_17990[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17458 === (15))){
var inst_17414 = (state_17457[(8)]);
var inst_17445 = cljs.core.vec(inst_17414);
var state_17457__$1 = state_17457;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17457__$1,(18),out,inst_17445);
} else {
if((state_val_17458 === (13))){
var inst_17440 = (state_17457[(2)]);
var state_17457__$1 = state_17457;
var statearr_17465_17991 = state_17457__$1;
(statearr_17465_17991[(2)] = inst_17440);

(statearr_17465_17991[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17458 === (6))){
var inst_17414 = (state_17457[(8)]);
var inst_17442 = inst_17414.length;
var inst_17443 = (inst_17442 > (0));
var state_17457__$1 = state_17457;
if(cljs.core.truth_(inst_17443)){
var statearr_17466_17992 = state_17457__$1;
(statearr_17466_17992[(1)] = (15));

} else {
var statearr_17467_17993 = state_17457__$1;
(statearr_17467_17993[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17458 === (17))){
var inst_17450 = (state_17457[(2)]);
var inst_17451 = cljs.core.async.close_BANG_(out);
var state_17457__$1 = (function (){var statearr_17468 = state_17457;
(statearr_17468[(10)] = inst_17450);

return statearr_17468;
})();
var statearr_17469_17994 = state_17457__$1;
(statearr_17469_17994[(2)] = inst_17451);

(statearr_17469_17994[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17458 === (3))){
var inst_17455 = (state_17457[(2)]);
var state_17457__$1 = state_17457;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17457__$1,inst_17455);
} else {
if((state_val_17458 === (12))){
var inst_17414 = (state_17457[(8)]);
var inst_17433 = cljs.core.vec(inst_17414);
var state_17457__$1 = state_17457;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17457__$1,(14),out,inst_17433);
} else {
if((state_val_17458 === (2))){
var state_17457__$1 = state_17457;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17457__$1,(4),ch);
} else {
if((state_val_17458 === (11))){
var inst_17418 = (state_17457[(9)]);
var inst_17414 = (state_17457[(8)]);
var inst_17422 = (state_17457[(11)]);
var inst_17430 = inst_17414.push(inst_17418);
var tmp17470 = inst_17414;
var inst_17414__$1 = tmp17470;
var inst_17415 = inst_17422;
var state_17457__$1 = (function (){var statearr_17471 = state_17457;
(statearr_17471[(7)] = inst_17415);

(statearr_17471[(8)] = inst_17414__$1);

(statearr_17471[(12)] = inst_17430);

return statearr_17471;
})();
var statearr_17472_17995 = state_17457__$1;
(statearr_17472_17995[(2)] = null);

(statearr_17472_17995[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17458 === (9))){
var inst_17415 = (state_17457[(7)]);
var inst_17426 = cljs.core.keyword_identical_QMARK_(inst_17415,new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123));
var state_17457__$1 = state_17457;
var statearr_17473_17996 = state_17457__$1;
(statearr_17473_17996[(2)] = inst_17426);

(statearr_17473_17996[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17458 === (5))){
var inst_17418 = (state_17457[(9)]);
var inst_17423 = (state_17457[(13)]);
var inst_17415 = (state_17457[(7)]);
var inst_17422 = (state_17457[(11)]);
var inst_17422__$1 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_17418) : f.call(null,inst_17418));
var inst_17423__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_17422__$1,inst_17415);
var state_17457__$1 = (function (){var statearr_17474 = state_17457;
(statearr_17474[(13)] = inst_17423__$1);

(statearr_17474[(11)] = inst_17422__$1);

return statearr_17474;
})();
if(inst_17423__$1){
var statearr_17475_17997 = state_17457__$1;
(statearr_17475_17997[(1)] = (8));

} else {
var statearr_17476_17998 = state_17457__$1;
(statearr_17476_17998[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17458 === (14))){
var inst_17418 = (state_17457[(9)]);
var inst_17422 = (state_17457[(11)]);
var inst_17435 = (state_17457[(2)]);
var inst_17436 = [];
var inst_17437 = inst_17436.push(inst_17418);
var inst_17414 = inst_17436;
var inst_17415 = inst_17422;
var state_17457__$1 = (function (){var statearr_17477 = state_17457;
(statearr_17477[(14)] = inst_17435);

(statearr_17477[(7)] = inst_17415);

(statearr_17477[(8)] = inst_17414);

(statearr_17477[(15)] = inst_17437);

return statearr_17477;
})();
var statearr_17478_17999 = state_17457__$1;
(statearr_17478_17999[(2)] = null);

(statearr_17478_17999[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17458 === (16))){
var state_17457__$1 = state_17457;
var statearr_17479_18000 = state_17457__$1;
(statearr_17479_18000[(2)] = null);

(statearr_17479_18000[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17458 === (10))){
var inst_17428 = (state_17457[(2)]);
var state_17457__$1 = state_17457;
if(cljs.core.truth_(inst_17428)){
var statearr_17480_18001 = state_17457__$1;
(statearr_17480_18001[(1)] = (11));

} else {
var statearr_17481_18002 = state_17457__$1;
(statearr_17481_18002[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17458 === (18))){
var inst_17447 = (state_17457[(2)]);
var state_17457__$1 = state_17457;
var statearr_17482_18003 = state_17457__$1;
(statearr_17482_18003[(2)] = inst_17447);

(statearr_17482_18003[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17458 === (8))){
var inst_17423 = (state_17457[(13)]);
var state_17457__$1 = state_17457;
var statearr_17483_18004 = state_17457__$1;
(statearr_17483_18004[(2)] = inst_17423);

(statearr_17483_18004[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__15333__auto__ = null;
var cljs$core$async$state_machine__15333__auto____0 = (function (){
var statearr_17484 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_17484[(0)] = cljs$core$async$state_machine__15333__auto__);

(statearr_17484[(1)] = (1));

return statearr_17484;
});
var cljs$core$async$state_machine__15333__auto____1 = (function (state_17457){
while(true){
var ret_value__15334__auto__ = (function (){try{while(true){
var result__15335__auto__ = switch__15332__auto__(state_17457);
if(cljs.core.keyword_identical_QMARK_(result__15335__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__15335__auto__;
}
break;
}
}catch (e17485){var ex__15336__auto__ = e17485;
var statearr_17486_18005 = state_17457;
(statearr_17486_18005[(2)] = ex__15336__auto__);


if(cljs.core.seq((state_17457[(4)]))){
var statearr_17487_18006 = state_17457;
(statearr_17487_18006[(1)] = cljs.core.first((state_17457[(4)])));

} else {
throw ex__15336__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__15334__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__18007 = state_17457;
state_17457 = G__18007;
continue;
} else {
return ret_value__15334__auto__;
}
break;
}
});
cljs$core$async$state_machine__15333__auto__ = function(state_17457){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__15333__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__15333__auto____1.call(this,state_17457);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__15333__auto____0;
cljs$core$async$state_machine__15333__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__15333__auto____1;
return cljs$core$async$state_machine__15333__auto__;
})()
})();
var state__15598__auto__ = (function (){var statearr_17488 = f__15597__auto__();
(statearr_17488[(6)] = c__15596__auto___17986);

return statearr_17488;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15598__auto__);
}));


return out;
}));

(cljs.core.async.partition_by.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=cljs.core.async.js.map
