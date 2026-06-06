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
cljs.core.async.t_cljs$core$async17581 = (function (f,blockable,meta17582){
this.f = f;
this.blockable = blockable;
this.meta17582 = meta17582;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async17581.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_17583,meta17582__$1){
var self__ = this;
var _17583__$1 = this;
return (new cljs.core.async.t_cljs$core$async17581(self__.f,self__.blockable,meta17582__$1));
}));

(cljs.core.async.t_cljs$core$async17581.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_17583){
var self__ = this;
var _17583__$1 = this;
return self__.meta17582;
}));

(cljs.core.async.t_cljs$core$async17581.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17581.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async17581.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.blockable;
}));

(cljs.core.async.t_cljs$core$async17581.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.f;
}));

(cljs.core.async.t_cljs$core$async17581.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"blockable","blockable",-28395259,null),new cljs.core.Symbol(null,"meta17582","meta17582",-26314079,null)], null);
}));

(cljs.core.async.t_cljs$core$async17581.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async17581.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async17581");

(cljs.core.async.t_cljs$core$async17581.cljs$lang$ctorPrWriter = (function (this__5434__auto__,writer__5435__auto__,opt__5436__auto__){
return cljs.core._write(writer__5435__auto__,"cljs.core.async/t_cljs$core$async17581");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async17581.
 */
cljs.core.async.__GT_t_cljs$core$async17581 = (function cljs$core$async$__GT_t_cljs$core$async17581(f,blockable,meta17582){
return (new cljs.core.async.t_cljs$core$async17581(f,blockable,meta17582));
});


cljs.core.async.fn_handler = (function cljs$core$async$fn_handler(var_args){
var G__17580 = arguments.length;
switch (G__17580) {
case 1:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1 = (function (f){
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(f,true);
}));

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2 = (function (f,blockable){
return (new cljs.core.async.t_cljs$core$async17581(f,blockable,cljs.core.PersistentArrayMap.EMPTY));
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
var G__17615 = arguments.length;
switch (G__17615) {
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
throw (new Error(["Invalid arity: ",arguments.length].join("")));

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
throw (new Error((""+"Assert failed: "+"buffer must be supplied when transducer is"+"\n"+"buf-or-n")));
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
 *   channel is closed, then return the value (or nil) forever. See chan for the
 *   semantics of xform and ex-handler.
 */
cljs.core.async.promise_chan = (function cljs$core$async$promise_chan(var_args){
var G__17625 = arguments.length;
switch (G__17625) {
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
throw (new Error(["Invalid arity: ",arguments.length].join("")));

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
var G__17629 = arguments.length;
switch (G__17629) {
case 2:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,fn1){
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3(port,fn1,true);
}));

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,fn1,on_caller_QMARK_){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(ret)){
var val_20658 = cljs.core.deref(ret);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_20658) : fn1.call(null,val_20658));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_20658) : fn1.call(null,val_20658));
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
var G__17656 = arguments.length;
switch (G__17656) {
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
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,val){
var temp__5823__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fhnop);
if(cljs.core.truth_(temp__5823__auto__)){
var ret = temp__5823__auto__;
return cljs.core.deref(ret);
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,val,fn1){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4(port,val,fn1,true);
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4 = (function (port,val,fn1,on_caller_QMARK_){
var temp__5823__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(temp__5823__auto__)){
var retb = temp__5823__auto__;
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
var n__5741__auto___20664 = n;
var x_20665 = (0);
while(true){
if((x_20665 < n__5741__auto___20664)){
(a[x_20665] = x_20665);

var G__20666 = (x_20665 + (1));
x_20665 = G__20666;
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
cljs.core.async.t_cljs$core$async17662 = (function (flag,meta17663){
this.flag = flag;
this.meta17663 = meta17663;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async17662.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_17664,meta17663__$1){
var self__ = this;
var _17664__$1 = this;
return (new cljs.core.async.t_cljs$core$async17662(self__.flag,meta17663__$1));
}));

(cljs.core.async.t_cljs$core$async17662.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_17664){
var self__ = this;
var _17664__$1 = this;
return self__.meta17663;
}));

(cljs.core.async.t_cljs$core$async17662.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17662.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.flag);
}));

(cljs.core.async.t_cljs$core$async17662.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async17662.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.flag,null);

return true;
}));

(cljs.core.async.t_cljs$core$async17662.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"meta17663","meta17663",779387415,null)], null);
}));

(cljs.core.async.t_cljs$core$async17662.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async17662.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async17662");

(cljs.core.async.t_cljs$core$async17662.cljs$lang$ctorPrWriter = (function (this__5434__auto__,writer__5435__auto__,opt__5436__auto__){
return cljs.core._write(writer__5435__auto__,"cljs.core.async/t_cljs$core$async17662");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async17662.
 */
cljs.core.async.__GT_t_cljs$core$async17662 = (function cljs$core$async$__GT_t_cljs$core$async17662(flag,meta17663){
return (new cljs.core.async.t_cljs$core$async17662(flag,meta17663));
});


cljs.core.async.alt_flag = (function cljs$core$async$alt_flag(){
var flag = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
return (new cljs.core.async.t_cljs$core$async17662(flag,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async17671 = (function (flag,cb,meta17672){
this.flag = flag;
this.cb = cb;
this.meta17672 = meta17672;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async17671.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_17673,meta17672__$1){
var self__ = this;
var _17673__$1 = this;
return (new cljs.core.async.t_cljs$core$async17671(self__.flag,self__.cb,meta17672__$1));
}));

(cljs.core.async.t_cljs$core$async17671.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_17673){
var self__ = this;
var _17673__$1 = this;
return self__.meta17672;
}));

(cljs.core.async.t_cljs$core$async17671.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17671.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.flag);
}));

(cljs.core.async.t_cljs$core$async17671.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async17671.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.async.impl.protocols.commit(self__.flag);

return self__.cb;
}));

(cljs.core.async.t_cljs$core$async17671.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"cb","cb",-2064487928,null),new cljs.core.Symbol(null,"meta17672","meta17672",-701737672,null)], null);
}));

(cljs.core.async.t_cljs$core$async17671.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async17671.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async17671");

(cljs.core.async.t_cljs$core$async17671.cljs$lang$ctorPrWriter = (function (this__5434__auto__,writer__5435__auto__,opt__5436__auto__){
return cljs.core._write(writer__5435__auto__,"cljs.core.async/t_cljs$core$async17671");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async17671.
 */
cljs.core.async.__GT_t_cljs$core$async17671 = (function cljs$core$async$__GT_t_cljs$core$async17671(flag,cb,meta17672){
return (new cljs.core.async.t_cljs$core$async17671(flag,cb,meta17672));
});


cljs.core.async.alt_handler = (function cljs$core$async$alt_handler(flag,cb){
return (new cljs.core.async.t_cljs$core$async17671(flag,cb,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * returns derefable [val port] if immediate, nil if enqueued
 */
cljs.core.async.do_alts = (function cljs$core$async$do_alts(fret,ports,opts){
if((cljs.core.count(ports) > (0))){
} else {
throw (new Error((""+"Assert failed: "+"alts must have at least one channel operation"+"\n"+"(pos? (count ports))")));
}

var flag = cljs.core.async.alt_flag();
var ports__$1 = cljs.core.vec(ports);
var n = cljs.core.count(ports__$1);
var _ = (function (){var i = (0);
while(true){
if((i < n)){
var port_20671 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports__$1,i);
if(cljs.core.vector_QMARK_(port_20671)){
if((!(((port_20671.cljs$core$IFn$_invoke$arity$1 ? port_20671.cljs$core$IFn$_invoke$arity$1((1)) : port_20671.call(null,(1))) == null)))){
} else {
throw (new Error((""+"Assert failed: "+"can't put nil on channel"+"\n"+"(some? (port 1))")));
}
} else {
}

var G__20673 = (i + (1));
i = G__20673;
continue;
} else {
return null;
}
break;
}
})();
var idxs = cljs.core.async.random_array(n);
var priority = new cljs.core.Keyword(null,"priority","priority",1431093715).cljs$core$IFn$_invoke$arity$1(opts);
var ret = (function (){var i = (0);
while(true){
if((i < n)){
var idx = (cljs.core.truth_(priority)?i:(idxs[i]));
var port = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports__$1,idx);
var wport = ((cljs.core.vector_QMARK_(port))?(port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((0)) : port.call(null,(0))):null);
var vbox = (cljs.core.truth_(wport)?(function (){var val = (port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((1)) : port.call(null,(1)));
return cljs.core.async.impl.protocols.put_BANG_(wport,val,cljs.core.async.alt_handler(flag,((function (i,val,idx,port,wport,flag,ports__$1,n,_,idxs,priority){
return (function (p1__17692_SHARP_){
var G__17717 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__17692_SHARP_,wport], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__17717) : fret.call(null,G__17717));
});})(i,val,idx,port,wport,flag,ports__$1,n,_,idxs,priority))
));
})():cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.alt_handler(flag,((function (i,idx,port,wport,flag,ports__$1,n,_,idxs,priority){
return (function (p1__17693_SHARP_){
var G__17729 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__17693_SHARP_,port], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__17729) : fret.call(null,G__17729));
});})(i,idx,port,wport,flag,ports__$1,n,_,idxs,priority))
)));
if(cljs.core.truth_(vbox)){
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.deref(vbox),(function (){var or__5142__auto__ = wport;
if(cljs.core.truth_(or__5142__auto__)){
return or__5142__auto__;
} else {
return port;
}
})()], null));
} else {
var G__20675 = (i + (1));
i = G__20675;
continue;
}
} else {
return null;
}
break;
}
})();
var or__5142__auto__ = ret;
if(cljs.core.truth_(or__5142__auto__)){
return or__5142__auto__;
} else {
if(cljs.core.contains_QMARK_(opts,new cljs.core.Keyword(null,"default","default",-1987822328))){
var temp__5825__auto__ = (function (){var and__5140__auto__ = flag.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1(null);
if(cljs.core.truth_(and__5140__auto__)){
return flag.cljs$core$async$impl$protocols$Handler$commit$arity$1(null);
} else {
return and__5140__auto__;
}
})();
if(cljs.core.truth_(temp__5825__auto__)){
var got = temp__5825__auto__;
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
var args__5882__auto__ = [];
var len__5876__auto___20676 = arguments.length;
var i__5877__auto___20678 = (0);
while(true){
if((i__5877__auto___20678 < len__5876__auto___20676)){
args__5882__auto__.push((arguments[i__5877__auto___20678]));

var G__20679 = (i__5877__auto___20678 + (1));
i__5877__auto___20678 = G__20679;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((1) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((1)),(0),null)):null);
return cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5883__auto__);
});

(cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ports,p__17746){
var map__17748 = p__17746;
var map__17748__$1 = cljs.core.__destructure_map(map__17748);
var opts = map__17748__$1;
throw (new Error("alts! used not in (go ...) block"));
}));

(cljs.core.async.alts_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(cljs.core.async.alts_BANG_.cljs$lang$applyTo = (function (seq17740){
var G__17741 = cljs.core.first(seq17740);
var seq17740__$1 = cljs.core.next(seq17740);
var self__5861__auto__ = this;
return self__5861__auto__.cljs$core$IFn$_invoke$arity$variadic(G__17741,seq17740__$1);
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
var G__17752 = arguments.length;
switch (G__17752) {
case 2:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2 = (function (from,to){
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3(from,to,true);
}));

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3 = (function (from,to,close_QMARK_){
var c__17513__auto___20686 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17514__auto__ = (function (){var switch__17196__auto__ = (function (state_17785){
var state_val_17786 = (state_17785[(1)]);
if((state_val_17786 === (7))){
var inst_17781 = (state_17785[(2)]);
var state_17785__$1 = state_17785;
var statearr_17797_20687 = state_17785__$1;
(statearr_17797_20687[(2)] = inst_17781);

(statearr_17797_20687[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17786 === (1))){
var state_17785__$1 = state_17785;
var statearr_17798_20688 = state_17785__$1;
(statearr_17798_20688[(2)] = null);

(statearr_17798_20688[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17786 === (4))){
var inst_17761 = (state_17785[(7)]);
var inst_17761__$1 = (state_17785[(2)]);
var inst_17765 = (inst_17761__$1 == null);
var state_17785__$1 = (function (){var statearr_17805 = state_17785;
(statearr_17805[(7)] = inst_17761__$1);

return statearr_17805;
})();
if(cljs.core.truth_(inst_17765)){
var statearr_17808_20690 = state_17785__$1;
(statearr_17808_20690[(1)] = (5));

} else {
var statearr_17809_20691 = state_17785__$1;
(statearr_17809_20691[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17786 === (13))){
var state_17785__$1 = state_17785;
var statearr_17814_20692 = state_17785__$1;
(statearr_17814_20692[(2)] = null);

(statearr_17814_20692[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17786 === (6))){
var inst_17761 = (state_17785[(7)]);
var state_17785__$1 = state_17785;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17785__$1,(11),to,inst_17761);
} else {
if((state_val_17786 === (3))){
var inst_17783 = (state_17785[(2)]);
var state_17785__$1 = state_17785;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17785__$1,inst_17783);
} else {
if((state_val_17786 === (12))){
var state_17785__$1 = state_17785;
var statearr_17820_20694 = state_17785__$1;
(statearr_17820_20694[(2)] = null);

(statearr_17820_20694[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17786 === (2))){
var state_17785__$1 = state_17785;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17785__$1,(4),from);
} else {
if((state_val_17786 === (11))){
var inst_17774 = (state_17785[(2)]);
var state_17785__$1 = state_17785;
if(cljs.core.truth_(inst_17774)){
var statearr_17821_20696 = state_17785__$1;
(statearr_17821_20696[(1)] = (12));

} else {
var statearr_17822_20698 = state_17785__$1;
(statearr_17822_20698[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17786 === (9))){
var state_17785__$1 = state_17785;
var statearr_17823_20702 = state_17785__$1;
(statearr_17823_20702[(2)] = null);

(statearr_17823_20702[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17786 === (5))){
var state_17785__$1 = state_17785;
if(cljs.core.truth_(close_QMARK_)){
var statearr_17824_20703 = state_17785__$1;
(statearr_17824_20703[(1)] = (8));

} else {
var statearr_17825_20704 = state_17785__$1;
(statearr_17825_20704[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17786 === (14))){
var inst_17779 = (state_17785[(2)]);
var state_17785__$1 = state_17785;
var statearr_17827_20705 = state_17785__$1;
(statearr_17827_20705[(2)] = inst_17779);

(statearr_17827_20705[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17786 === (10))){
var inst_17771 = (state_17785[(2)]);
var state_17785__$1 = state_17785;
var statearr_17829_20707 = state_17785__$1;
(statearr_17829_20707[(2)] = inst_17771);

(statearr_17829_20707[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17786 === (8))){
var inst_17768 = cljs.core.async.close_BANG_(to);
var state_17785__$1 = state_17785;
var statearr_17833_20708 = state_17785__$1;
(statearr_17833_20708[(2)] = inst_17768);

(statearr_17833_20708[(1)] = (10));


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
var cljs$core$async$state_machine__17198__auto__ = null;
var cljs$core$async$state_machine__17198__auto____0 = (function (){
var statearr_17834 = [null,null,null,null,null,null,null,null];
(statearr_17834[(0)] = cljs$core$async$state_machine__17198__auto__);

(statearr_17834[(1)] = (1));

return statearr_17834;
});
var cljs$core$async$state_machine__17198__auto____1 = (function (state_17785){
while(true){
var ret_value__17199__auto__ = (function (){try{while(true){
var result__17200__auto__ = switch__17196__auto__(state_17785);
if(cljs.core.keyword_identical_QMARK_(result__17200__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17200__auto__;
}
break;
}
}catch (e17835){var ex__17202__auto__ = e17835;
var statearr_17837_20709 = state_17785;
(statearr_17837_20709[(2)] = ex__17202__auto__);


if(cljs.core.seq((state_17785[(4)]))){
var statearr_17842_20710 = state_17785;
(statearr_17842_20710[(1)] = cljs.core.first((state_17785[(4)])));

} else {
throw ex__17202__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17199__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20712 = state_17785;
state_17785 = G__20712;
continue;
} else {
return ret_value__17199__auto__;
}
break;
}
});
cljs$core$async$state_machine__17198__auto__ = function(state_17785){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__17198__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__17198__auto____1.call(this,state_17785);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__17198__auto____0;
cljs$core$async$state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__17198__auto____1;
return cljs$core$async$state_machine__17198__auto__;
})()
})();
var state__17515__auto__ = (function (){var statearr_17846 = f__17514__auto__();
(statearr_17846[(6)] = c__17513__auto___20686);

return statearr_17846;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17515__auto__);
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
var process__$1 = (function (p__17851){
var vec__17852 = p__17851;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17852,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17852,(1),null);
var job = vec__17852;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((1),xf,ex_handler);
var c__17513__auto___20718 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17514__auto__ = (function (){var switch__17196__auto__ = (function (state_17861){
var state_val_17862 = (state_17861[(1)]);
if((state_val_17862 === (1))){
var state_17861__$1 = state_17861;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17861__$1,(2),res,v);
} else {
if((state_val_17862 === (2))){
var inst_17858 = (state_17861[(2)]);
var inst_17859 = cljs.core.async.close_BANG_(res);
var state_17861__$1 = (function (){var statearr_17868 = state_17861;
(statearr_17868[(7)] = inst_17858);

return statearr_17868;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_17861__$1,inst_17859);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____0 = (function (){
var statearr_17869 = [null,null,null,null,null,null,null,null];
(statearr_17869[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__);

(statearr_17869[(1)] = (1));

return statearr_17869;
});
var cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____1 = (function (state_17861){
while(true){
var ret_value__17199__auto__ = (function (){try{while(true){
var result__17200__auto__ = switch__17196__auto__(state_17861);
if(cljs.core.keyword_identical_QMARK_(result__17200__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17200__auto__;
}
break;
}
}catch (e17872){var ex__17202__auto__ = e17872;
var statearr_17873_20721 = state_17861;
(statearr_17873_20721[(2)] = ex__17202__auto__);


if(cljs.core.seq((state_17861[(4)]))){
var statearr_17874_20724 = state_17861;
(statearr_17874_20724[(1)] = cljs.core.first((state_17861[(4)])));

} else {
throw ex__17202__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17199__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20725 = state_17861;
state_17861 = G__20725;
continue;
} else {
return ret_value__17199__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__ = function(state_17861){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____1.call(this,state_17861);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__;
})()
})();
var state__17515__auto__ = (function (){var statearr_17875 = f__17514__auto__();
(statearr_17875[(6)] = c__17513__auto___20718);

return statearr_17875;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17515__auto__);
}));


cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var async = (function (p__17881){
var vec__17882 = p__17881;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17882,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17882,(1),null);
var job = vec__17882;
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
var n__5741__auto___20727 = n;
var __20728 = (0);
while(true){
if((__20728 < n__5741__auto___20727)){
var G__17913_20730 = type;
var G__17913_20731__$1 = (((G__17913_20730 instanceof cljs.core.Keyword))?G__17913_20730.fqn:null);
switch (G__17913_20731__$1) {
case "compute":
var c__17513__auto___20733 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__20728,c__17513__auto___20733,G__17913_20730,G__17913_20731__$1,n__5741__auto___20727,jobs,results,process__$1,async){
return (function (){
var f__17514__auto__ = (function (){var switch__17196__auto__ = ((function (__20728,c__17513__auto___20733,G__17913_20730,G__17913_20731__$1,n__5741__auto___20727,jobs,results,process__$1,async){
return (function (state_17931){
var state_val_17932 = (state_17931[(1)]);
if((state_val_17932 === (1))){
var state_17931__$1 = state_17931;
var statearr_17936_20738 = state_17931__$1;
(statearr_17936_20738[(2)] = null);

(statearr_17936_20738[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17932 === (2))){
var state_17931__$1 = state_17931;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17931__$1,(4),jobs);
} else {
if((state_val_17932 === (3))){
var inst_17929 = (state_17931[(2)]);
var state_17931__$1 = state_17931;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17931__$1,inst_17929);
} else {
if((state_val_17932 === (4))){
var inst_17921 = (state_17931[(2)]);
var inst_17922 = process__$1(inst_17921);
var state_17931__$1 = state_17931;
if(cljs.core.truth_(inst_17922)){
var statearr_17937_20740 = state_17931__$1;
(statearr_17937_20740[(1)] = (5));

} else {
var statearr_17938_20741 = state_17931__$1;
(statearr_17938_20741[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17932 === (5))){
var state_17931__$1 = state_17931;
var statearr_17940_20746 = state_17931__$1;
(statearr_17940_20746[(2)] = null);

(statearr_17940_20746[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17932 === (6))){
var state_17931__$1 = state_17931;
var statearr_17945_20747 = state_17931__$1;
(statearr_17945_20747[(2)] = null);

(statearr_17945_20747[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17932 === (7))){
var inst_17927 = (state_17931[(2)]);
var state_17931__$1 = state_17931;
var statearr_17947_20748 = state_17931__$1;
(statearr_17947_20748[(2)] = inst_17927);

(statearr_17947_20748[(1)] = (3));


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
});})(__20728,c__17513__auto___20733,G__17913_20730,G__17913_20731__$1,n__5741__auto___20727,jobs,results,process__$1,async))
;
return ((function (__20728,switch__17196__auto__,c__17513__auto___20733,G__17913_20730,G__17913_20731__$1,n__5741__auto___20727,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____0 = (function (){
var statearr_17952 = [null,null,null,null,null,null,null];
(statearr_17952[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__);

(statearr_17952[(1)] = (1));

return statearr_17952;
});
var cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____1 = (function (state_17931){
while(true){
var ret_value__17199__auto__ = (function (){try{while(true){
var result__17200__auto__ = switch__17196__auto__(state_17931);
if(cljs.core.keyword_identical_QMARK_(result__17200__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17200__auto__;
}
break;
}
}catch (e17953){var ex__17202__auto__ = e17953;
var statearr_17954_20749 = state_17931;
(statearr_17954_20749[(2)] = ex__17202__auto__);


if(cljs.core.seq((state_17931[(4)]))){
var statearr_17955_20750 = state_17931;
(statearr_17955_20750[(1)] = cljs.core.first((state_17931[(4)])));

} else {
throw ex__17202__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17199__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20752 = state_17931;
state_17931 = G__20752;
continue;
} else {
return ret_value__17199__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__ = function(state_17931){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____1.call(this,state_17931);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__;
})()
;})(__20728,switch__17196__auto__,c__17513__auto___20733,G__17913_20730,G__17913_20731__$1,n__5741__auto___20727,jobs,results,process__$1,async))
})();
var state__17515__auto__ = (function (){var statearr_17956 = f__17514__auto__();
(statearr_17956[(6)] = c__17513__auto___20733);

return statearr_17956;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17515__auto__);
});})(__20728,c__17513__auto___20733,G__17913_20730,G__17913_20731__$1,n__5741__auto___20727,jobs,results,process__$1,async))
);


break;
case "async":
var c__17513__auto___20754 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__20728,c__17513__auto___20754,G__17913_20730,G__17913_20731__$1,n__5741__auto___20727,jobs,results,process__$1,async){
return (function (){
var f__17514__auto__ = (function (){var switch__17196__auto__ = ((function (__20728,c__17513__auto___20754,G__17913_20730,G__17913_20731__$1,n__5741__auto___20727,jobs,results,process__$1,async){
return (function (state_17973){
var state_val_17974 = (state_17973[(1)]);
if((state_val_17974 === (1))){
var state_17973__$1 = state_17973;
var statearr_17977_20755 = state_17973__$1;
(statearr_17977_20755[(2)] = null);

(statearr_17977_20755[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17974 === (2))){
var state_17973__$1 = state_17973;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17973__$1,(4),jobs);
} else {
if((state_val_17974 === (3))){
var inst_17971 = (state_17973[(2)]);
var state_17973__$1 = state_17973;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17973__$1,inst_17971);
} else {
if((state_val_17974 === (4))){
var inst_17960 = (state_17973[(2)]);
var inst_17961 = async(inst_17960);
var state_17973__$1 = state_17973;
if(cljs.core.truth_(inst_17961)){
var statearr_17981_20756 = state_17973__$1;
(statearr_17981_20756[(1)] = (5));

} else {
var statearr_17982_20757 = state_17973__$1;
(statearr_17982_20757[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17974 === (5))){
var state_17973__$1 = state_17973;
var statearr_17985_20758 = state_17973__$1;
(statearr_17985_20758[(2)] = null);

(statearr_17985_20758[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17974 === (6))){
var state_17973__$1 = state_17973;
var statearr_17986_20759 = state_17973__$1;
(statearr_17986_20759[(2)] = null);

(statearr_17986_20759[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17974 === (7))){
var inst_17966 = (state_17973[(2)]);
var state_17973__$1 = state_17973;
var statearr_17988_20760 = state_17973__$1;
(statearr_17988_20760[(2)] = inst_17966);

(statearr_17988_20760[(1)] = (3));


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
});})(__20728,c__17513__auto___20754,G__17913_20730,G__17913_20731__$1,n__5741__auto___20727,jobs,results,process__$1,async))
;
return ((function (__20728,switch__17196__auto__,c__17513__auto___20754,G__17913_20730,G__17913_20731__$1,n__5741__auto___20727,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____0 = (function (){
var statearr_17994 = [null,null,null,null,null,null,null];
(statearr_17994[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__);

(statearr_17994[(1)] = (1));

return statearr_17994;
});
var cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____1 = (function (state_17973){
while(true){
var ret_value__17199__auto__ = (function (){try{while(true){
var result__17200__auto__ = switch__17196__auto__(state_17973);
if(cljs.core.keyword_identical_QMARK_(result__17200__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17200__auto__;
}
break;
}
}catch (e17995){var ex__17202__auto__ = e17995;
var statearr_17996_20762 = state_17973;
(statearr_17996_20762[(2)] = ex__17202__auto__);


if(cljs.core.seq((state_17973[(4)]))){
var statearr_17997_20763 = state_17973;
(statearr_17997_20763[(1)] = cljs.core.first((state_17973[(4)])));

} else {
throw ex__17202__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17199__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20764 = state_17973;
state_17973 = G__20764;
continue;
} else {
return ret_value__17199__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__ = function(state_17973){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____1.call(this,state_17973);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__;
})()
;})(__20728,switch__17196__auto__,c__17513__auto___20754,G__17913_20730,G__17913_20731__$1,n__5741__auto___20727,jobs,results,process__$1,async))
})();
var state__17515__auto__ = (function (){var statearr_17999 = f__17514__auto__();
(statearr_17999[(6)] = c__17513__auto___20754);

return statearr_17999;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17515__auto__);
});})(__20728,c__17513__auto___20754,G__17913_20730,G__17913_20731__$1,n__5741__auto___20727,jobs,results,process__$1,async))
);


break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__17913_20731__$1))));

}

var G__20765 = (__20728 + (1));
__20728 = G__20765;
continue;
} else {
}
break;
}

var c__17513__auto___20766 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17514__auto__ = (function (){var switch__17196__auto__ = (function (state_18031){
var state_val_18032 = (state_18031[(1)]);
if((state_val_18032 === (7))){
var inst_18027 = (state_18031[(2)]);
var state_18031__$1 = state_18031;
var statearr_18034_20768 = state_18031__$1;
(statearr_18034_20768[(2)] = inst_18027);

(statearr_18034_20768[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18032 === (1))){
var state_18031__$1 = state_18031;
var statearr_18035_20770 = state_18031__$1;
(statearr_18035_20770[(2)] = null);

(statearr_18035_20770[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18032 === (4))){
var inst_18011 = (state_18031[(7)]);
var inst_18011__$1 = (state_18031[(2)]);
var inst_18012 = (inst_18011__$1 == null);
var state_18031__$1 = (function (){var statearr_18037 = state_18031;
(statearr_18037[(7)] = inst_18011__$1);

return statearr_18037;
})();
if(cljs.core.truth_(inst_18012)){
var statearr_18038_20771 = state_18031__$1;
(statearr_18038_20771[(1)] = (5));

} else {
var statearr_18039_20772 = state_18031__$1;
(statearr_18039_20772[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18032 === (6))){
var inst_18011 = (state_18031[(7)]);
var inst_18016 = (state_18031[(8)]);
var inst_18016__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var inst_18017 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_18018 = [inst_18011,inst_18016__$1];
var inst_18019 = (new cljs.core.PersistentVector(null,2,(5),inst_18017,inst_18018,null));
var state_18031__$1 = (function (){var statearr_18040 = state_18031;
(statearr_18040[(8)] = inst_18016__$1);

return statearr_18040;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18031__$1,(8),jobs,inst_18019);
} else {
if((state_val_18032 === (3))){
var inst_18029 = (state_18031[(2)]);
var state_18031__$1 = state_18031;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18031__$1,inst_18029);
} else {
if((state_val_18032 === (2))){
var state_18031__$1 = state_18031;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18031__$1,(4),from);
} else {
if((state_val_18032 === (9))){
var inst_18023 = (state_18031[(2)]);
var state_18031__$1 = (function (){var statearr_18044 = state_18031;
(statearr_18044[(9)] = inst_18023);

return statearr_18044;
})();
var statearr_18045_20775 = state_18031__$1;
(statearr_18045_20775[(2)] = null);

(statearr_18045_20775[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18032 === (5))){
var inst_18014 = cljs.core.async.close_BANG_(jobs);
var state_18031__$1 = state_18031;
var statearr_18046_20777 = state_18031__$1;
(statearr_18046_20777[(2)] = inst_18014);

(statearr_18046_20777[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18032 === (8))){
var inst_18016 = (state_18031[(8)]);
var inst_18021 = (state_18031[(2)]);
var state_18031__$1 = (function (){var statearr_18047 = state_18031;
(statearr_18047[(10)] = inst_18021);

return statearr_18047;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18031__$1,(9),results,inst_18016);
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
var cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____0 = (function (){
var statearr_18052 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_18052[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__);

(statearr_18052[(1)] = (1));

return statearr_18052;
});
var cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____1 = (function (state_18031){
while(true){
var ret_value__17199__auto__ = (function (){try{while(true){
var result__17200__auto__ = switch__17196__auto__(state_18031);
if(cljs.core.keyword_identical_QMARK_(result__17200__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17200__auto__;
}
break;
}
}catch (e18058){var ex__17202__auto__ = e18058;
var statearr_18059_20779 = state_18031;
(statearr_18059_20779[(2)] = ex__17202__auto__);


if(cljs.core.seq((state_18031[(4)]))){
var statearr_18062_20781 = state_18031;
(statearr_18062_20781[(1)] = cljs.core.first((state_18031[(4)])));

} else {
throw ex__17202__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17199__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20784 = state_18031;
state_18031 = G__20784;
continue;
} else {
return ret_value__17199__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__ = function(state_18031){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____1.call(this,state_18031);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__;
})()
})();
var state__17515__auto__ = (function (){var statearr_18063 = f__17514__auto__();
(statearr_18063[(6)] = c__17513__auto___20766);

return statearr_18063;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17515__auto__);
}));


var c__17513__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17514__auto__ = (function (){var switch__17196__auto__ = (function (state_18115){
var state_val_18116 = (state_18115[(1)]);
if((state_val_18116 === (7))){
var inst_18111 = (state_18115[(2)]);
var state_18115__$1 = state_18115;
var statearr_18123_20786 = state_18115__$1;
(statearr_18123_20786[(2)] = inst_18111);

(statearr_18123_20786[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18116 === (20))){
var state_18115__$1 = state_18115;
var statearr_18126_20787 = state_18115__$1;
(statearr_18126_20787[(2)] = null);

(statearr_18126_20787[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18116 === (1))){
var state_18115__$1 = state_18115;
var statearr_18127_20788 = state_18115__$1;
(statearr_18127_20788[(2)] = null);

(statearr_18127_20788[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18116 === (4))){
var inst_18075 = (state_18115[(7)]);
var inst_18075__$1 = (state_18115[(2)]);
var inst_18077 = (inst_18075__$1 == null);
var state_18115__$1 = (function (){var statearr_18128 = state_18115;
(statearr_18128[(7)] = inst_18075__$1);

return statearr_18128;
})();
if(cljs.core.truth_(inst_18077)){
var statearr_18129_20790 = state_18115__$1;
(statearr_18129_20790[(1)] = (5));

} else {
var statearr_18130_20792 = state_18115__$1;
(statearr_18130_20792[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18116 === (15))){
var inst_18092 = (state_18115[(8)]);
var state_18115__$1 = state_18115;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18115__$1,(18),to,inst_18092);
} else {
if((state_val_18116 === (21))){
var inst_18106 = (state_18115[(2)]);
var state_18115__$1 = state_18115;
var statearr_18131_20793 = state_18115__$1;
(statearr_18131_20793[(2)] = inst_18106);

(statearr_18131_20793[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18116 === (13))){
var inst_18108 = (state_18115[(2)]);
var state_18115__$1 = (function (){var statearr_18135 = state_18115;
(statearr_18135[(9)] = inst_18108);

return statearr_18135;
})();
var statearr_18136_20794 = state_18115__$1;
(statearr_18136_20794[(2)] = null);

(statearr_18136_20794[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18116 === (6))){
var inst_18075 = (state_18115[(7)]);
var state_18115__$1 = state_18115;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18115__$1,(11),inst_18075);
} else {
if((state_val_18116 === (17))){
var inst_18101 = (state_18115[(2)]);
var state_18115__$1 = state_18115;
if(cljs.core.truth_(inst_18101)){
var statearr_18154_20795 = state_18115__$1;
(statearr_18154_20795[(1)] = (19));

} else {
var statearr_18155_20796 = state_18115__$1;
(statearr_18155_20796[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18116 === (3))){
var inst_18113 = (state_18115[(2)]);
var state_18115__$1 = state_18115;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18115__$1,inst_18113);
} else {
if((state_val_18116 === (12))){
var inst_18086 = (state_18115[(10)]);
var state_18115__$1 = state_18115;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18115__$1,(14),inst_18086);
} else {
if((state_val_18116 === (2))){
var state_18115__$1 = state_18115;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18115__$1,(4),results);
} else {
if((state_val_18116 === (19))){
var state_18115__$1 = state_18115;
var statearr_18161_20797 = state_18115__$1;
(statearr_18161_20797[(2)] = null);

(statearr_18161_20797[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18116 === (11))){
var inst_18086 = (state_18115[(2)]);
var state_18115__$1 = (function (){var statearr_18163 = state_18115;
(statearr_18163[(10)] = inst_18086);

return statearr_18163;
})();
var statearr_18164_20799 = state_18115__$1;
(statearr_18164_20799[(2)] = null);

(statearr_18164_20799[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18116 === (9))){
var state_18115__$1 = state_18115;
var statearr_18170_20803 = state_18115__$1;
(statearr_18170_20803[(2)] = null);

(statearr_18170_20803[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18116 === (5))){
var state_18115__$1 = state_18115;
if(cljs.core.truth_(close_QMARK_)){
var statearr_18175_20804 = state_18115__$1;
(statearr_18175_20804[(1)] = (8));

} else {
var statearr_18176_20805 = state_18115__$1;
(statearr_18176_20805[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18116 === (14))){
var inst_18092 = (state_18115[(8)]);
var inst_18094 = (state_18115[(11)]);
var inst_18092__$1 = (state_18115[(2)]);
var inst_18093 = (inst_18092__$1 == null);
var inst_18094__$1 = cljs.core.not(inst_18093);
var state_18115__$1 = (function (){var statearr_18179 = state_18115;
(statearr_18179[(8)] = inst_18092__$1);

(statearr_18179[(11)] = inst_18094__$1);

return statearr_18179;
})();
if(inst_18094__$1){
var statearr_18181_20807 = state_18115__$1;
(statearr_18181_20807[(1)] = (15));

} else {
var statearr_18182_20808 = state_18115__$1;
(statearr_18182_20808[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18116 === (16))){
var inst_18094 = (state_18115[(11)]);
var state_18115__$1 = state_18115;
var statearr_18188_20809 = state_18115__$1;
(statearr_18188_20809[(2)] = inst_18094);

(statearr_18188_20809[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18116 === (10))){
var inst_18083 = (state_18115[(2)]);
var state_18115__$1 = state_18115;
var statearr_18197_20814 = state_18115__$1;
(statearr_18197_20814[(2)] = inst_18083);

(statearr_18197_20814[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18116 === (18))){
var inst_18098 = (state_18115[(2)]);
var state_18115__$1 = state_18115;
var statearr_18205_20816 = state_18115__$1;
(statearr_18205_20816[(2)] = inst_18098);

(statearr_18205_20816[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18116 === (8))){
var inst_18080 = cljs.core.async.close_BANG_(to);
var state_18115__$1 = state_18115;
var statearr_18210_20817 = state_18115__$1;
(statearr_18210_20817[(2)] = inst_18080);

(statearr_18210_20817[(1)] = (10));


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
var cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____0 = (function (){
var statearr_18218 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_18218[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__);

(statearr_18218[(1)] = (1));

return statearr_18218;
});
var cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____1 = (function (state_18115){
while(true){
var ret_value__17199__auto__ = (function (){try{while(true){
var result__17200__auto__ = switch__17196__auto__(state_18115);
if(cljs.core.keyword_identical_QMARK_(result__17200__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17200__auto__;
}
break;
}
}catch (e18225){var ex__17202__auto__ = e18225;
var statearr_18232_20824 = state_18115;
(statearr_18232_20824[(2)] = ex__17202__auto__);


if(cljs.core.seq((state_18115[(4)]))){
var statearr_18242_20825 = state_18115;
(statearr_18242_20825[(1)] = cljs.core.first((state_18115[(4)])));

} else {
throw ex__17202__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17199__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20826 = state_18115;
state_18115 = G__20826;
continue;
} else {
return ret_value__17199__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__ = function(state_18115){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____1.call(this,state_18115);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__17198__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__17198__auto__;
})()
})();
var state__17515__auto__ = (function (){var statearr_18251 = f__17514__auto__();
(statearr_18251[(6)] = c__17513__auto__);

return statearr_18251;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17515__auto__);
}));

return c__17513__auto__;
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
var G__18260 = arguments.length;
switch (G__18260) {
case 4:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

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
var G__18273 = arguments.length;
switch (G__18273) {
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
throw (new Error(["Invalid arity: ",arguments.length].join("")));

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
var G__18285 = arguments.length;
switch (G__18285) {
case 2:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4(p,ch,null,null);
}));

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$4 = (function (p,ch,t_buf_or_n,f_buf_or_n){
var tc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(t_buf_or_n);
var fc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(f_buf_or_n);
var c__17513__auto___20834 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17514__auto__ = (function (){var switch__17196__auto__ = (function (state_18326){
var state_val_18327 = (state_18326[(1)]);
if((state_val_18327 === (7))){
var inst_18321 = (state_18326[(2)]);
var state_18326__$1 = state_18326;
var statearr_18330_20836 = state_18326__$1;
(statearr_18330_20836[(2)] = inst_18321);

(statearr_18330_20836[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18327 === (1))){
var state_18326__$1 = state_18326;
var statearr_18332_20837 = state_18326__$1;
(statearr_18332_20837[(2)] = null);

(statearr_18332_20837[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18327 === (4))){
var inst_18296 = (state_18326[(7)]);
var inst_18296__$1 = (state_18326[(2)]);
var inst_18298 = (inst_18296__$1 == null);
var state_18326__$1 = (function (){var statearr_18333 = state_18326;
(statearr_18333[(7)] = inst_18296__$1);

return statearr_18333;
})();
if(cljs.core.truth_(inst_18298)){
var statearr_18334_20839 = state_18326__$1;
(statearr_18334_20839[(1)] = (5));

} else {
var statearr_18335_20840 = state_18326__$1;
(statearr_18335_20840[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18327 === (13))){
var state_18326__$1 = state_18326;
var statearr_18336_20845 = state_18326__$1;
(statearr_18336_20845[(2)] = null);

(statearr_18336_20845[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18327 === (6))){
var inst_18296 = (state_18326[(7)]);
var inst_18308 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_18296) : p.call(null,inst_18296));
var state_18326__$1 = state_18326;
if(cljs.core.truth_(inst_18308)){
var statearr_18339_20846 = state_18326__$1;
(statearr_18339_20846[(1)] = (9));

} else {
var statearr_18341_20847 = state_18326__$1;
(statearr_18341_20847[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18327 === (3))){
var inst_18323 = (state_18326[(2)]);
var state_18326__$1 = state_18326;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18326__$1,inst_18323);
} else {
if((state_val_18327 === (12))){
var state_18326__$1 = state_18326;
var statearr_18345_20849 = state_18326__$1;
(statearr_18345_20849[(2)] = null);

(statearr_18345_20849[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18327 === (2))){
var state_18326__$1 = state_18326;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18326__$1,(4),ch);
} else {
if((state_val_18327 === (11))){
var inst_18296 = (state_18326[(7)]);
var inst_18312 = (state_18326[(2)]);
var state_18326__$1 = state_18326;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18326__$1,(8),inst_18312,inst_18296);
} else {
if((state_val_18327 === (9))){
var state_18326__$1 = state_18326;
var statearr_18348_20853 = state_18326__$1;
(statearr_18348_20853[(2)] = tc);

(statearr_18348_20853[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18327 === (5))){
var inst_18304 = cljs.core.async.close_BANG_(tc);
var inst_18305 = cljs.core.async.close_BANG_(fc);
var state_18326__$1 = (function (){var statearr_18350 = state_18326;
(statearr_18350[(8)] = inst_18304);

return statearr_18350;
})();
var statearr_18351_20854 = state_18326__$1;
(statearr_18351_20854[(2)] = inst_18305);

(statearr_18351_20854[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18327 === (14))){
var inst_18319 = (state_18326[(2)]);
var state_18326__$1 = state_18326;
var statearr_18352_20855 = state_18326__$1;
(statearr_18352_20855[(2)] = inst_18319);

(statearr_18352_20855[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18327 === (10))){
var state_18326__$1 = state_18326;
var statearr_18353_20856 = state_18326__$1;
(statearr_18353_20856[(2)] = fc);

(statearr_18353_20856[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18327 === (8))){
var inst_18314 = (state_18326[(2)]);
var state_18326__$1 = state_18326;
if(cljs.core.truth_(inst_18314)){
var statearr_18354_20857 = state_18326__$1;
(statearr_18354_20857[(1)] = (12));

} else {
var statearr_18356_20858 = state_18326__$1;
(statearr_18356_20858[(1)] = (13));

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
var cljs$core$async$state_machine__17198__auto__ = null;
var cljs$core$async$state_machine__17198__auto____0 = (function (){
var statearr_18367 = [null,null,null,null,null,null,null,null,null];
(statearr_18367[(0)] = cljs$core$async$state_machine__17198__auto__);

(statearr_18367[(1)] = (1));

return statearr_18367;
});
var cljs$core$async$state_machine__17198__auto____1 = (function (state_18326){
while(true){
var ret_value__17199__auto__ = (function (){try{while(true){
var result__17200__auto__ = switch__17196__auto__(state_18326);
if(cljs.core.keyword_identical_QMARK_(result__17200__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17200__auto__;
}
break;
}
}catch (e18368){var ex__17202__auto__ = e18368;
var statearr_18369_20865 = state_18326;
(statearr_18369_20865[(2)] = ex__17202__auto__);


if(cljs.core.seq((state_18326[(4)]))){
var statearr_18371_20866 = state_18326;
(statearr_18371_20866[(1)] = cljs.core.first((state_18326[(4)])));

} else {
throw ex__17202__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17199__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20868 = state_18326;
state_18326 = G__20868;
continue;
} else {
return ret_value__17199__auto__;
}
break;
}
});
cljs$core$async$state_machine__17198__auto__ = function(state_18326){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__17198__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__17198__auto____1.call(this,state_18326);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__17198__auto____0;
cljs$core$async$state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__17198__auto____1;
return cljs$core$async$state_machine__17198__auto__;
})()
})();
var state__17515__auto__ = (function (){var statearr_18373 = f__17514__auto__();
(statearr_18373[(6)] = c__17513__auto___20834);

return statearr_18373;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17515__auto__);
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
var c__17513__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17514__auto__ = (function (){var switch__17196__auto__ = (function (state_18425){
var state_val_18426 = (state_18425[(1)]);
if((state_val_18426 === (7))){
var inst_18419 = (state_18425[(2)]);
var state_18425__$1 = state_18425;
var statearr_18436_20875 = state_18425__$1;
(statearr_18436_20875[(2)] = inst_18419);

(statearr_18436_20875[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18426 === (1))){
var inst_18390 = init;
var inst_18393 = inst_18390;
var state_18425__$1 = (function (){var statearr_18443 = state_18425;
(statearr_18443[(7)] = inst_18393);

return statearr_18443;
})();
var statearr_18444_20876 = state_18425__$1;
(statearr_18444_20876[(2)] = null);

(statearr_18444_20876[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18426 === (4))){
var inst_18398 = (state_18425[(8)]);
var inst_18398__$1 = (state_18425[(2)]);
var inst_18403 = (inst_18398__$1 == null);
var state_18425__$1 = (function (){var statearr_18448 = state_18425;
(statearr_18448[(8)] = inst_18398__$1);

return statearr_18448;
})();
if(cljs.core.truth_(inst_18403)){
var statearr_18449_20877 = state_18425__$1;
(statearr_18449_20877[(1)] = (5));

} else {
var statearr_18451_20878 = state_18425__$1;
(statearr_18451_20878[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18426 === (6))){
var inst_18393 = (state_18425[(7)]);
var inst_18398 = (state_18425[(8)]);
var inst_18408 = (state_18425[(9)]);
var inst_18408__$1 = (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(inst_18393,inst_18398) : f.call(null,inst_18393,inst_18398));
var inst_18409 = cljs.core.reduced_QMARK_(inst_18408__$1);
var state_18425__$1 = (function (){var statearr_18456 = state_18425;
(statearr_18456[(9)] = inst_18408__$1);

return statearr_18456;
})();
if(inst_18409){
var statearr_18457_20880 = state_18425__$1;
(statearr_18457_20880[(1)] = (8));

} else {
var statearr_18458_20882 = state_18425__$1;
(statearr_18458_20882[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18426 === (3))){
var inst_18421 = (state_18425[(2)]);
var state_18425__$1 = state_18425;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18425__$1,inst_18421);
} else {
if((state_val_18426 === (2))){
var state_18425__$1 = state_18425;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18425__$1,(4),ch);
} else {
if((state_val_18426 === (9))){
var inst_18408 = (state_18425[(9)]);
var inst_18393 = inst_18408;
var state_18425__$1 = (function (){var statearr_18462 = state_18425;
(statearr_18462[(7)] = inst_18393);

return statearr_18462;
})();
var statearr_18463_20886 = state_18425__$1;
(statearr_18463_20886[(2)] = null);

(statearr_18463_20886[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18426 === (5))){
var inst_18393 = (state_18425[(7)]);
var state_18425__$1 = state_18425;
var statearr_18464_20888 = state_18425__$1;
(statearr_18464_20888[(2)] = inst_18393);

(statearr_18464_20888[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18426 === (10))){
var inst_18417 = (state_18425[(2)]);
var state_18425__$1 = state_18425;
var statearr_18466_20889 = state_18425__$1;
(statearr_18466_20889[(2)] = inst_18417);

(statearr_18466_20889[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18426 === (8))){
var inst_18408 = (state_18425[(9)]);
var inst_18413 = cljs.core.deref(inst_18408);
var state_18425__$1 = state_18425;
var statearr_18470_20890 = state_18425__$1;
(statearr_18470_20890[(2)] = inst_18413);

(statearr_18470_20890[(1)] = (10));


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
var cljs$core$async$reduce_$_state_machine__17198__auto__ = null;
var cljs$core$async$reduce_$_state_machine__17198__auto____0 = (function (){
var statearr_18472 = [null,null,null,null,null,null,null,null,null,null];
(statearr_18472[(0)] = cljs$core$async$reduce_$_state_machine__17198__auto__);

(statearr_18472[(1)] = (1));

return statearr_18472;
});
var cljs$core$async$reduce_$_state_machine__17198__auto____1 = (function (state_18425){
while(true){
var ret_value__17199__auto__ = (function (){try{while(true){
var result__17200__auto__ = switch__17196__auto__(state_18425);
if(cljs.core.keyword_identical_QMARK_(result__17200__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17200__auto__;
}
break;
}
}catch (e18477){var ex__17202__auto__ = e18477;
var statearr_18478_20894 = state_18425;
(statearr_18478_20894[(2)] = ex__17202__auto__);


if(cljs.core.seq((state_18425[(4)]))){
var statearr_18480_20898 = state_18425;
(statearr_18480_20898[(1)] = cljs.core.first((state_18425[(4)])));

} else {
throw ex__17202__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17199__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20899 = state_18425;
state_18425 = G__20899;
continue;
} else {
return ret_value__17199__auto__;
}
break;
}
});
cljs$core$async$reduce_$_state_machine__17198__auto__ = function(state_18425){
switch(arguments.length){
case 0:
return cljs$core$async$reduce_$_state_machine__17198__auto____0.call(this);
case 1:
return cljs$core$async$reduce_$_state_machine__17198__auto____1.call(this,state_18425);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$reduce_$_state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$reduce_$_state_machine__17198__auto____0;
cljs$core$async$reduce_$_state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$reduce_$_state_machine__17198__auto____1;
return cljs$core$async$reduce_$_state_machine__17198__auto__;
})()
})();
var state__17515__auto__ = (function (){var statearr_18493 = f__17514__auto__();
(statearr_18493[(6)] = c__17513__auto__);

return statearr_18493;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17515__auto__);
}));

return c__17513__auto__;
});
/**
 * async/reduces a channel with a transformation (xform f).
 *   Returns a channel containing the result.  ch must close before
 *   transduce produces a result.
 */
cljs.core.async.transduce = (function cljs$core$async$transduce(xform,f,init,ch){
var f__$1 = (xform.cljs$core$IFn$_invoke$arity$1 ? xform.cljs$core$IFn$_invoke$arity$1(f) : xform.call(null,f));
var c__17513__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17514__auto__ = (function (){var switch__17196__auto__ = (function (state_18517){
var state_val_18519 = (state_18517[(1)]);
if((state_val_18519 === (1))){
var inst_18510 = cljs.core.async.reduce(f__$1,init,ch);
var state_18517__$1 = state_18517;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18517__$1,(2),inst_18510);
} else {
if((state_val_18519 === (2))){
var inst_18512 = (state_18517[(2)]);
var inst_18514 = (f__$1.cljs$core$IFn$_invoke$arity$1 ? f__$1.cljs$core$IFn$_invoke$arity$1(inst_18512) : f__$1.call(null,inst_18512));
var state_18517__$1 = state_18517;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18517__$1,inst_18514);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$transduce_$_state_machine__17198__auto__ = null;
var cljs$core$async$transduce_$_state_machine__17198__auto____0 = (function (){
var statearr_18534 = [null,null,null,null,null,null,null];
(statearr_18534[(0)] = cljs$core$async$transduce_$_state_machine__17198__auto__);

(statearr_18534[(1)] = (1));

return statearr_18534;
});
var cljs$core$async$transduce_$_state_machine__17198__auto____1 = (function (state_18517){
while(true){
var ret_value__17199__auto__ = (function (){try{while(true){
var result__17200__auto__ = switch__17196__auto__(state_18517);
if(cljs.core.keyword_identical_QMARK_(result__17200__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17200__auto__;
}
break;
}
}catch (e18539){var ex__17202__auto__ = e18539;
var statearr_18541_20905 = state_18517;
(statearr_18541_20905[(2)] = ex__17202__auto__);


if(cljs.core.seq((state_18517[(4)]))){
var statearr_18553_20906 = state_18517;
(statearr_18553_20906[(1)] = cljs.core.first((state_18517[(4)])));

} else {
throw ex__17202__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17199__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20907 = state_18517;
state_18517 = G__20907;
continue;
} else {
return ret_value__17199__auto__;
}
break;
}
});
cljs$core$async$transduce_$_state_machine__17198__auto__ = function(state_18517){
switch(arguments.length){
case 0:
return cljs$core$async$transduce_$_state_machine__17198__auto____0.call(this);
case 1:
return cljs$core$async$transduce_$_state_machine__17198__auto____1.call(this,state_18517);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$transduce_$_state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$transduce_$_state_machine__17198__auto____0;
cljs$core$async$transduce_$_state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$transduce_$_state_machine__17198__auto____1;
return cljs$core$async$transduce_$_state_machine__17198__auto__;
})()
})();
var state__17515__auto__ = (function (){var statearr_18555 = f__17514__auto__();
(statearr_18555[(6)] = c__17513__auto__);

return statearr_18555;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17515__auto__);
}));

return c__17513__auto__;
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
var G__18560 = arguments.length;
switch (G__18560) {
case 2:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
var c__17513__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17514__auto__ = (function (){var switch__17196__auto__ = (function (state_18624){
var state_val_18626 = (state_18624[(1)]);
if((state_val_18626 === (7))){
var inst_18574 = (state_18624[(2)]);
var state_18624__$1 = state_18624;
var statearr_18631_20913 = state_18624__$1;
(statearr_18631_20913[(2)] = inst_18574);

(statearr_18631_20913[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18626 === (1))){
var inst_18566 = cljs.core.seq(coll);
var inst_18567 = inst_18566;
var state_18624__$1 = (function (){var statearr_18637 = state_18624;
(statearr_18637[(7)] = inst_18567);

return statearr_18637;
})();
var statearr_18639_20914 = state_18624__$1;
(statearr_18639_20914[(2)] = null);

(statearr_18639_20914[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18626 === (4))){
var inst_18567 = (state_18624[(7)]);
var inst_18572 = cljs.core.first(inst_18567);
var state_18624__$1 = state_18624;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18624__$1,(7),ch,inst_18572);
} else {
if((state_val_18626 === (13))){
var inst_18618 = (state_18624[(2)]);
var state_18624__$1 = state_18624;
var statearr_18649_20915 = state_18624__$1;
(statearr_18649_20915[(2)] = inst_18618);

(statearr_18649_20915[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18626 === (6))){
var inst_18577 = (state_18624[(2)]);
var state_18624__$1 = state_18624;
if(cljs.core.truth_(inst_18577)){
var statearr_18651_20918 = state_18624__$1;
(statearr_18651_20918[(1)] = (8));

} else {
var statearr_18652_20919 = state_18624__$1;
(statearr_18652_20919[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18626 === (3))){
var inst_18622 = (state_18624[(2)]);
var state_18624__$1 = state_18624;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18624__$1,inst_18622);
} else {
if((state_val_18626 === (12))){
var state_18624__$1 = state_18624;
var statearr_18664_20922 = state_18624__$1;
(statearr_18664_20922[(2)] = null);

(statearr_18664_20922[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18626 === (2))){
var inst_18567 = (state_18624[(7)]);
var state_18624__$1 = state_18624;
if(cljs.core.truth_(inst_18567)){
var statearr_18676_20923 = state_18624__$1;
(statearr_18676_20923[(1)] = (4));

} else {
var statearr_18677_20924 = state_18624__$1;
(statearr_18677_20924[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18626 === (11))){
var inst_18615 = cljs.core.async.close_BANG_(ch);
var state_18624__$1 = state_18624;
var statearr_18678_20925 = state_18624__$1;
(statearr_18678_20925[(2)] = inst_18615);

(statearr_18678_20925[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18626 === (9))){
var state_18624__$1 = state_18624;
if(cljs.core.truth_(close_QMARK_)){
var statearr_18690_20927 = state_18624__$1;
(statearr_18690_20927[(1)] = (11));

} else {
var statearr_18697_20928 = state_18624__$1;
(statearr_18697_20928[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18626 === (5))){
var inst_18567 = (state_18624[(7)]);
var state_18624__$1 = state_18624;
var statearr_18703_20931 = state_18624__$1;
(statearr_18703_20931[(2)] = inst_18567);

(statearr_18703_20931[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18626 === (10))){
var inst_18620 = (state_18624[(2)]);
var state_18624__$1 = state_18624;
var statearr_18717_20933 = state_18624__$1;
(statearr_18717_20933[(2)] = inst_18620);

(statearr_18717_20933[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18626 === (8))){
var inst_18567 = (state_18624[(7)]);
var inst_18604 = cljs.core.next(inst_18567);
var inst_18567__$1 = inst_18604;
var state_18624__$1 = (function (){var statearr_18729 = state_18624;
(statearr_18729[(7)] = inst_18567__$1);

return statearr_18729;
})();
var statearr_18730_20934 = state_18624__$1;
(statearr_18730_20934[(2)] = null);

(statearr_18730_20934[(1)] = (2));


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
var cljs$core$async$state_machine__17198__auto__ = null;
var cljs$core$async$state_machine__17198__auto____0 = (function (){
var statearr_18731 = [null,null,null,null,null,null,null,null];
(statearr_18731[(0)] = cljs$core$async$state_machine__17198__auto__);

(statearr_18731[(1)] = (1));

return statearr_18731;
});
var cljs$core$async$state_machine__17198__auto____1 = (function (state_18624){
while(true){
var ret_value__17199__auto__ = (function (){try{while(true){
var result__17200__auto__ = switch__17196__auto__(state_18624);
if(cljs.core.keyword_identical_QMARK_(result__17200__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17200__auto__;
}
break;
}
}catch (e18733){var ex__17202__auto__ = e18733;
var statearr_18735_20935 = state_18624;
(statearr_18735_20935[(2)] = ex__17202__auto__);


if(cljs.core.seq((state_18624[(4)]))){
var statearr_18738_20936 = state_18624;
(statearr_18738_20936[(1)] = cljs.core.first((state_18624[(4)])));

} else {
throw ex__17202__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17199__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20937 = state_18624;
state_18624 = G__20937;
continue;
} else {
return ret_value__17199__auto__;
}
break;
}
});
cljs$core$async$state_machine__17198__auto__ = function(state_18624){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__17198__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__17198__auto____1.call(this,state_18624);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__17198__auto____0;
cljs$core$async$state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__17198__auto____1;
return cljs$core$async$state_machine__17198__auto__;
})()
})();
var state__17515__auto__ = (function (){var statearr_18758 = f__17514__auto__();
(statearr_18758[(6)] = c__17513__auto__);

return statearr_18758;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17515__auto__);
}));

return c__17513__auto__;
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
var G__18792 = arguments.length;
switch (G__18792) {
case 2:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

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

var cljs$core$async$Mux$muxch_STAR_$dyn_20948 = (function (_){
var x__5498__auto__ = (((_ == null))?null:_);
var m__5499__auto__ = (cljs.core.async.muxch_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5499__auto__.call(null,_));
} else {
var m__5497__auto__ = (cljs.core.async.muxch_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5497__auto__.call(null,_));
} else {
throw cljs.core.missing_protocol("Mux.muxch*",_);
}
}
});
cljs.core.async.muxch_STAR_ = (function cljs$core$async$muxch_STAR_(_){
if((((!((_ == null)))) && ((!((_.cljs$core$async$Mux$muxch_STAR_$arity$1 == null)))))){
return _.cljs$core$async$Mux$muxch_STAR_$arity$1(_);
} else {
return cljs$core$async$Mux$muxch_STAR_$dyn_20948(_);
}
});


/**
 * @interface
 */
cljs.core.async.Mult = function(){};

var cljs$core$async$Mult$tap_STAR_$dyn_20952 = (function (m,ch,close_QMARK_){
var x__5498__auto__ = (((m == null))?null:m);
var m__5499__auto__ = (cljs.core.async.tap_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5499__auto__.call(null,m,ch,close_QMARK_));
} else {
var m__5497__auto__ = (cljs.core.async.tap_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5497__auto__.call(null,m,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Mult.tap*",m);
}
}
});
cljs.core.async.tap_STAR_ = (function cljs$core$async$tap_STAR_(m,ch,close_QMARK_){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$tap_STAR_$arity$3 == null)))))){
return m.cljs$core$async$Mult$tap_STAR_$arity$3(m,ch,close_QMARK_);
} else {
return cljs$core$async$Mult$tap_STAR_$dyn_20952(m,ch,close_QMARK_);
}
});

var cljs$core$async$Mult$untap_STAR_$dyn_20955 = (function (m,ch){
var x__5498__auto__ = (((m == null))?null:m);
var m__5499__auto__ = (cljs.core.async.untap_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5499__auto__.call(null,m,ch));
} else {
var m__5497__auto__ = (cljs.core.async.untap_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5497__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mult.untap*",m);
}
}
});
cljs.core.async.untap_STAR_ = (function cljs$core$async$untap_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mult$untap_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mult$untap_STAR_$dyn_20955(m,ch);
}
});

var cljs$core$async$Mult$untap_all_STAR_$dyn_20962 = (function (m){
var x__5498__auto__ = (((m == null))?null:m);
var m__5499__auto__ = (cljs.core.async.untap_all_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5499__auto__.call(null,m));
} else {
var m__5497__auto__ = (cljs.core.async.untap_all_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5497__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mult.untap-all*",m);
}
}
});
cljs.core.async.untap_all_STAR_ = (function cljs$core$async$untap_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mult$untap_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mult$untap_all_STAR_$dyn_20962(m);
}
});


/**
* @constructor
 * @implements {cljs.core.async.Mult}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async18842 = (function (ch,cs,meta18843){
this.ch = ch;
this.cs = cs;
this.meta18843 = meta18843;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async18842.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_18844,meta18843__$1){
var self__ = this;
var _18844__$1 = this;
return (new cljs.core.async.t_cljs$core$async18842(self__.ch,self__.cs,meta18843__$1));
}));

(cljs.core.async.t_cljs$core$async18842.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_18844){
var self__ = this;
var _18844__$1 = this;
return self__.meta18843;
}));

(cljs.core.async.t_cljs$core$async18842.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18842.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async18842.prototype.cljs$core$async$Mult$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18842.prototype.cljs$core$async$Mult$tap_STAR_$arity$3 = (function (_,ch__$1,close_QMARK_){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch__$1,close_QMARK_);

return null;
}));

(cljs.core.async.t_cljs$core$async18842.prototype.cljs$core$async$Mult$untap_STAR_$arity$2 = (function (_,ch__$1){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch__$1);

return null;
}));

(cljs.core.async.t_cljs$core$async18842.prototype.cljs$core$async$Mult$untap_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return null;
}));

(cljs.core.async.t_cljs$core$async18842.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"meta18843","meta18843",1615880884,null)], null);
}));

(cljs.core.async.t_cljs$core$async18842.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async18842.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async18842");

(cljs.core.async.t_cljs$core$async18842.cljs$lang$ctorPrWriter = (function (this__5434__auto__,writer__5435__auto__,opt__5436__auto__){
return cljs.core._write(writer__5435__auto__,"cljs.core.async/t_cljs$core$async18842");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async18842.
 */
cljs.core.async.__GT_t_cljs$core$async18842 = (function cljs$core$async$__GT_t_cljs$core$async18842(ch,cs,meta18843){
return (new cljs.core.async.t_cljs$core$async18842(ch,cs,meta18843));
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
var m = (new cljs.core.async.t_cljs$core$async18842(ch,cs,cljs.core.PersistentArrayMap.EMPTY));
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = (function (_){
if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,true);
} else {
return null;
}
});
var c__17513__auto___20980 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17514__auto__ = (function (){var switch__17196__auto__ = (function (state_19030){
var state_val_19031 = (state_19030[(1)]);
if((state_val_19031 === (7))){
var inst_19023 = (state_19030[(2)]);
var state_19030__$1 = state_19030;
var statearr_19035_20981 = state_19030__$1;
(statearr_19035_20981[(2)] = inst_19023);

(statearr_19035_20981[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (20))){
var inst_18903 = (state_19030[(7)]);
var inst_18915 = cljs.core.first(inst_18903);
var inst_18916 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_18915,(0),null);
var inst_18917 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_18915,(1),null);
var state_19030__$1 = (function (){var statearr_19044 = state_19030;
(statearr_19044[(8)] = inst_18916);

return statearr_19044;
})();
if(cljs.core.truth_(inst_18917)){
var statearr_19045_20985 = state_19030__$1;
(statearr_19045_20985[(1)] = (22));

} else {
var statearr_19046_20986 = state_19030__$1;
(statearr_19046_20986[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (27))){
var inst_18949 = (state_19030[(9)]);
var inst_18951 = (state_19030[(10)]);
var inst_18956 = (state_19030[(11)]);
var inst_18868 = (state_19030[(12)]);
var inst_18956__$1 = cljs.core._nth(inst_18949,inst_18951);
var inst_18957 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_18956__$1,inst_18868,done);
var state_19030__$1 = (function (){var statearr_19049 = state_19030;
(statearr_19049[(11)] = inst_18956__$1);

return statearr_19049;
})();
if(cljs.core.truth_(inst_18957)){
var statearr_19050_20987 = state_19030__$1;
(statearr_19050_20987[(1)] = (30));

} else {
var statearr_19051_20988 = state_19030__$1;
(statearr_19051_20988[(1)] = (31));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (1))){
var state_19030__$1 = state_19030;
var statearr_19052_20990 = state_19030__$1;
(statearr_19052_20990[(2)] = null);

(statearr_19052_20990[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (24))){
var inst_18903 = (state_19030[(7)]);
var inst_18926 = (state_19030[(2)]);
var inst_18927 = cljs.core.next(inst_18903);
var inst_18877 = inst_18927;
var inst_18878 = null;
var inst_18879 = (0);
var inst_18880 = (0);
var state_19030__$1 = (function (){var statearr_19054 = state_19030;
(statearr_19054[(13)] = inst_18926);

(statearr_19054[(14)] = inst_18877);

(statearr_19054[(15)] = inst_18878);

(statearr_19054[(16)] = inst_18879);

(statearr_19054[(17)] = inst_18880);

return statearr_19054;
})();
var statearr_19055_20992 = state_19030__$1;
(statearr_19055_20992[(2)] = null);

(statearr_19055_20992[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (39))){
var state_19030__$1 = state_19030;
var statearr_19059_20993 = state_19030__$1;
(statearr_19059_20993[(2)] = null);

(statearr_19059_20993[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (4))){
var inst_18868 = (state_19030[(12)]);
var inst_18868__$1 = (state_19030[(2)]);
var inst_18869 = (inst_18868__$1 == null);
var state_19030__$1 = (function (){var statearr_19060 = state_19030;
(statearr_19060[(12)] = inst_18868__$1);

return statearr_19060;
})();
if(cljs.core.truth_(inst_18869)){
var statearr_19061_21008 = state_19030__$1;
(statearr_19061_21008[(1)] = (5));

} else {
var statearr_19062_21012 = state_19030__$1;
(statearr_19062_21012[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (15))){
var inst_18880 = (state_19030[(17)]);
var inst_18877 = (state_19030[(14)]);
var inst_18878 = (state_19030[(15)]);
var inst_18879 = (state_19030[(16)]);
var inst_18897 = (state_19030[(2)]);
var inst_18898 = (inst_18880 + (1));
var tmp19056 = inst_18878;
var tmp19057 = inst_18879;
var tmp19058 = inst_18877;
var inst_18877__$1 = tmp19058;
var inst_18878__$1 = tmp19056;
var inst_18879__$1 = tmp19057;
var inst_18880__$1 = inst_18898;
var state_19030__$1 = (function (){var statearr_19067 = state_19030;
(statearr_19067[(18)] = inst_18897);

(statearr_19067[(14)] = inst_18877__$1);

(statearr_19067[(15)] = inst_18878__$1);

(statearr_19067[(16)] = inst_18879__$1);

(statearr_19067[(17)] = inst_18880__$1);

return statearr_19067;
})();
var statearr_19069_21019 = state_19030__$1;
(statearr_19069_21019[(2)] = null);

(statearr_19069_21019[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (21))){
var inst_18930 = (state_19030[(2)]);
var state_19030__$1 = state_19030;
var statearr_19073_21020 = state_19030__$1;
(statearr_19073_21020[(2)] = inst_18930);

(statearr_19073_21020[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (31))){
var inst_18956 = (state_19030[(11)]);
var inst_18974 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_18956);
var state_19030__$1 = state_19030;
var statearr_19074_21021 = state_19030__$1;
(statearr_19074_21021[(2)] = inst_18974);

(statearr_19074_21021[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (32))){
var inst_18951 = (state_19030[(10)]);
var inst_18948 = (state_19030[(19)]);
var inst_18949 = (state_19030[(9)]);
var inst_18950 = (state_19030[(20)]);
var inst_18976 = (state_19030[(2)]);
var inst_18977 = (inst_18951 + (1));
var tmp19070 = inst_18948;
var tmp19071 = inst_18950;
var tmp19072 = inst_18949;
var inst_18948__$1 = tmp19070;
var inst_18949__$1 = tmp19072;
var inst_18950__$1 = tmp19071;
var inst_18951__$1 = inst_18977;
var state_19030__$1 = (function (){var statearr_19075 = state_19030;
(statearr_19075[(21)] = inst_18976);

(statearr_19075[(19)] = inst_18948__$1);

(statearr_19075[(9)] = inst_18949__$1);

(statearr_19075[(20)] = inst_18950__$1);

(statearr_19075[(10)] = inst_18951__$1);

return statearr_19075;
})();
var statearr_19079_21046 = state_19030__$1;
(statearr_19079_21046[(2)] = null);

(statearr_19079_21046[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (40))){
var inst_18989 = (state_19030[(22)]);
var inst_18995 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_18989);
var state_19030__$1 = state_19030;
var statearr_19080_21050 = state_19030__$1;
(statearr_19080_21050[(2)] = inst_18995);

(statearr_19080_21050[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (33))){
var inst_18980 = (state_19030[(23)]);
var inst_18982 = cljs.core.chunked_seq_QMARK_(inst_18980);
var state_19030__$1 = state_19030;
if(inst_18982){
var statearr_19081_21051 = state_19030__$1;
(statearr_19081_21051[(1)] = (36));

} else {
var statearr_19082_21052 = state_19030__$1;
(statearr_19082_21052[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (13))){
var inst_18891 = (state_19030[(24)]);
var inst_18894 = cljs.core.async.close_BANG_(inst_18891);
var state_19030__$1 = state_19030;
var statearr_19083_21055 = state_19030__$1;
(statearr_19083_21055[(2)] = inst_18894);

(statearr_19083_21055[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (22))){
var inst_18916 = (state_19030[(8)]);
var inst_18923 = cljs.core.async.close_BANG_(inst_18916);
var state_19030__$1 = state_19030;
var statearr_19084_21056 = state_19030__$1;
(statearr_19084_21056[(2)] = inst_18923);

(statearr_19084_21056[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (36))){
var inst_18980 = (state_19030[(23)]);
var inst_18984 = cljs.core.chunk_first(inst_18980);
var inst_18985 = cljs.core.chunk_rest(inst_18980);
var inst_18986 = cljs.core.count(inst_18984);
var inst_18948 = inst_18985;
var inst_18949 = inst_18984;
var inst_18950 = inst_18986;
var inst_18951 = (0);
var state_19030__$1 = (function (){var statearr_19086 = state_19030;
(statearr_19086[(19)] = inst_18948);

(statearr_19086[(9)] = inst_18949);

(statearr_19086[(20)] = inst_18950);

(statearr_19086[(10)] = inst_18951);

return statearr_19086;
})();
var statearr_19088_21058 = state_19030__$1;
(statearr_19088_21058[(2)] = null);

(statearr_19088_21058[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (41))){
var inst_18980 = (state_19030[(23)]);
var inst_18998 = (state_19030[(2)]);
var inst_18999 = cljs.core.next(inst_18980);
var inst_18948 = inst_18999;
var inst_18949 = null;
var inst_18950 = (0);
var inst_18951 = (0);
var state_19030__$1 = (function (){var statearr_19091 = state_19030;
(statearr_19091[(25)] = inst_18998);

(statearr_19091[(19)] = inst_18948);

(statearr_19091[(9)] = inst_18949);

(statearr_19091[(20)] = inst_18950);

(statearr_19091[(10)] = inst_18951);

return statearr_19091;
})();
var statearr_19092_21059 = state_19030__$1;
(statearr_19092_21059[(2)] = null);

(statearr_19092_21059[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (43))){
var state_19030__$1 = state_19030;
var statearr_19093_21060 = state_19030__$1;
(statearr_19093_21060[(2)] = null);

(statearr_19093_21060[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (29))){
var inst_19011 = (state_19030[(2)]);
var state_19030__$1 = state_19030;
var statearr_19094_21064 = state_19030__$1;
(statearr_19094_21064[(2)] = inst_19011);

(statearr_19094_21064[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (44))){
var inst_19020 = (state_19030[(2)]);
var state_19030__$1 = (function (){var statearr_19096 = state_19030;
(statearr_19096[(26)] = inst_19020);

return statearr_19096;
})();
var statearr_19100_21069 = state_19030__$1;
(statearr_19100_21069[(2)] = null);

(statearr_19100_21069[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (6))){
var inst_18940 = (state_19030[(27)]);
var inst_18939 = cljs.core.deref(cs);
var inst_18940__$1 = cljs.core.keys(inst_18939);
var inst_18941 = cljs.core.count(inst_18940__$1);
var inst_18942 = cljs.core.reset_BANG_(dctr,inst_18941);
var inst_18947 = cljs.core.seq(inst_18940__$1);
var inst_18948 = inst_18947;
var inst_18949 = null;
var inst_18950 = (0);
var inst_18951 = (0);
var state_19030__$1 = (function (){var statearr_19105 = state_19030;
(statearr_19105[(27)] = inst_18940__$1);

(statearr_19105[(28)] = inst_18942);

(statearr_19105[(19)] = inst_18948);

(statearr_19105[(9)] = inst_18949);

(statearr_19105[(20)] = inst_18950);

(statearr_19105[(10)] = inst_18951);

return statearr_19105;
})();
var statearr_19106_21070 = state_19030__$1;
(statearr_19106_21070[(2)] = null);

(statearr_19106_21070[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (28))){
var inst_18948 = (state_19030[(19)]);
var inst_18980 = (state_19030[(23)]);
var inst_18980__$1 = cljs.core.seq(inst_18948);
var state_19030__$1 = (function (){var statearr_19107 = state_19030;
(statearr_19107[(23)] = inst_18980__$1);

return statearr_19107;
})();
if(inst_18980__$1){
var statearr_19108_21071 = state_19030__$1;
(statearr_19108_21071[(1)] = (33));

} else {
var statearr_19109_21072 = state_19030__$1;
(statearr_19109_21072[(1)] = (34));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (25))){
var inst_18951 = (state_19030[(10)]);
var inst_18950 = (state_19030[(20)]);
var inst_18953 = (inst_18951 < inst_18950);
var inst_18954 = inst_18953;
var state_19030__$1 = state_19030;
if(cljs.core.truth_(inst_18954)){
var statearr_19110_21073 = state_19030__$1;
(statearr_19110_21073[(1)] = (27));

} else {
var statearr_19113_21074 = state_19030__$1;
(statearr_19113_21074[(1)] = (28));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (34))){
var state_19030__$1 = state_19030;
var statearr_19119_21075 = state_19030__$1;
(statearr_19119_21075[(2)] = null);

(statearr_19119_21075[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (17))){
var state_19030__$1 = state_19030;
var statearr_19120_21076 = state_19030__$1;
(statearr_19120_21076[(2)] = null);

(statearr_19120_21076[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (3))){
var inst_19025 = (state_19030[(2)]);
var state_19030__$1 = state_19030;
return cljs.core.async.impl.ioc_helpers.return_chan(state_19030__$1,inst_19025);
} else {
if((state_val_19031 === (12))){
var inst_18935 = (state_19030[(2)]);
var state_19030__$1 = state_19030;
var statearr_19121_21077 = state_19030__$1;
(statearr_19121_21077[(2)] = inst_18935);

(statearr_19121_21077[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (2))){
var state_19030__$1 = state_19030;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_19030__$1,(4),ch);
} else {
if((state_val_19031 === (23))){
var state_19030__$1 = state_19030;
var statearr_19122_21078 = state_19030__$1;
(statearr_19122_21078[(2)] = null);

(statearr_19122_21078[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (35))){
var inst_19005 = (state_19030[(2)]);
var state_19030__$1 = state_19030;
var statearr_19124_21079 = state_19030__$1;
(statearr_19124_21079[(2)] = inst_19005);

(statearr_19124_21079[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (19))){
var inst_18903 = (state_19030[(7)]);
var inst_18907 = cljs.core.chunk_first(inst_18903);
var inst_18908 = cljs.core.chunk_rest(inst_18903);
var inst_18909 = cljs.core.count(inst_18907);
var inst_18877 = inst_18908;
var inst_18878 = inst_18907;
var inst_18879 = inst_18909;
var inst_18880 = (0);
var state_19030__$1 = (function (){var statearr_19125 = state_19030;
(statearr_19125[(14)] = inst_18877);

(statearr_19125[(15)] = inst_18878);

(statearr_19125[(16)] = inst_18879);

(statearr_19125[(17)] = inst_18880);

return statearr_19125;
})();
var statearr_19128_21080 = state_19030__$1;
(statearr_19128_21080[(2)] = null);

(statearr_19128_21080[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (11))){
var inst_18877 = (state_19030[(14)]);
var inst_18903 = (state_19030[(7)]);
var inst_18903__$1 = cljs.core.seq(inst_18877);
var state_19030__$1 = (function (){var statearr_19129 = state_19030;
(statearr_19129[(7)] = inst_18903__$1);

return statearr_19129;
})();
if(inst_18903__$1){
var statearr_19130_21081 = state_19030__$1;
(statearr_19130_21081[(1)] = (16));

} else {
var statearr_19131_21082 = state_19030__$1;
(statearr_19131_21082[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (9))){
var inst_18937 = (state_19030[(2)]);
var state_19030__$1 = state_19030;
var statearr_19132_21083 = state_19030__$1;
(statearr_19132_21083[(2)] = inst_18937);

(statearr_19132_21083[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (5))){
var inst_18875 = cljs.core.deref(cs);
var inst_18876 = cljs.core.seq(inst_18875);
var inst_18877 = inst_18876;
var inst_18878 = null;
var inst_18879 = (0);
var inst_18880 = (0);
var state_19030__$1 = (function (){var statearr_19137 = state_19030;
(statearr_19137[(14)] = inst_18877);

(statearr_19137[(15)] = inst_18878);

(statearr_19137[(16)] = inst_18879);

(statearr_19137[(17)] = inst_18880);

return statearr_19137;
})();
var statearr_19138_21084 = state_19030__$1;
(statearr_19138_21084[(2)] = null);

(statearr_19138_21084[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (14))){
var state_19030__$1 = state_19030;
var statearr_19139_21085 = state_19030__$1;
(statearr_19139_21085[(2)] = null);

(statearr_19139_21085[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (45))){
var inst_19017 = (state_19030[(2)]);
var state_19030__$1 = state_19030;
var statearr_19141_21088 = state_19030__$1;
(statearr_19141_21088[(2)] = inst_19017);

(statearr_19141_21088[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (26))){
var inst_18940 = (state_19030[(27)]);
var inst_19013 = (state_19030[(2)]);
var inst_19014 = cljs.core.seq(inst_18940);
var state_19030__$1 = (function (){var statearr_19142 = state_19030;
(statearr_19142[(29)] = inst_19013);

return statearr_19142;
})();
if(inst_19014){
var statearr_19143_21091 = state_19030__$1;
(statearr_19143_21091[(1)] = (42));

} else {
var statearr_19144_21092 = state_19030__$1;
(statearr_19144_21092[(1)] = (43));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (16))){
var inst_18903 = (state_19030[(7)]);
var inst_18905 = cljs.core.chunked_seq_QMARK_(inst_18903);
var state_19030__$1 = state_19030;
if(inst_18905){
var statearr_19145_21093 = state_19030__$1;
(statearr_19145_21093[(1)] = (19));

} else {
var statearr_19146_21094 = state_19030__$1;
(statearr_19146_21094[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (38))){
var inst_19002 = (state_19030[(2)]);
var state_19030__$1 = state_19030;
var statearr_19147_21095 = state_19030__$1;
(statearr_19147_21095[(2)] = inst_19002);

(statearr_19147_21095[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (30))){
var state_19030__$1 = state_19030;
var statearr_19148_21096 = state_19030__$1;
(statearr_19148_21096[(2)] = null);

(statearr_19148_21096[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (10))){
var inst_18878 = (state_19030[(15)]);
var inst_18880 = (state_19030[(17)]);
var inst_18890 = cljs.core._nth(inst_18878,inst_18880);
var inst_18891 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_18890,(0),null);
var inst_18892 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_18890,(1),null);
var state_19030__$1 = (function (){var statearr_19149 = state_19030;
(statearr_19149[(24)] = inst_18891);

return statearr_19149;
})();
if(cljs.core.truth_(inst_18892)){
var statearr_19151_21097 = state_19030__$1;
(statearr_19151_21097[(1)] = (13));

} else {
var statearr_19152_21098 = state_19030__$1;
(statearr_19152_21098[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (18))){
var inst_18933 = (state_19030[(2)]);
var state_19030__$1 = state_19030;
var statearr_19154_21099 = state_19030__$1;
(statearr_19154_21099[(2)] = inst_18933);

(statearr_19154_21099[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (42))){
var state_19030__$1 = state_19030;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_19030__$1,(45),dchan);
} else {
if((state_val_19031 === (37))){
var inst_18980 = (state_19030[(23)]);
var inst_18989 = (state_19030[(22)]);
var inst_18868 = (state_19030[(12)]);
var inst_18989__$1 = cljs.core.first(inst_18980);
var inst_18990 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_18989__$1,inst_18868,done);
var state_19030__$1 = (function (){var statearr_19158 = state_19030;
(statearr_19158[(22)] = inst_18989__$1);

return statearr_19158;
})();
if(cljs.core.truth_(inst_18990)){
var statearr_19162_21109 = state_19030__$1;
(statearr_19162_21109[(1)] = (39));

} else {
var statearr_19163_21110 = state_19030__$1;
(statearr_19163_21110[(1)] = (40));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19031 === (8))){
var inst_18880 = (state_19030[(17)]);
var inst_18879 = (state_19030[(16)]);
var inst_18884 = (inst_18880 < inst_18879);
var inst_18885 = inst_18884;
var state_19030__$1 = state_19030;
if(cljs.core.truth_(inst_18885)){
var statearr_19164_21114 = state_19030__$1;
(statearr_19164_21114[(1)] = (10));

} else {
var statearr_19165_21115 = state_19030__$1;
(statearr_19165_21115[(1)] = (11));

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
var cljs$core$async$mult_$_state_machine__17198__auto__ = null;
var cljs$core$async$mult_$_state_machine__17198__auto____0 = (function (){
var statearr_19172 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_19172[(0)] = cljs$core$async$mult_$_state_machine__17198__auto__);

(statearr_19172[(1)] = (1));

return statearr_19172;
});
var cljs$core$async$mult_$_state_machine__17198__auto____1 = (function (state_19030){
while(true){
var ret_value__17199__auto__ = (function (){try{while(true){
var result__17200__auto__ = switch__17196__auto__(state_19030);
if(cljs.core.keyword_identical_QMARK_(result__17200__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17200__auto__;
}
break;
}
}catch (e19173){var ex__17202__auto__ = e19173;
var statearr_19174_21116 = state_19030;
(statearr_19174_21116[(2)] = ex__17202__auto__);


if(cljs.core.seq((state_19030[(4)]))){
var statearr_19175_21117 = state_19030;
(statearr_19175_21117[(1)] = cljs.core.first((state_19030[(4)])));

} else {
throw ex__17202__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17199__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__21118 = state_19030;
state_19030 = G__21118;
continue;
} else {
return ret_value__17199__auto__;
}
break;
}
});
cljs$core$async$mult_$_state_machine__17198__auto__ = function(state_19030){
switch(arguments.length){
case 0:
return cljs$core$async$mult_$_state_machine__17198__auto____0.call(this);
case 1:
return cljs$core$async$mult_$_state_machine__17198__auto____1.call(this,state_19030);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mult_$_state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mult_$_state_machine__17198__auto____0;
cljs$core$async$mult_$_state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mult_$_state_machine__17198__auto____1;
return cljs$core$async$mult_$_state_machine__17198__auto__;
})()
})();
var state__17515__auto__ = (function (){var statearr_19176 = f__17514__auto__();
(statearr_19176[(6)] = c__17513__auto___20980);

return statearr_19176;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17515__auto__);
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
var G__19178 = arguments.length;
switch (G__19178) {
case 2:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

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

var cljs$core$async$Mix$admix_STAR_$dyn_21122 = (function (m,ch){
var x__5498__auto__ = (((m == null))?null:m);
var m__5499__auto__ = (cljs.core.async.admix_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5499__auto__.call(null,m,ch));
} else {
var m__5497__auto__ = (cljs.core.async.admix_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5497__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.admix*",m);
}
}
});
cljs.core.async.admix_STAR_ = (function cljs$core$async$admix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$admix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$admix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$admix_STAR_$dyn_21122(m,ch);
}
});

var cljs$core$async$Mix$unmix_STAR_$dyn_21123 = (function (m,ch){
var x__5498__auto__ = (((m == null))?null:m);
var m__5499__auto__ = (cljs.core.async.unmix_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5499__auto__.call(null,m,ch));
} else {
var m__5497__auto__ = (cljs.core.async.unmix_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5497__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.unmix*",m);
}
}
});
cljs.core.async.unmix_STAR_ = (function cljs$core$async$unmix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$unmix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$unmix_STAR_$dyn_21123(m,ch);
}
});

var cljs$core$async$Mix$unmix_all_STAR_$dyn_21126 = (function (m){
var x__5498__auto__ = (((m == null))?null:m);
var m__5499__auto__ = (cljs.core.async.unmix_all_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5499__auto__.call(null,m));
} else {
var m__5497__auto__ = (cljs.core.async.unmix_all_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5497__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mix.unmix-all*",m);
}
}
});
cljs.core.async.unmix_all_STAR_ = (function cljs$core$async$unmix_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mix$unmix_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mix$unmix_all_STAR_$dyn_21126(m);
}
});

var cljs$core$async$Mix$toggle_STAR_$dyn_21133 = (function (m,state_map){
var x__5498__auto__ = (((m == null))?null:m);
var m__5499__auto__ = (cljs.core.async.toggle_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5499__auto__.call(null,m,state_map));
} else {
var m__5497__auto__ = (cljs.core.async.toggle_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5497__auto__.call(null,m,state_map));
} else {
throw cljs.core.missing_protocol("Mix.toggle*",m);
}
}
});
cljs.core.async.toggle_STAR_ = (function cljs$core$async$toggle_STAR_(m,state_map){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$toggle_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$toggle_STAR_$arity$2(m,state_map);
} else {
return cljs$core$async$Mix$toggle_STAR_$dyn_21133(m,state_map);
}
});

var cljs$core$async$Mix$solo_mode_STAR_$dyn_21141 = (function (m,mode){
var x__5498__auto__ = (((m == null))?null:m);
var m__5499__auto__ = (cljs.core.async.solo_mode_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5499__auto__.call(null,m,mode));
} else {
var m__5497__auto__ = (cljs.core.async.solo_mode_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5497__auto__.call(null,m,mode));
} else {
throw cljs.core.missing_protocol("Mix.solo-mode*",m);
}
}
});
cljs.core.async.solo_mode_STAR_ = (function cljs$core$async$solo_mode_STAR_(m,mode){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$solo_mode_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$solo_mode_STAR_$arity$2(m,mode);
} else {
return cljs$core$async$Mix$solo_mode_STAR_$dyn_21141(m,mode);
}
});

cljs.core.async.ioc_alts_BANG_ = (function cljs$core$async$ioc_alts_BANG_(var_args){
var args__5882__auto__ = [];
var len__5876__auto___21145 = arguments.length;
var i__5877__auto___21146 = (0);
while(true){
if((i__5877__auto___21146 < len__5876__auto___21145)){
args__5882__auto__.push((arguments[i__5877__auto___21146]));

var G__21147 = (i__5877__auto___21146 + (1));
i__5877__auto___21146 = G__21147;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((3) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((3)),(0),null)):null);
return cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5883__auto__);
});

(cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (state,cont_block,ports,p__19212){
var map__19213 = p__19212;
var map__19213__$1 = cljs.core.__destructure_map(map__19213);
var opts = map__19213__$1;
var statearr_19214_21148 = state;
(statearr_19214_21148[(1)] = cont_block);


var temp__5825__auto__ = cljs.core.async.do_alts((function (val){
var statearr_19215_21149 = state;
(statearr_19215_21149[(2)] = val);


return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state);
}),ports,opts);
if(cljs.core.truth_(temp__5825__auto__)){
var cb = temp__5825__auto__;
var statearr_19216_21151 = state;
(statearr_19216_21151[(2)] = cljs.core.deref(cb));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}));

(cljs.core.async.ioc_alts_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(cljs.core.async.ioc_alts_BANG_.cljs$lang$applyTo = (function (seq19204){
var G__19205 = cljs.core.first(seq19204);
var seq19204__$1 = cljs.core.next(seq19204);
var G__19206 = cljs.core.first(seq19204__$1);
var seq19204__$2 = cljs.core.next(seq19204__$1);
var G__19207 = cljs.core.first(seq19204__$2);
var seq19204__$3 = cljs.core.next(seq19204__$2);
var self__5861__auto__ = this;
return self__5861__auto__.cljs$core$IFn$_invoke$arity$variadic(G__19205,G__19206,G__19207,seq19204__$3);
}));


/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mix}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async19219 = (function (change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta19220){
this.change = change;
this.solo_mode = solo_mode;
this.pick = pick;
this.cs = cs;
this.calc_state = calc_state;
this.out = out;
this.changed = changed;
this.solo_modes = solo_modes;
this.attrs = attrs;
this.meta19220 = meta19220;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async19219.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_19221,meta19220__$1){
var self__ = this;
var _19221__$1 = this;
return (new cljs.core.async.t_cljs$core$async19219(self__.change,self__.solo_mode,self__.pick,self__.cs,self__.calc_state,self__.out,self__.changed,self__.solo_modes,self__.attrs,meta19220__$1));
}));

(cljs.core.async.t_cljs$core$async19219.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_19221){
var self__ = this;
var _19221__$1 = this;
return self__.meta19220;
}));

(cljs.core.async.t_cljs$core$async19219.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19219.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.out;
}));

(cljs.core.async.t_cljs$core$async19219.prototype.cljs$core$async$Mix$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19219.prototype.cljs$core$async$Mix$admix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async19219.prototype.cljs$core$async$Mix$unmix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async19219.prototype.cljs$core$async$Mix$unmix_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async19219.prototype.cljs$core$async$Mix$toggle_STAR_$arity$2 = (function (_,state_map){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.merge_with,cljs.core.merge),state_map);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async19219.prototype.cljs$core$async$Mix$solo_mode_STAR_$arity$2 = (function (_,mode){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.solo_modes.cljs$core$IFn$_invoke$arity$1 ? self__.solo_modes.cljs$core$IFn$_invoke$arity$1(mode) : self__.solo_modes.call(null,mode)))){
} else {
throw (new Error((""+"Assert failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((""+"mode must be one of: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.solo_modes)))+"\n"+"(solo-modes mode)")));
}

cljs.core.reset_BANG_(self__.solo_mode,mode);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async19219.getBasis = (function (){
return new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"change","change",477485025,null),new cljs.core.Symbol(null,"solo-mode","solo-mode",2031788074,null),new cljs.core.Symbol(null,"pick","pick",1300068175,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"calc-state","calc-state",-349968968,null),new cljs.core.Symbol(null,"out","out",729986010,null),new cljs.core.Symbol(null,"changed","changed",-2083710852,null),new cljs.core.Symbol(null,"solo-modes","solo-modes",882180540,null),new cljs.core.Symbol(null,"attrs","attrs",-450137186,null),new cljs.core.Symbol(null,"meta19220","meta19220",471899748,null)], null);
}));

(cljs.core.async.t_cljs$core$async19219.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async19219.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async19219");

(cljs.core.async.t_cljs$core$async19219.cljs$lang$ctorPrWriter = (function (this__5434__auto__,writer__5435__auto__,opt__5436__auto__){
return cljs.core._write(writer__5435__auto__,"cljs.core.async/t_cljs$core$async19219");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async19219.
 */
cljs.core.async.__GT_t_cljs$core$async19219 = (function cljs$core$async$__GT_t_cljs$core$async19219(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta19220){
return (new cljs.core.async.t_cljs$core$async19219(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta19220));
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
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"solos","solos",1441458643),solos,new cljs.core.Keyword(null,"mutes","mutes",1068806309),pick(new cljs.core.Keyword(null,"mute","mute",1151223646),chs),new cljs.core.Keyword(null,"reads","reads",-1215067361),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"pause","pause",-2095325672))) && (cljs.core.seq(solos))))?cljs.core.vec(solos):cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(pauses,cljs.core.keys(chs)))),change)], null);
});
var m = (new cljs.core.async.t_cljs$core$async19219(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,cljs.core.PersistentArrayMap.EMPTY));
var c__17513__auto___21175 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17514__auto__ = (function (){var switch__17196__auto__ = (function (state_19314){
var state_val_19316 = (state_19314[(1)]);
if((state_val_19316 === (7))){
var inst_19267 = (state_19314[(2)]);
var state_19314__$1 = state_19314;
if(cljs.core.truth_(inst_19267)){
var statearr_19323_21183 = state_19314__$1;
(statearr_19323_21183[(1)] = (8));

} else {
var statearr_19325_21187 = state_19314__$1;
(statearr_19325_21187[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19316 === (20))){
var inst_19257 = (state_19314[(7)]);
var state_19314__$1 = state_19314;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19314__$1,(23),out,inst_19257);
} else {
if((state_val_19316 === (1))){
var inst_19237 = calc_state();
var inst_19238 = cljs.core.__destructure_map(inst_19237);
var inst_19239 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_19238,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_19240 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_19238,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_19243 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_19238,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var inst_19244 = inst_19237;
var state_19314__$1 = (function (){var statearr_19331 = state_19314;
(statearr_19331[(8)] = inst_19239);

(statearr_19331[(9)] = inst_19240);

(statearr_19331[(10)] = inst_19243);

(statearr_19331[(11)] = inst_19244);

return statearr_19331;
})();
var statearr_19333_21191 = state_19314__$1;
(statearr_19333_21191[(2)] = null);

(statearr_19333_21191[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19316 === (24))){
var inst_19248 = (state_19314[(12)]);
var inst_19244 = inst_19248;
var state_19314__$1 = (function (){var statearr_19334 = state_19314;
(statearr_19334[(11)] = inst_19244);

return statearr_19334;
})();
var statearr_19335_21195 = state_19314__$1;
(statearr_19335_21195[(2)] = null);

(statearr_19335_21195[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19316 === (4))){
var inst_19257 = (state_19314[(7)]);
var inst_19261 = (state_19314[(13)]);
var inst_19256 = (state_19314[(2)]);
var inst_19257__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_19256,(0),null);
var inst_19258 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_19256,(1),null);
var inst_19261__$1 = (inst_19257__$1 == null);
var state_19314__$1 = (function (){var statearr_19339 = state_19314;
(statearr_19339[(7)] = inst_19257__$1);

(statearr_19339[(14)] = inst_19258);

(statearr_19339[(13)] = inst_19261__$1);

return statearr_19339;
})();
if(cljs.core.truth_(inst_19261__$1)){
var statearr_19340_21206 = state_19314__$1;
(statearr_19340_21206[(1)] = (5));

} else {
var statearr_19341_21211 = state_19314__$1;
(statearr_19341_21211[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19316 === (15))){
var inst_19249 = (state_19314[(15)]);
var inst_19284 = (state_19314[(16)]);
var inst_19284__$1 = cljs.core.empty_QMARK_(inst_19249);
var state_19314__$1 = (function (){var statearr_19342 = state_19314;
(statearr_19342[(16)] = inst_19284__$1);

return statearr_19342;
})();
if(inst_19284__$1){
var statearr_19343_21212 = state_19314__$1;
(statearr_19343_21212[(1)] = (17));

} else {
var statearr_19344_21213 = state_19314__$1;
(statearr_19344_21213[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19316 === (21))){
var inst_19248 = (state_19314[(12)]);
var inst_19244 = inst_19248;
var state_19314__$1 = (function (){var statearr_19348 = state_19314;
(statearr_19348[(11)] = inst_19244);

return statearr_19348;
})();
var statearr_19350_21217 = state_19314__$1;
(statearr_19350_21217[(2)] = null);

(statearr_19350_21217[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19316 === (13))){
var inst_19274 = (state_19314[(2)]);
var inst_19275 = calc_state();
var inst_19244 = inst_19275;
var state_19314__$1 = (function (){var statearr_19351 = state_19314;
(statearr_19351[(17)] = inst_19274);

(statearr_19351[(11)] = inst_19244);

return statearr_19351;
})();
var statearr_19352_21218 = state_19314__$1;
(statearr_19352_21218[(2)] = null);

(statearr_19352_21218[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19316 === (22))){
var inst_19304 = (state_19314[(2)]);
var state_19314__$1 = state_19314;
var statearr_19355_21219 = state_19314__$1;
(statearr_19355_21219[(2)] = inst_19304);

(statearr_19355_21219[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19316 === (6))){
var inst_19258 = (state_19314[(14)]);
var inst_19265 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_19258,change);
var state_19314__$1 = state_19314;
var statearr_19357_21221 = state_19314__$1;
(statearr_19357_21221[(2)] = inst_19265);

(statearr_19357_21221[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19316 === (25))){
var state_19314__$1 = state_19314;
var statearr_19358_21222 = state_19314__$1;
(statearr_19358_21222[(2)] = null);

(statearr_19358_21222[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19316 === (17))){
var inst_19250 = (state_19314[(18)]);
var inst_19258 = (state_19314[(14)]);
var inst_19286 = (inst_19250.cljs$core$IFn$_invoke$arity$1 ? inst_19250.cljs$core$IFn$_invoke$arity$1(inst_19258) : inst_19250.call(null,inst_19258));
var inst_19287 = cljs.core.not(inst_19286);
var state_19314__$1 = state_19314;
var statearr_19359_21223 = state_19314__$1;
(statearr_19359_21223[(2)] = inst_19287);

(statearr_19359_21223[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19316 === (3))){
var inst_19308 = (state_19314[(2)]);
var state_19314__$1 = state_19314;
return cljs.core.async.impl.ioc_helpers.return_chan(state_19314__$1,inst_19308);
} else {
if((state_val_19316 === (12))){
var state_19314__$1 = state_19314;
var statearr_19366_21224 = state_19314__$1;
(statearr_19366_21224[(2)] = null);

(statearr_19366_21224[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19316 === (2))){
var inst_19244 = (state_19314[(11)]);
var inst_19248 = (state_19314[(12)]);
var inst_19248__$1 = cljs.core.__destructure_map(inst_19244);
var inst_19249 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_19248__$1,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_19250 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_19248__$1,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_19251 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_19248__$1,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var state_19314__$1 = (function (){var statearr_19367 = state_19314;
(statearr_19367[(12)] = inst_19248__$1);

(statearr_19367[(15)] = inst_19249);

(statearr_19367[(18)] = inst_19250);

return statearr_19367;
})();
return cljs.core.async.ioc_alts_BANG_(state_19314__$1,(4),inst_19251);
} else {
if((state_val_19316 === (23))){
var inst_19295 = (state_19314[(2)]);
var state_19314__$1 = state_19314;
if(cljs.core.truth_(inst_19295)){
var statearr_19368_21225 = state_19314__$1;
(statearr_19368_21225[(1)] = (24));

} else {
var statearr_19369_21226 = state_19314__$1;
(statearr_19369_21226[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19316 === (19))){
var inst_19290 = (state_19314[(2)]);
var state_19314__$1 = state_19314;
var statearr_19370_21227 = state_19314__$1;
(statearr_19370_21227[(2)] = inst_19290);

(statearr_19370_21227[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19316 === (11))){
var inst_19258 = (state_19314[(14)]);
var inst_19271 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(cs,cljs.core.dissoc,inst_19258);
var state_19314__$1 = state_19314;
var statearr_19373_21228 = state_19314__$1;
(statearr_19373_21228[(2)] = inst_19271);

(statearr_19373_21228[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19316 === (9))){
var inst_19249 = (state_19314[(15)]);
var inst_19258 = (state_19314[(14)]);
var inst_19280 = (state_19314[(19)]);
var inst_19280__$1 = (inst_19249.cljs$core$IFn$_invoke$arity$1 ? inst_19249.cljs$core$IFn$_invoke$arity$1(inst_19258) : inst_19249.call(null,inst_19258));
var state_19314__$1 = (function (){var statearr_19375 = state_19314;
(statearr_19375[(19)] = inst_19280__$1);

return statearr_19375;
})();
if(cljs.core.truth_(inst_19280__$1)){
var statearr_19376_21229 = state_19314__$1;
(statearr_19376_21229[(1)] = (14));

} else {
var statearr_19377_21230 = state_19314__$1;
(statearr_19377_21230[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19316 === (5))){
var inst_19261 = (state_19314[(13)]);
var state_19314__$1 = state_19314;
var statearr_19383_21231 = state_19314__$1;
(statearr_19383_21231[(2)] = inst_19261);

(statearr_19383_21231[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19316 === (14))){
var inst_19280 = (state_19314[(19)]);
var state_19314__$1 = state_19314;
var statearr_19386_21232 = state_19314__$1;
(statearr_19386_21232[(2)] = inst_19280);

(statearr_19386_21232[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19316 === (26))){
var inst_19300 = (state_19314[(2)]);
var state_19314__$1 = state_19314;
var statearr_19388_21233 = state_19314__$1;
(statearr_19388_21233[(2)] = inst_19300);

(statearr_19388_21233[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19316 === (16))){
var inst_19292 = (state_19314[(2)]);
var state_19314__$1 = state_19314;
if(cljs.core.truth_(inst_19292)){
var statearr_19389_21234 = state_19314__$1;
(statearr_19389_21234[(1)] = (20));

} else {
var statearr_19390_21235 = state_19314__$1;
(statearr_19390_21235[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19316 === (10))){
var inst_19306 = (state_19314[(2)]);
var state_19314__$1 = state_19314;
var statearr_19392_21236 = state_19314__$1;
(statearr_19392_21236[(2)] = inst_19306);

(statearr_19392_21236[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19316 === (18))){
var inst_19284 = (state_19314[(16)]);
var state_19314__$1 = state_19314;
var statearr_19393_21237 = state_19314__$1;
(statearr_19393_21237[(2)] = inst_19284);

(statearr_19393_21237[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19316 === (8))){
var inst_19257 = (state_19314[(7)]);
var inst_19269 = (inst_19257 == null);
var state_19314__$1 = state_19314;
if(cljs.core.truth_(inst_19269)){
var statearr_19399_21238 = state_19314__$1;
(statearr_19399_21238[(1)] = (11));

} else {
var statearr_19400_21239 = state_19314__$1;
(statearr_19400_21239[(1)] = (12));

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
var cljs$core$async$mix_$_state_machine__17198__auto__ = null;
var cljs$core$async$mix_$_state_machine__17198__auto____0 = (function (){
var statearr_19401 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_19401[(0)] = cljs$core$async$mix_$_state_machine__17198__auto__);

(statearr_19401[(1)] = (1));

return statearr_19401;
});
var cljs$core$async$mix_$_state_machine__17198__auto____1 = (function (state_19314){
while(true){
var ret_value__17199__auto__ = (function (){try{while(true){
var result__17200__auto__ = switch__17196__auto__(state_19314);
if(cljs.core.keyword_identical_QMARK_(result__17200__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17200__auto__;
}
break;
}
}catch (e19405){var ex__17202__auto__ = e19405;
var statearr_19407_21246 = state_19314;
(statearr_19407_21246[(2)] = ex__17202__auto__);


if(cljs.core.seq((state_19314[(4)]))){
var statearr_19408_21250 = state_19314;
(statearr_19408_21250[(1)] = cljs.core.first((state_19314[(4)])));

} else {
throw ex__17202__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17199__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__21252 = state_19314;
state_19314 = G__21252;
continue;
} else {
return ret_value__17199__auto__;
}
break;
}
});
cljs$core$async$mix_$_state_machine__17198__auto__ = function(state_19314){
switch(arguments.length){
case 0:
return cljs$core$async$mix_$_state_machine__17198__auto____0.call(this);
case 1:
return cljs$core$async$mix_$_state_machine__17198__auto____1.call(this,state_19314);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mix_$_state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mix_$_state_machine__17198__auto____0;
cljs$core$async$mix_$_state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mix_$_state_machine__17198__auto____1;
return cljs$core$async$mix_$_state_machine__17198__auto__;
})()
})();
var state__17515__auto__ = (function (){var statearr_19409 = f__17514__auto__();
(statearr_19409[(6)] = c__17513__auto___21175);

return statearr_19409;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17515__auto__);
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

var cljs$core$async$Pub$sub_STAR_$dyn_21266 = (function (p,v,ch,close_QMARK_){
var x__5498__auto__ = (((p == null))?null:p);
var m__5499__auto__ = (cljs.core.async.sub_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5499__auto__.call(null,p,v,ch,close_QMARK_));
} else {
var m__5497__auto__ = (cljs.core.async.sub_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5497__auto__.call(null,p,v,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Pub.sub*",p);
}
}
});
cljs.core.async.sub_STAR_ = (function cljs$core$async$sub_STAR_(p,v,ch,close_QMARK_){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$sub_STAR_$arity$4 == null)))))){
return p.cljs$core$async$Pub$sub_STAR_$arity$4(p,v,ch,close_QMARK_);
} else {
return cljs$core$async$Pub$sub_STAR_$dyn_21266(p,v,ch,close_QMARK_);
}
});

var cljs$core$async$Pub$unsub_STAR_$dyn_21272 = (function (p,v,ch){
var x__5498__auto__ = (((p == null))?null:p);
var m__5499__auto__ = (cljs.core.async.unsub_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5499__auto__.call(null,p,v,ch));
} else {
var m__5497__auto__ = (cljs.core.async.unsub_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5497__auto__.call(null,p,v,ch));
} else {
throw cljs.core.missing_protocol("Pub.unsub*",p);
}
}
});
cljs.core.async.unsub_STAR_ = (function cljs$core$async$unsub_STAR_(p,v,ch){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_STAR_$arity$3 == null)))))){
return p.cljs$core$async$Pub$unsub_STAR_$arity$3(p,v,ch);
} else {
return cljs$core$async$Pub$unsub_STAR_$dyn_21272(p,v,ch);
}
});

var cljs$core$async$Pub$unsub_all_STAR_$dyn_21274 = (function() {
var G__21275 = null;
var G__21275__1 = (function (p){
var x__5498__auto__ = (((p == null))?null:p);
var m__5499__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5499__auto__.call(null,p));
} else {
var m__5497__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5497__auto__.call(null,p));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
var G__21275__2 = (function (p,v){
var x__5498__auto__ = (((p == null))?null:p);
var m__5499__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5499__auto__.call(null,p,v));
} else {
var m__5497__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5497__auto__.call(null,p,v));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
G__21275 = function(p,v){
switch(arguments.length){
case 1:
return G__21275__1.call(this,p);
case 2:
return G__21275__2.call(this,p,v);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21275.cljs$core$IFn$_invoke$arity$1 = G__21275__1;
G__21275.cljs$core$IFn$_invoke$arity$2 = G__21275__2;
return G__21275;
})()
;
cljs.core.async.unsub_all_STAR_ = (function cljs$core$async$unsub_all_STAR_(var_args){
var G__19438 = arguments.length;
switch (G__19438) {
case 1:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1 = (function (p){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$1 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$1(p);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_21274(p);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (p,v){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$2 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$2(p,v);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_21274(p,v);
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
cljs.core.async.t_cljs$core$async19448 = (function (ch,topic_fn,buf_fn,mults,ensure_mult,meta19449){
this.ch = ch;
this.topic_fn = topic_fn;
this.buf_fn = buf_fn;
this.mults = mults;
this.ensure_mult = ensure_mult;
this.meta19449 = meta19449;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async19448.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_19450,meta19449__$1){
var self__ = this;
var _19450__$1 = this;
return (new cljs.core.async.t_cljs$core$async19448(self__.ch,self__.topic_fn,self__.buf_fn,self__.mults,self__.ensure_mult,meta19449__$1));
}));

(cljs.core.async.t_cljs$core$async19448.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_19450){
var self__ = this;
var _19450__$1 = this;
return self__.meta19449;
}));

(cljs.core.async.t_cljs$core$async19448.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19448.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async19448.prototype.cljs$core$async$Pub$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19448.prototype.cljs$core$async$Pub$sub_STAR_$arity$4 = (function (p,topic,ch__$1,close_QMARK_){
var self__ = this;
var p__$1 = this;
var m = (self__.ensure_mult.cljs$core$IFn$_invoke$arity$1 ? self__.ensure_mult.cljs$core$IFn$_invoke$arity$1(topic) : self__.ensure_mult.call(null,topic));
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(m,ch__$1,close_QMARK_);
}));

(cljs.core.async.t_cljs$core$async19448.prototype.cljs$core$async$Pub$unsub_STAR_$arity$3 = (function (p,topic,ch__$1){
var self__ = this;
var p__$1 = this;
var temp__5825__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.mults),topic);
if(cljs.core.truth_(temp__5825__auto__)){
var m = temp__5825__auto__;
return cljs.core.async.untap(m,ch__$1);
} else {
return null;
}
}));

(cljs.core.async.t_cljs$core$async19448.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reset_BANG_(self__.mults,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.core.async.t_cljs$core$async19448.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$2 = (function (_,topic){
var self__ = this;
var ___$1 = this;
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.mults,cljs.core.dissoc,topic);
}));

(cljs.core.async.t_cljs$core$async19448.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"topic-fn","topic-fn",-862449736,null),new cljs.core.Symbol(null,"buf-fn","buf-fn",-1200281591,null),new cljs.core.Symbol(null,"mults","mults",-461114485,null),new cljs.core.Symbol(null,"ensure-mult","ensure-mult",1796584816,null),new cljs.core.Symbol(null,"meta19449","meta19449",1524631280,null)], null);
}));

(cljs.core.async.t_cljs$core$async19448.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async19448.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async19448");

(cljs.core.async.t_cljs$core$async19448.cljs$lang$ctorPrWriter = (function (this__5434__auto__,writer__5435__auto__,opt__5436__auto__){
return cljs.core._write(writer__5435__auto__,"cljs.core.async/t_cljs$core$async19448");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async19448.
 */
cljs.core.async.__GT_t_cljs$core$async19448 = (function cljs$core$async$__GT_t_cljs$core$async19448(ch,topic_fn,buf_fn,mults,ensure_mult,meta19449){
return (new cljs.core.async.t_cljs$core$async19448(ch,topic_fn,buf_fn,mults,ensure_mult,meta19449));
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
var G__19443 = arguments.length;
switch (G__19443) {
case 2:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2 = (function (ch,topic_fn){
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3(ch,topic_fn,cljs.core.constantly(null));
}));

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3 = (function (ch,topic_fn,buf_fn){
var mults = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var ensure_mult = (function (topic){
var or__5142__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(mults),topic);
if(cljs.core.truth_(or__5142__auto__)){
return or__5142__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(mults,(function (p1__19441_SHARP_){
if(cljs.core.truth_((p1__19441_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__19441_SHARP_.cljs$core$IFn$_invoke$arity$1(topic) : p1__19441_SHARP_.call(null,topic)))){
return p1__19441_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__19441_SHARP_,topic,cljs.core.async.mult(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((buf_fn.cljs$core$IFn$_invoke$arity$1 ? buf_fn.cljs$core$IFn$_invoke$arity$1(topic) : buf_fn.call(null,topic)))));
}
})),topic);
}
});
var p = (new cljs.core.async.t_cljs$core$async19448(ch,topic_fn,buf_fn,mults,ensure_mult,cljs.core.PersistentArrayMap.EMPTY));
var c__17513__auto___21288 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17514__auto__ = (function (){var switch__17196__auto__ = (function (state_19561){
var state_val_19562 = (state_19561[(1)]);
if((state_val_19562 === (7))){
var inst_19557 = (state_19561[(2)]);
var state_19561__$1 = state_19561;
var statearr_19563_21289 = state_19561__$1;
(statearr_19563_21289[(2)] = inst_19557);

(statearr_19563_21289[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19562 === (20))){
var state_19561__$1 = state_19561;
var statearr_19564_21300 = state_19561__$1;
(statearr_19564_21300[(2)] = null);

(statearr_19564_21300[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19562 === (1))){
var state_19561__$1 = state_19561;
var statearr_19565_21301 = state_19561__$1;
(statearr_19565_21301[(2)] = null);

(statearr_19565_21301[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19562 === (24))){
var inst_19540 = (state_19561[(7)]);
var inst_19549 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(mults,cljs.core.dissoc,inst_19540);
var state_19561__$1 = state_19561;
var statearr_19566_21303 = state_19561__$1;
(statearr_19566_21303[(2)] = inst_19549);

(statearr_19566_21303[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19562 === (4))){
var inst_19492 = (state_19561[(8)]);
var inst_19492__$1 = (state_19561[(2)]);
var inst_19493 = (inst_19492__$1 == null);
var state_19561__$1 = (function (){var statearr_19567 = state_19561;
(statearr_19567[(8)] = inst_19492__$1);

return statearr_19567;
})();
if(cljs.core.truth_(inst_19493)){
var statearr_19568_21305 = state_19561__$1;
(statearr_19568_21305[(1)] = (5));

} else {
var statearr_19569_21306 = state_19561__$1;
(statearr_19569_21306[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19562 === (15))){
var inst_19534 = (state_19561[(2)]);
var state_19561__$1 = state_19561;
var statearr_19570_21307 = state_19561__$1;
(statearr_19570_21307[(2)] = inst_19534);

(statearr_19570_21307[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19562 === (21))){
var inst_19554 = (state_19561[(2)]);
var state_19561__$1 = (function (){var statearr_19571 = state_19561;
(statearr_19571[(9)] = inst_19554);

return statearr_19571;
})();
var statearr_19572_21308 = state_19561__$1;
(statearr_19572_21308[(2)] = null);

(statearr_19572_21308[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19562 === (13))){
var inst_19516 = (state_19561[(10)]);
var inst_19518 = cljs.core.chunked_seq_QMARK_(inst_19516);
var state_19561__$1 = state_19561;
if(inst_19518){
var statearr_19573_21310 = state_19561__$1;
(statearr_19573_21310[(1)] = (16));

} else {
var statearr_19574_21311 = state_19561__$1;
(statearr_19574_21311[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19562 === (22))){
var inst_19546 = (state_19561[(2)]);
var state_19561__$1 = state_19561;
if(cljs.core.truth_(inst_19546)){
var statearr_19577_21313 = state_19561__$1;
(statearr_19577_21313[(1)] = (23));

} else {
var statearr_19578_21314 = state_19561__$1;
(statearr_19578_21314[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19562 === (6))){
var inst_19492 = (state_19561[(8)]);
var inst_19540 = (state_19561[(7)]);
var inst_19542 = (state_19561[(11)]);
var inst_19540__$1 = (topic_fn.cljs$core$IFn$_invoke$arity$1 ? topic_fn.cljs$core$IFn$_invoke$arity$1(inst_19492) : topic_fn.call(null,inst_19492));
var inst_19541 = cljs.core.deref(mults);
var inst_19542__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_19541,inst_19540__$1);
var state_19561__$1 = (function (){var statearr_19579 = state_19561;
(statearr_19579[(7)] = inst_19540__$1);

(statearr_19579[(11)] = inst_19542__$1);

return statearr_19579;
})();
if(cljs.core.truth_(inst_19542__$1)){
var statearr_19580_21315 = state_19561__$1;
(statearr_19580_21315[(1)] = (19));

} else {
var statearr_19581_21316 = state_19561__$1;
(statearr_19581_21316[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19562 === (25))){
var inst_19551 = (state_19561[(2)]);
var state_19561__$1 = state_19561;
var statearr_19582_21317 = state_19561__$1;
(statearr_19582_21317[(2)] = inst_19551);

(statearr_19582_21317[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19562 === (17))){
var inst_19516 = (state_19561[(10)]);
var inst_19525 = cljs.core.first(inst_19516);
var inst_19526 = cljs.core.async.muxch_STAR_(inst_19525);
var inst_19527 = cljs.core.async.close_BANG_(inst_19526);
var inst_19528 = cljs.core.next(inst_19516);
var inst_19502 = inst_19528;
var inst_19503 = null;
var inst_19504 = (0);
var inst_19505 = (0);
var state_19561__$1 = (function (){var statearr_19583 = state_19561;
(statearr_19583[(12)] = inst_19527);

(statearr_19583[(13)] = inst_19502);

(statearr_19583[(14)] = inst_19503);

(statearr_19583[(15)] = inst_19504);

(statearr_19583[(16)] = inst_19505);

return statearr_19583;
})();
var statearr_19584_21319 = state_19561__$1;
(statearr_19584_21319[(2)] = null);

(statearr_19584_21319[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19562 === (3))){
var inst_19559 = (state_19561[(2)]);
var state_19561__$1 = state_19561;
return cljs.core.async.impl.ioc_helpers.return_chan(state_19561__$1,inst_19559);
} else {
if((state_val_19562 === (12))){
var inst_19536 = (state_19561[(2)]);
var state_19561__$1 = state_19561;
var statearr_19585_21320 = state_19561__$1;
(statearr_19585_21320[(2)] = inst_19536);

(statearr_19585_21320[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19562 === (2))){
var state_19561__$1 = state_19561;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_19561__$1,(4),ch);
} else {
if((state_val_19562 === (23))){
var state_19561__$1 = state_19561;
var statearr_19586_21323 = state_19561__$1;
(statearr_19586_21323[(2)] = null);

(statearr_19586_21323[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19562 === (19))){
var inst_19542 = (state_19561[(11)]);
var inst_19492 = (state_19561[(8)]);
var inst_19544 = cljs.core.async.muxch_STAR_(inst_19542);
var state_19561__$1 = state_19561;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19561__$1,(22),inst_19544,inst_19492);
} else {
if((state_val_19562 === (11))){
var inst_19502 = (state_19561[(13)]);
var inst_19516 = (state_19561[(10)]);
var inst_19516__$1 = cljs.core.seq(inst_19502);
var state_19561__$1 = (function (){var statearr_19587 = state_19561;
(statearr_19587[(10)] = inst_19516__$1);

return statearr_19587;
})();
if(inst_19516__$1){
var statearr_19588_21324 = state_19561__$1;
(statearr_19588_21324[(1)] = (13));

} else {
var statearr_19589_21325 = state_19561__$1;
(statearr_19589_21325[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19562 === (9))){
var inst_19538 = (state_19561[(2)]);
var state_19561__$1 = state_19561;
var statearr_19590_21327 = state_19561__$1;
(statearr_19590_21327[(2)] = inst_19538);

(statearr_19590_21327[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19562 === (5))){
var inst_19499 = cljs.core.deref(mults);
var inst_19500 = cljs.core.vals(inst_19499);
var inst_19501 = cljs.core.seq(inst_19500);
var inst_19502 = inst_19501;
var inst_19503 = null;
var inst_19504 = (0);
var inst_19505 = (0);
var state_19561__$1 = (function (){var statearr_19591 = state_19561;
(statearr_19591[(13)] = inst_19502);

(statearr_19591[(14)] = inst_19503);

(statearr_19591[(15)] = inst_19504);

(statearr_19591[(16)] = inst_19505);

return statearr_19591;
})();
var statearr_19592_21329 = state_19561__$1;
(statearr_19592_21329[(2)] = null);

(statearr_19592_21329[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19562 === (14))){
var state_19561__$1 = state_19561;
var statearr_19596_21330 = state_19561__$1;
(statearr_19596_21330[(2)] = null);

(statearr_19596_21330[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19562 === (16))){
var inst_19516 = (state_19561[(10)]);
var inst_19520 = cljs.core.chunk_first(inst_19516);
var inst_19521 = cljs.core.chunk_rest(inst_19516);
var inst_19522 = cljs.core.count(inst_19520);
var inst_19502 = inst_19521;
var inst_19503 = inst_19520;
var inst_19504 = inst_19522;
var inst_19505 = (0);
var state_19561__$1 = (function (){var statearr_19598 = state_19561;
(statearr_19598[(13)] = inst_19502);

(statearr_19598[(14)] = inst_19503);

(statearr_19598[(15)] = inst_19504);

(statearr_19598[(16)] = inst_19505);

return statearr_19598;
})();
var statearr_19599_21337 = state_19561__$1;
(statearr_19599_21337[(2)] = null);

(statearr_19599_21337[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19562 === (10))){
var inst_19503 = (state_19561[(14)]);
var inst_19505 = (state_19561[(16)]);
var inst_19502 = (state_19561[(13)]);
var inst_19504 = (state_19561[(15)]);
var inst_19510 = cljs.core._nth(inst_19503,inst_19505);
var inst_19511 = cljs.core.async.muxch_STAR_(inst_19510);
var inst_19512 = cljs.core.async.close_BANG_(inst_19511);
var inst_19513 = (inst_19505 + (1));
var tmp19593 = inst_19504;
var tmp19594 = inst_19502;
var tmp19595 = inst_19503;
var inst_19502__$1 = tmp19594;
var inst_19503__$1 = tmp19595;
var inst_19504__$1 = tmp19593;
var inst_19505__$1 = inst_19513;
var state_19561__$1 = (function (){var statearr_19600 = state_19561;
(statearr_19600[(17)] = inst_19512);

(statearr_19600[(13)] = inst_19502__$1);

(statearr_19600[(14)] = inst_19503__$1);

(statearr_19600[(15)] = inst_19504__$1);

(statearr_19600[(16)] = inst_19505__$1);

return statearr_19600;
})();
var statearr_19601_21345 = state_19561__$1;
(statearr_19601_21345[(2)] = null);

(statearr_19601_21345[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19562 === (18))){
var inst_19531 = (state_19561[(2)]);
var state_19561__$1 = state_19561;
var statearr_19602_21349 = state_19561__$1;
(statearr_19602_21349[(2)] = inst_19531);

(statearr_19602_21349[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19562 === (8))){
var inst_19505 = (state_19561[(16)]);
var inst_19504 = (state_19561[(15)]);
var inst_19507 = (inst_19505 < inst_19504);
var inst_19508 = inst_19507;
var state_19561__$1 = state_19561;
if(cljs.core.truth_(inst_19508)){
var statearr_19603_21350 = state_19561__$1;
(statearr_19603_21350[(1)] = (10));

} else {
var statearr_19604_21351 = state_19561__$1;
(statearr_19604_21351[(1)] = (11));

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
var cljs$core$async$state_machine__17198__auto__ = null;
var cljs$core$async$state_machine__17198__auto____0 = (function (){
var statearr_19605 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_19605[(0)] = cljs$core$async$state_machine__17198__auto__);

(statearr_19605[(1)] = (1));

return statearr_19605;
});
var cljs$core$async$state_machine__17198__auto____1 = (function (state_19561){
while(true){
var ret_value__17199__auto__ = (function (){try{while(true){
var result__17200__auto__ = switch__17196__auto__(state_19561);
if(cljs.core.keyword_identical_QMARK_(result__17200__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17200__auto__;
}
break;
}
}catch (e19607){var ex__17202__auto__ = e19607;
var statearr_19608_21361 = state_19561;
(statearr_19608_21361[(2)] = ex__17202__auto__);


if(cljs.core.seq((state_19561[(4)]))){
var statearr_19609_21362 = state_19561;
(statearr_19609_21362[(1)] = cljs.core.first((state_19561[(4)])));

} else {
throw ex__17202__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17199__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__21363 = state_19561;
state_19561 = G__21363;
continue;
} else {
return ret_value__17199__auto__;
}
break;
}
});
cljs$core$async$state_machine__17198__auto__ = function(state_19561){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__17198__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__17198__auto____1.call(this,state_19561);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__17198__auto____0;
cljs$core$async$state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__17198__auto____1;
return cljs$core$async$state_machine__17198__auto__;
})()
})();
var state__17515__auto__ = (function (){var statearr_19610 = f__17514__auto__();
(statearr_19610[(6)] = c__17513__auto___21288);

return statearr_19610;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17515__auto__);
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
var G__19613 = arguments.length;
switch (G__19613) {
case 3:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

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
var G__19619 = arguments.length;
switch (G__19619) {
case 1:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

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
var G__19621 = arguments.length;
switch (G__19621) {
case 2:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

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
var c__17513__auto___21392 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17514__auto__ = (function (){var switch__17196__auto__ = (function (state_19667){
var state_val_19668 = (state_19667[(1)]);
if((state_val_19668 === (7))){
var state_19667__$1 = state_19667;
var statearr_19670_21395 = state_19667__$1;
(statearr_19670_21395[(2)] = null);

(statearr_19670_21395[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19668 === (1))){
var state_19667__$1 = state_19667;
var statearr_19671_21396 = state_19667__$1;
(statearr_19671_21396[(2)] = null);

(statearr_19671_21396[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19668 === (4))){
var inst_19627 = (state_19667[(7)]);
var inst_19626 = (state_19667[(8)]);
var inst_19629 = (inst_19627 < inst_19626);
var state_19667__$1 = state_19667;
if(cljs.core.truth_(inst_19629)){
var statearr_19672_21403 = state_19667__$1;
(statearr_19672_21403[(1)] = (6));

} else {
var statearr_19673_21406 = state_19667__$1;
(statearr_19673_21406[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19668 === (15))){
var inst_19653 = (state_19667[(9)]);
var inst_19658 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,inst_19653);
var state_19667__$1 = state_19667;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19667__$1,(17),out,inst_19658);
} else {
if((state_val_19668 === (13))){
var inst_19653 = (state_19667[(9)]);
var inst_19653__$1 = (state_19667[(2)]);
var inst_19654 = cljs.core.some(cljs.core.nil_QMARK_,inst_19653__$1);
var state_19667__$1 = (function (){var statearr_19675 = state_19667;
(statearr_19675[(9)] = inst_19653__$1);

return statearr_19675;
})();
if(cljs.core.truth_(inst_19654)){
var statearr_19676_21407 = state_19667__$1;
(statearr_19676_21407[(1)] = (14));

} else {
var statearr_19677_21408 = state_19667__$1;
(statearr_19677_21408[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19668 === (6))){
var state_19667__$1 = state_19667;
var statearr_19678_21409 = state_19667__$1;
(statearr_19678_21409[(2)] = null);

(statearr_19678_21409[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19668 === (17))){
var inst_19660 = (state_19667[(2)]);
var state_19667__$1 = (function (){var statearr_19681 = state_19667;
(statearr_19681[(10)] = inst_19660);

return statearr_19681;
})();
var statearr_19683_21413 = state_19667__$1;
(statearr_19683_21413[(2)] = null);

(statearr_19683_21413[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19668 === (3))){
var inst_19665 = (state_19667[(2)]);
var state_19667__$1 = state_19667;
return cljs.core.async.impl.ioc_helpers.return_chan(state_19667__$1,inst_19665);
} else {
if((state_val_19668 === (12))){
var _ = (function (){var statearr_19684 = state_19667;
(statearr_19684[(4)] = cljs.core.rest((state_19667[(4)])));

return statearr_19684;
})();
var state_19667__$1 = state_19667;
var ex19680 = (state_19667__$1[(2)]);
var statearr_19686_21415 = state_19667__$1;
(statearr_19686_21415[(5)] = ex19680);


if((ex19680 instanceof Object)){
var statearr_19687_21416 = state_19667__$1;
(statearr_19687_21416[(1)] = (11));

(statearr_19687_21416[(5)] = null);

} else {
throw ex19680;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19668 === (2))){
var inst_19625 = cljs.core.reset_BANG_(dctr,cnt);
var inst_19626 = cnt;
var inst_19627 = (0);
var state_19667__$1 = (function (){var statearr_19688 = state_19667;
(statearr_19688[(11)] = inst_19625);

(statearr_19688[(8)] = inst_19626);

(statearr_19688[(7)] = inst_19627);

return statearr_19688;
})();
var statearr_19690_21417 = state_19667__$1;
(statearr_19690_21417[(2)] = null);

(statearr_19690_21417[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19668 === (11))){
var inst_19632 = (state_19667[(2)]);
var inst_19633 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec);
var state_19667__$1 = (function (){var statearr_19691 = state_19667;
(statearr_19691[(12)] = inst_19632);

return statearr_19691;
})();
var statearr_19692_21422 = state_19667__$1;
(statearr_19692_21422[(2)] = inst_19633);

(statearr_19692_21422[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19668 === (9))){
var inst_19627 = (state_19667[(7)]);
var _ = (function (){var statearr_19693 = state_19667;
(statearr_19693[(4)] = cljs.core.cons((12),(state_19667[(4)])));

return statearr_19693;
})();
var inst_19639 = (chs__$1.cljs$core$IFn$_invoke$arity$1 ? chs__$1.cljs$core$IFn$_invoke$arity$1(inst_19627) : chs__$1.call(null,inst_19627));
var inst_19640 = (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(inst_19627) : done.call(null,inst_19627));
var inst_19641 = cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2(inst_19639,inst_19640);
var ___$1 = (function (){var statearr_19694 = state_19667;
(statearr_19694[(4)] = cljs.core.rest((state_19667[(4)])));

return statearr_19694;
})();
var state_19667__$1 = state_19667;
var statearr_19695_21427 = state_19667__$1;
(statearr_19695_21427[(2)] = inst_19641);

(statearr_19695_21427[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19668 === (5))){
var inst_19651 = (state_19667[(2)]);
var state_19667__$1 = (function (){var statearr_19696 = state_19667;
(statearr_19696[(13)] = inst_19651);

return statearr_19696;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_19667__$1,(13),dchan);
} else {
if((state_val_19668 === (14))){
var inst_19656 = cljs.core.async.close_BANG_(out);
var state_19667__$1 = state_19667;
var statearr_19700_21429 = state_19667__$1;
(statearr_19700_21429[(2)] = inst_19656);

(statearr_19700_21429[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19668 === (16))){
var inst_19663 = (state_19667[(2)]);
var state_19667__$1 = state_19667;
var statearr_19701_21430 = state_19667__$1;
(statearr_19701_21430[(2)] = inst_19663);

(statearr_19701_21430[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19668 === (10))){
var inst_19627 = (state_19667[(7)]);
var inst_19644 = (state_19667[(2)]);
var inst_19645 = (inst_19627 + (1));
var inst_19627__$1 = inst_19645;
var state_19667__$1 = (function (){var statearr_19702 = state_19667;
(statearr_19702[(14)] = inst_19644);

(statearr_19702[(7)] = inst_19627__$1);

return statearr_19702;
})();
var statearr_19703_21431 = state_19667__$1;
(statearr_19703_21431[(2)] = null);

(statearr_19703_21431[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19668 === (8))){
var inst_19649 = (state_19667[(2)]);
var state_19667__$1 = state_19667;
var statearr_19704_21432 = state_19667__$1;
(statearr_19704_21432[(2)] = inst_19649);

(statearr_19704_21432[(1)] = (5));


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
var cljs$core$async$state_machine__17198__auto__ = null;
var cljs$core$async$state_machine__17198__auto____0 = (function (){
var statearr_19708 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_19708[(0)] = cljs$core$async$state_machine__17198__auto__);

(statearr_19708[(1)] = (1));

return statearr_19708;
});
var cljs$core$async$state_machine__17198__auto____1 = (function (state_19667){
while(true){
var ret_value__17199__auto__ = (function (){try{while(true){
var result__17200__auto__ = switch__17196__auto__(state_19667);
if(cljs.core.keyword_identical_QMARK_(result__17200__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17200__auto__;
}
break;
}
}catch (e19711){var ex__17202__auto__ = e19711;
var statearr_19712_21435 = state_19667;
(statearr_19712_21435[(2)] = ex__17202__auto__);


if(cljs.core.seq((state_19667[(4)]))){
var statearr_19713_21436 = state_19667;
(statearr_19713_21436[(1)] = cljs.core.first((state_19667[(4)])));

} else {
throw ex__17202__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17199__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__21437 = state_19667;
state_19667 = G__21437;
continue;
} else {
return ret_value__17199__auto__;
}
break;
}
});
cljs$core$async$state_machine__17198__auto__ = function(state_19667){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__17198__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__17198__auto____1.call(this,state_19667);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__17198__auto____0;
cljs$core$async$state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__17198__auto____1;
return cljs$core$async$state_machine__17198__auto__;
})()
})();
var state__17515__auto__ = (function (){var statearr_19719 = f__17514__auto__();
(statearr_19719[(6)] = c__17513__auto___21392);

return statearr_19719;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17515__auto__);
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
var G__19728 = arguments.length;
switch (G__19728) {
case 1:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1 = (function (chs){
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2(chs,null);
}));

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2 = (function (chs,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__17513__auto___21448 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17514__auto__ = (function (){var switch__17196__auto__ = (function (state_19763){
var state_val_19764 = (state_19763[(1)]);
if((state_val_19764 === (7))){
var inst_19741 = (state_19763[(7)]);
var inst_19742 = (state_19763[(8)]);
var inst_19741__$1 = (state_19763[(2)]);
var inst_19742__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_19741__$1,(0),null);
var inst_19743 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_19741__$1,(1),null);
var inst_19745 = (inst_19742__$1 == null);
var state_19763__$1 = (function (){var statearr_19770 = state_19763;
(statearr_19770[(7)] = inst_19741__$1);

(statearr_19770[(8)] = inst_19742__$1);

(statearr_19770[(9)] = inst_19743);

return statearr_19770;
})();
if(cljs.core.truth_(inst_19745)){
var statearr_19771_21449 = state_19763__$1;
(statearr_19771_21449[(1)] = (8));

} else {
var statearr_19772_21450 = state_19763__$1;
(statearr_19772_21450[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19764 === (1))){
var inst_19730 = cljs.core.vec(chs);
var inst_19731 = inst_19730;
var state_19763__$1 = (function (){var statearr_19776 = state_19763;
(statearr_19776[(10)] = inst_19731);

return statearr_19776;
})();
var statearr_19777_21451 = state_19763__$1;
(statearr_19777_21451[(2)] = null);

(statearr_19777_21451[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19764 === (4))){
var inst_19731 = (state_19763[(10)]);
var state_19763__$1 = state_19763;
return cljs.core.async.ioc_alts_BANG_(state_19763__$1,(7),inst_19731);
} else {
if((state_val_19764 === (6))){
var inst_19759 = (state_19763[(2)]);
var state_19763__$1 = state_19763;
var statearr_19781_21454 = state_19763__$1;
(statearr_19781_21454[(2)] = inst_19759);

(statearr_19781_21454[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19764 === (3))){
var inst_19761 = (state_19763[(2)]);
var state_19763__$1 = state_19763;
return cljs.core.async.impl.ioc_helpers.return_chan(state_19763__$1,inst_19761);
} else {
if((state_val_19764 === (2))){
var inst_19731 = (state_19763[(10)]);
var inst_19733 = cljs.core.count(inst_19731);
var inst_19734 = (inst_19733 > (0));
var state_19763__$1 = state_19763;
if(cljs.core.truth_(inst_19734)){
var statearr_19783_21460 = state_19763__$1;
(statearr_19783_21460[(1)] = (4));

} else {
var statearr_19785_21461 = state_19763__$1;
(statearr_19785_21461[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19764 === (11))){
var inst_19731 = (state_19763[(10)]);
var inst_19752 = (state_19763[(2)]);
var tmp19782 = inst_19731;
var inst_19731__$1 = tmp19782;
var state_19763__$1 = (function (){var statearr_19787 = state_19763;
(statearr_19787[(11)] = inst_19752);

(statearr_19787[(10)] = inst_19731__$1);

return statearr_19787;
})();
var statearr_19790_21466 = state_19763__$1;
(statearr_19790_21466[(2)] = null);

(statearr_19790_21466[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19764 === (9))){
var inst_19742 = (state_19763[(8)]);
var state_19763__$1 = state_19763;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19763__$1,(11),out,inst_19742);
} else {
if((state_val_19764 === (5))){
var inst_19757 = cljs.core.async.close_BANG_(out);
var state_19763__$1 = state_19763;
var statearr_19802_21467 = state_19763__$1;
(statearr_19802_21467[(2)] = inst_19757);

(statearr_19802_21467[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19764 === (10))){
var inst_19755 = (state_19763[(2)]);
var state_19763__$1 = state_19763;
var statearr_19805_21471 = state_19763__$1;
(statearr_19805_21471[(2)] = inst_19755);

(statearr_19805_21471[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19764 === (8))){
var inst_19731 = (state_19763[(10)]);
var inst_19741 = (state_19763[(7)]);
var inst_19742 = (state_19763[(8)]);
var inst_19743 = (state_19763[(9)]);
var inst_19747 = (function (){var cs = inst_19731;
var vec__19737 = inst_19741;
var v = inst_19742;
var c = inst_19743;
return (function (p1__19722_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(c,p1__19722_SHARP_);
});
})();
var inst_19748 = cljs.core.filterv(inst_19747,inst_19731);
var inst_19731__$1 = inst_19748;
var state_19763__$1 = (function (){var statearr_19814 = state_19763;
(statearr_19814[(10)] = inst_19731__$1);

return statearr_19814;
})();
var statearr_19815_21473 = state_19763__$1;
(statearr_19815_21473[(2)] = null);

(statearr_19815_21473[(1)] = (2));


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
var cljs$core$async$state_machine__17198__auto__ = null;
var cljs$core$async$state_machine__17198__auto____0 = (function (){
var statearr_19820 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_19820[(0)] = cljs$core$async$state_machine__17198__auto__);

(statearr_19820[(1)] = (1));

return statearr_19820;
});
var cljs$core$async$state_machine__17198__auto____1 = (function (state_19763){
while(true){
var ret_value__17199__auto__ = (function (){try{while(true){
var result__17200__auto__ = switch__17196__auto__(state_19763);
if(cljs.core.keyword_identical_QMARK_(result__17200__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17200__auto__;
}
break;
}
}catch (e19823){var ex__17202__auto__ = e19823;
var statearr_19824_21475 = state_19763;
(statearr_19824_21475[(2)] = ex__17202__auto__);


if(cljs.core.seq((state_19763[(4)]))){
var statearr_19827_21476 = state_19763;
(statearr_19827_21476[(1)] = cljs.core.first((state_19763[(4)])));

} else {
throw ex__17202__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17199__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__21477 = state_19763;
state_19763 = G__21477;
continue;
} else {
return ret_value__17199__auto__;
}
break;
}
});
cljs$core$async$state_machine__17198__auto__ = function(state_19763){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__17198__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__17198__auto____1.call(this,state_19763);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__17198__auto____0;
cljs$core$async$state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__17198__auto____1;
return cljs$core$async$state_machine__17198__auto__;
})()
})();
var state__17515__auto__ = (function (){var statearr_19831 = f__17514__auto__();
(statearr_19831[(6)] = c__17513__auto___21448);

return statearr_19831;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17515__auto__);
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
var G__19846 = arguments.length;
switch (G__19846) {
case 2:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__17513__auto___21481 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17514__auto__ = (function (){var switch__17196__auto__ = (function (state_19879){
var state_val_19880 = (state_19879[(1)]);
if((state_val_19880 === (7))){
var inst_19860 = (state_19879[(7)]);
var inst_19860__$1 = (state_19879[(2)]);
var inst_19861 = (inst_19860__$1 == null);
var inst_19862 = cljs.core.not(inst_19861);
var state_19879__$1 = (function (){var statearr_19885 = state_19879;
(statearr_19885[(7)] = inst_19860__$1);

return statearr_19885;
})();
if(inst_19862){
var statearr_19888_21487 = state_19879__$1;
(statearr_19888_21487[(1)] = (8));

} else {
var statearr_19890_21488 = state_19879__$1;
(statearr_19890_21488[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19880 === (1))){
var inst_19852 = (0);
var state_19879__$1 = (function (){var statearr_19891 = state_19879;
(statearr_19891[(8)] = inst_19852);

return statearr_19891;
})();
var statearr_19892_21490 = state_19879__$1;
(statearr_19892_21490[(2)] = null);

(statearr_19892_21490[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19880 === (4))){
var state_19879__$1 = state_19879;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_19879__$1,(7),ch);
} else {
if((state_val_19880 === (6))){
var inst_19873 = (state_19879[(2)]);
var state_19879__$1 = state_19879;
var statearr_19897_21491 = state_19879__$1;
(statearr_19897_21491[(2)] = inst_19873);

(statearr_19897_21491[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19880 === (3))){
var inst_19875 = (state_19879[(2)]);
var inst_19877 = cljs.core.async.close_BANG_(out);
var state_19879__$1 = (function (){var statearr_19898 = state_19879;
(statearr_19898[(9)] = inst_19875);

return statearr_19898;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_19879__$1,inst_19877);
} else {
if((state_val_19880 === (2))){
var inst_19852 = (state_19879[(8)]);
var inst_19855 = (inst_19852 < n);
var state_19879__$1 = state_19879;
if(cljs.core.truth_(inst_19855)){
var statearr_19899_21493 = state_19879__$1;
(statearr_19899_21493[(1)] = (4));

} else {
var statearr_19900_21494 = state_19879__$1;
(statearr_19900_21494[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19880 === (11))){
var inst_19852 = (state_19879[(8)]);
var inst_19865 = (state_19879[(2)]);
var inst_19866 = (inst_19852 + (1));
var inst_19852__$1 = inst_19866;
var state_19879__$1 = (function (){var statearr_19901 = state_19879;
(statearr_19901[(10)] = inst_19865);

(statearr_19901[(8)] = inst_19852__$1);

return statearr_19901;
})();
var statearr_19902_21504 = state_19879__$1;
(statearr_19902_21504[(2)] = null);

(statearr_19902_21504[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19880 === (9))){
var state_19879__$1 = state_19879;
var statearr_19903_21505 = state_19879__$1;
(statearr_19903_21505[(2)] = null);

(statearr_19903_21505[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19880 === (5))){
var state_19879__$1 = state_19879;
var statearr_19904_21506 = state_19879__$1;
(statearr_19904_21506[(2)] = null);

(statearr_19904_21506[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19880 === (10))){
var inst_19870 = (state_19879[(2)]);
var state_19879__$1 = state_19879;
var statearr_19905_21512 = state_19879__$1;
(statearr_19905_21512[(2)] = inst_19870);

(statearr_19905_21512[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19880 === (8))){
var inst_19860 = (state_19879[(7)]);
var state_19879__$1 = state_19879;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19879__$1,(11),out,inst_19860);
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
var cljs$core$async$state_machine__17198__auto__ = null;
var cljs$core$async$state_machine__17198__auto____0 = (function (){
var statearr_19907 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_19907[(0)] = cljs$core$async$state_machine__17198__auto__);

(statearr_19907[(1)] = (1));

return statearr_19907;
});
var cljs$core$async$state_machine__17198__auto____1 = (function (state_19879){
while(true){
var ret_value__17199__auto__ = (function (){try{while(true){
var result__17200__auto__ = switch__17196__auto__(state_19879);
if(cljs.core.keyword_identical_QMARK_(result__17200__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17200__auto__;
}
break;
}
}catch (e19911){var ex__17202__auto__ = e19911;
var statearr_19913_21522 = state_19879;
(statearr_19913_21522[(2)] = ex__17202__auto__);


if(cljs.core.seq((state_19879[(4)]))){
var statearr_19914_21523 = state_19879;
(statearr_19914_21523[(1)] = cljs.core.first((state_19879[(4)])));

} else {
throw ex__17202__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17199__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__21525 = state_19879;
state_19879 = G__21525;
continue;
} else {
return ret_value__17199__auto__;
}
break;
}
});
cljs$core$async$state_machine__17198__auto__ = function(state_19879){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__17198__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__17198__auto____1.call(this,state_19879);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__17198__auto____0;
cljs$core$async$state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__17198__auto____1;
return cljs$core$async$state_machine__17198__auto__;
})()
})();
var state__17515__auto__ = (function (){var statearr_19919 = f__17514__auto__();
(statearr_19919[(6)] = c__17513__auto___21481);

return statearr_19919;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17515__auto__);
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
cljs.core.async.t_cljs$core$async19945 = (function (f,ch,meta19927,_,fn1,meta19946){
this.f = f;
this.ch = ch;
this.meta19927 = meta19927;
this._ = _;
this.fn1 = fn1;
this.meta19946 = meta19946;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async19945.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_19947,meta19946__$1){
var self__ = this;
var _19947__$1 = this;
return (new cljs.core.async.t_cljs$core$async19945(self__.f,self__.ch,self__.meta19927,self__._,self__.fn1,meta19946__$1));
}));

(cljs.core.async.t_cljs$core$async19945.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_19947){
var self__ = this;
var _19947__$1 = this;
return self__.meta19946;
}));

(cljs.core.async.t_cljs$core$async19945.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19945.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.fn1);
}));

(cljs.core.async.t_cljs$core$async19945.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async19945.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
var f1 = cljs.core.async.impl.protocols.commit(self__.fn1);
return (function (p1__19923_SHARP_){
var G__19961 = (((p1__19923_SHARP_ == null))?null:(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(p1__19923_SHARP_) : self__.f.call(null,p1__19923_SHARP_)));
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(G__19961) : f1.call(null,G__19961));
});
}));

(cljs.core.async.t_cljs$core$async19945.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta19927","meta19927",-328600792,null),cljs.core.with_meta(new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol("cljs.core.async","t_cljs$core$async19926","cljs.core.async/t_cljs$core$async19926",-1193190960,null)], null)),new cljs.core.Symbol(null,"fn1","fn1",895834444,null),new cljs.core.Symbol(null,"meta19946","meta19946",-212956137,null)], null);
}));

(cljs.core.async.t_cljs$core$async19945.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async19945.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async19945");

(cljs.core.async.t_cljs$core$async19945.cljs$lang$ctorPrWriter = (function (this__5434__auto__,writer__5435__auto__,opt__5436__auto__){
return cljs.core._write(writer__5435__auto__,"cljs.core.async/t_cljs$core$async19945");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async19945.
 */
cljs.core.async.__GT_t_cljs$core$async19945 = (function cljs$core$async$__GT_t_cljs$core$async19945(f,ch,meta19927,_,fn1,meta19946){
return (new cljs.core.async.t_cljs$core$async19945(f,ch,meta19927,_,fn1,meta19946));
});



/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async19926 = (function (f,ch,meta19927){
this.f = f;
this.ch = ch;
this.meta19927 = meta19927;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async19926.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_19928,meta19927__$1){
var self__ = this;
var _19928__$1 = this;
return (new cljs.core.async.t_cljs$core$async19926(self__.f,self__.ch,meta19927__$1));
}));

(cljs.core.async.t_cljs$core$async19926.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_19928){
var self__ = this;
var _19928__$1 = this;
return self__.meta19927;
}));

(cljs.core.async.t_cljs$core$async19926.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19926.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async19926.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async19926.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19926.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
var ret = cljs.core.async.impl.protocols.take_BANG_(self__.ch,(new cljs.core.async.t_cljs$core$async19945(self__.f,self__.ch,self__.meta19927,___$1,fn1,cljs.core.PersistentArrayMap.EMPTY)));
if(cljs.core.truth_((function (){var and__5140__auto__ = ret;
if(cljs.core.truth_(and__5140__auto__)){
return (!((cljs.core.deref(ret) == null)));
} else {
return and__5140__auto__;
}
})())){
return cljs.core.async.impl.channels.box((function (){var G__19973 = cljs.core.deref(ret);
return (self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(G__19973) : self__.f.call(null,G__19973));
})());
} else {
return ret;
}
}));

(cljs.core.async.t_cljs$core$async19926.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19926.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
}));

(cljs.core.async.t_cljs$core$async19926.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta19927","meta19927",-328600792,null)], null);
}));

(cljs.core.async.t_cljs$core$async19926.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async19926.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async19926");

(cljs.core.async.t_cljs$core$async19926.cljs$lang$ctorPrWriter = (function (this__5434__auto__,writer__5435__auto__,opt__5436__auto__){
return cljs.core._write(writer__5435__auto__,"cljs.core.async/t_cljs$core$async19926");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async19926.
 */
cljs.core.async.__GT_t_cljs$core$async19926 = (function cljs$core$async$__GT_t_cljs$core$async19926(f,ch,meta19927){
return (new cljs.core.async.t_cljs$core$async19926(f,ch,meta19927));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_LT_ = (function cljs$core$async$map_LT_(f,ch){
return (new cljs.core.async.t_cljs$core$async19926(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async19980 = (function (f,ch,meta19981){
this.f = f;
this.ch = ch;
this.meta19981 = meta19981;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async19980.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_19982,meta19981__$1){
var self__ = this;
var _19982__$1 = this;
return (new cljs.core.async.t_cljs$core$async19980(self__.f,self__.ch,meta19981__$1));
}));

(cljs.core.async.t_cljs$core$async19980.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_19982){
var self__ = this;
var _19982__$1 = this;
return self__.meta19981;
}));

(cljs.core.async.t_cljs$core$async19980.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19980.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async19980.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19980.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async19980.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19980.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(val) : self__.f.call(null,val)),fn1);
}));

(cljs.core.async.t_cljs$core$async19980.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta19981","meta19981",877315282,null)], null);
}));

(cljs.core.async.t_cljs$core$async19980.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async19980.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async19980");

(cljs.core.async.t_cljs$core$async19980.cljs$lang$ctorPrWriter = (function (this__5434__auto__,writer__5435__auto__,opt__5436__auto__){
return cljs.core._write(writer__5435__auto__,"cljs.core.async/t_cljs$core$async19980");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async19980.
 */
cljs.core.async.__GT_t_cljs$core$async19980 = (function cljs$core$async$__GT_t_cljs$core$async19980(f,ch,meta19981){
return (new cljs.core.async.t_cljs$core$async19980(f,ch,meta19981));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_GT_ = (function cljs$core$async$map_GT_(f,ch){
return (new cljs.core.async.t_cljs$core$async19980(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async19988 = (function (p,ch,meta19989){
this.p = p;
this.ch = ch;
this.meta19989 = meta19989;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async19988.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_19990,meta19989__$1){
var self__ = this;
var _19990__$1 = this;
return (new cljs.core.async.t_cljs$core$async19988(self__.p,self__.ch,meta19989__$1));
}));

(cljs.core.async.t_cljs$core$async19988.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_19990){
var self__ = this;
var _19990__$1 = this;
return self__.meta19989;
}));

(cljs.core.async.t_cljs$core$async19988.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19988.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async19988.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async19988.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19988.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async19988.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19988.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.p.cljs$core$IFn$_invoke$arity$1 ? self__.p.cljs$core$IFn$_invoke$arity$1(val) : self__.p.call(null,val)))){
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
} else {
return cljs.core.async.impl.channels.box(cljs.core.not(cljs.core.async.impl.protocols.closed_QMARK_(self__.ch)));
}
}));

(cljs.core.async.t_cljs$core$async19988.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p","p",1791580836,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta19989","meta19989",-1472819126,null)], null);
}));

(cljs.core.async.t_cljs$core$async19988.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async19988.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async19988");

(cljs.core.async.t_cljs$core$async19988.cljs$lang$ctorPrWriter = (function (this__5434__auto__,writer__5435__auto__,opt__5436__auto__){
return cljs.core._write(writer__5435__auto__,"cljs.core.async/t_cljs$core$async19988");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async19988.
 */
cljs.core.async.__GT_t_cljs$core$async19988 = (function cljs$core$async$__GT_t_cljs$core$async19988(p,ch,meta19989){
return (new cljs.core.async.t_cljs$core$async19988(p,ch,meta19989));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_GT_ = (function cljs$core$async$filter_GT_(p,ch){
return (new cljs.core.async.t_cljs$core$async19988(p,ch,cljs.core.PersistentArrayMap.EMPTY));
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
var G__20013 = arguments.length;
switch (G__20013) {
case 2:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__17513__auto___21569 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17514__auto__ = (function (){var switch__17196__auto__ = (function (state_20041){
var state_val_20043 = (state_20041[(1)]);
if((state_val_20043 === (7))){
var inst_20037 = (state_20041[(2)]);
var state_20041__$1 = state_20041;
var statearr_20047_21573 = state_20041__$1;
(statearr_20047_21573[(2)] = inst_20037);

(statearr_20047_21573[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20043 === (1))){
var state_20041__$1 = state_20041;
var statearr_20048_21578 = state_20041__$1;
(statearr_20048_21578[(2)] = null);

(statearr_20048_21578[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20043 === (4))){
var inst_20023 = (state_20041[(7)]);
var inst_20023__$1 = (state_20041[(2)]);
var inst_20024 = (inst_20023__$1 == null);
var state_20041__$1 = (function (){var statearr_20050 = state_20041;
(statearr_20050[(7)] = inst_20023__$1);

return statearr_20050;
})();
if(cljs.core.truth_(inst_20024)){
var statearr_20051_21582 = state_20041__$1;
(statearr_20051_21582[(1)] = (5));

} else {
var statearr_20052_21583 = state_20041__$1;
(statearr_20052_21583[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20043 === (6))){
var inst_20023 = (state_20041[(7)]);
var inst_20028 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_20023) : p.call(null,inst_20023));
var state_20041__$1 = state_20041;
if(cljs.core.truth_(inst_20028)){
var statearr_20055_21584 = state_20041__$1;
(statearr_20055_21584[(1)] = (8));

} else {
var statearr_20056_21585 = state_20041__$1;
(statearr_20056_21585[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20043 === (3))){
var inst_20039 = (state_20041[(2)]);
var state_20041__$1 = state_20041;
return cljs.core.async.impl.ioc_helpers.return_chan(state_20041__$1,inst_20039);
} else {
if((state_val_20043 === (2))){
var state_20041__$1 = state_20041;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_20041__$1,(4),ch);
} else {
if((state_val_20043 === (11))){
var inst_20031 = (state_20041[(2)]);
var state_20041__$1 = state_20041;
var statearr_20058_21586 = state_20041__$1;
(statearr_20058_21586[(2)] = inst_20031);

(statearr_20058_21586[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20043 === (9))){
var state_20041__$1 = state_20041;
var statearr_20060_21591 = state_20041__$1;
(statearr_20060_21591[(2)] = null);

(statearr_20060_21591[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20043 === (5))){
var inst_20026 = cljs.core.async.close_BANG_(out);
var state_20041__$1 = state_20041;
var statearr_20061_21592 = state_20041__$1;
(statearr_20061_21592[(2)] = inst_20026);

(statearr_20061_21592[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20043 === (10))){
var inst_20034 = (state_20041[(2)]);
var state_20041__$1 = (function (){var statearr_20064 = state_20041;
(statearr_20064[(8)] = inst_20034);

return statearr_20064;
})();
var statearr_20066_21593 = state_20041__$1;
(statearr_20066_21593[(2)] = null);

(statearr_20066_21593[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20043 === (8))){
var inst_20023 = (state_20041[(7)]);
var state_20041__$1 = state_20041;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_20041__$1,(11),out,inst_20023);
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
var cljs$core$async$state_machine__17198__auto__ = null;
var cljs$core$async$state_machine__17198__auto____0 = (function (){
var statearr_20068 = [null,null,null,null,null,null,null,null,null];
(statearr_20068[(0)] = cljs$core$async$state_machine__17198__auto__);

(statearr_20068[(1)] = (1));

return statearr_20068;
});
var cljs$core$async$state_machine__17198__auto____1 = (function (state_20041){
while(true){
var ret_value__17199__auto__ = (function (){try{while(true){
var result__17200__auto__ = switch__17196__auto__(state_20041);
if(cljs.core.keyword_identical_QMARK_(result__17200__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17200__auto__;
}
break;
}
}catch (e20069){var ex__17202__auto__ = e20069;
var statearr_20070_21604 = state_20041;
(statearr_20070_21604[(2)] = ex__17202__auto__);


if(cljs.core.seq((state_20041[(4)]))){
var statearr_20072_21609 = state_20041;
(statearr_20072_21609[(1)] = cljs.core.first((state_20041[(4)])));

} else {
throw ex__17202__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17199__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__21610 = state_20041;
state_20041 = G__21610;
continue;
} else {
return ret_value__17199__auto__;
}
break;
}
});
cljs$core$async$state_machine__17198__auto__ = function(state_20041){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__17198__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__17198__auto____1.call(this,state_20041);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__17198__auto____0;
cljs$core$async$state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__17198__auto____1;
return cljs$core$async$state_machine__17198__auto__;
})()
})();
var state__17515__auto__ = (function (){var statearr_20075 = f__17514__auto__();
(statearr_20075[(6)] = c__17513__auto___21569);

return statearr_20075;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17515__auto__);
}));


return out;
}));

(cljs.core.async.filter_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_LT_ = (function cljs$core$async$remove_LT_(var_args){
var G__20080 = arguments.length;
switch (G__20080) {
case 2:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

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
var c__17513__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17514__auto__ = (function (){var switch__17196__auto__ = (function (state_20146){
var state_val_20147 = (state_20146[(1)]);
if((state_val_20147 === (7))){
var inst_20141 = (state_20146[(2)]);
var state_20146__$1 = state_20146;
var statearr_20148_21626 = state_20146__$1;
(statearr_20148_21626[(2)] = inst_20141);

(statearr_20148_21626[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20147 === (20))){
var inst_20110 = (state_20146[(7)]);
var inst_20121 = (state_20146[(2)]);
var inst_20122 = cljs.core.next(inst_20110);
var inst_20094 = inst_20122;
var inst_20095 = null;
var inst_20096 = (0);
var inst_20097 = (0);
var state_20146__$1 = (function (){var statearr_20149 = state_20146;
(statearr_20149[(8)] = inst_20121);

(statearr_20149[(9)] = inst_20094);

(statearr_20149[(10)] = inst_20095);

(statearr_20149[(11)] = inst_20096);

(statearr_20149[(12)] = inst_20097);

return statearr_20149;
})();
var statearr_20150_21634 = state_20146__$1;
(statearr_20150_21634[(2)] = null);

(statearr_20150_21634[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20147 === (1))){
var state_20146__$1 = state_20146;
var statearr_20151_21635 = state_20146__$1;
(statearr_20151_21635[(2)] = null);

(statearr_20151_21635[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20147 === (4))){
var inst_20083 = (state_20146[(13)]);
var inst_20083__$1 = (state_20146[(2)]);
var inst_20084 = (inst_20083__$1 == null);
var state_20146__$1 = (function (){var statearr_20152 = state_20146;
(statearr_20152[(13)] = inst_20083__$1);

return statearr_20152;
})();
if(cljs.core.truth_(inst_20084)){
var statearr_20153_21636 = state_20146__$1;
(statearr_20153_21636[(1)] = (5));

} else {
var statearr_20154_21637 = state_20146__$1;
(statearr_20154_21637[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20147 === (15))){
var state_20146__$1 = state_20146;
var statearr_20158_21638 = state_20146__$1;
(statearr_20158_21638[(2)] = null);

(statearr_20158_21638[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20147 === (21))){
var state_20146__$1 = state_20146;
var statearr_20159_21639 = state_20146__$1;
(statearr_20159_21639[(2)] = null);

(statearr_20159_21639[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20147 === (13))){
var inst_20097 = (state_20146[(12)]);
var inst_20094 = (state_20146[(9)]);
var inst_20095 = (state_20146[(10)]);
var inst_20096 = (state_20146[(11)]);
var inst_20105 = (state_20146[(2)]);
var inst_20106 = (inst_20097 + (1));
var tmp20155 = inst_20096;
var tmp20156 = inst_20094;
var tmp20157 = inst_20095;
var inst_20094__$1 = tmp20156;
var inst_20095__$1 = tmp20157;
var inst_20096__$1 = tmp20155;
var inst_20097__$1 = inst_20106;
var state_20146__$1 = (function (){var statearr_20160 = state_20146;
(statearr_20160[(14)] = inst_20105);

(statearr_20160[(9)] = inst_20094__$1);

(statearr_20160[(10)] = inst_20095__$1);

(statearr_20160[(11)] = inst_20096__$1);

(statearr_20160[(12)] = inst_20097__$1);

return statearr_20160;
})();
var statearr_20161_21640 = state_20146__$1;
(statearr_20161_21640[(2)] = null);

(statearr_20161_21640[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20147 === (22))){
var state_20146__$1 = state_20146;
var statearr_20164_21641 = state_20146__$1;
(statearr_20164_21641[(2)] = null);

(statearr_20164_21641[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20147 === (6))){
var inst_20083 = (state_20146[(13)]);
var inst_20092 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_20083) : f.call(null,inst_20083));
var inst_20093 = cljs.core.seq(inst_20092);
var inst_20094 = inst_20093;
var inst_20095 = null;
var inst_20096 = (0);
var inst_20097 = (0);
var state_20146__$1 = (function (){var statearr_20165 = state_20146;
(statearr_20165[(9)] = inst_20094);

(statearr_20165[(10)] = inst_20095);

(statearr_20165[(11)] = inst_20096);

(statearr_20165[(12)] = inst_20097);

return statearr_20165;
})();
var statearr_20166_21642 = state_20146__$1;
(statearr_20166_21642[(2)] = null);

(statearr_20166_21642[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20147 === (17))){
var inst_20110 = (state_20146[(7)]);
var inst_20114 = cljs.core.chunk_first(inst_20110);
var inst_20115 = cljs.core.chunk_rest(inst_20110);
var inst_20116 = cljs.core.count(inst_20114);
var inst_20094 = inst_20115;
var inst_20095 = inst_20114;
var inst_20096 = inst_20116;
var inst_20097 = (0);
var state_20146__$1 = (function (){var statearr_20167 = state_20146;
(statearr_20167[(9)] = inst_20094);

(statearr_20167[(10)] = inst_20095);

(statearr_20167[(11)] = inst_20096);

(statearr_20167[(12)] = inst_20097);

return statearr_20167;
})();
var statearr_20168_21645 = state_20146__$1;
(statearr_20168_21645[(2)] = null);

(statearr_20168_21645[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20147 === (3))){
var inst_20143 = (state_20146[(2)]);
var state_20146__$1 = state_20146;
return cljs.core.async.impl.ioc_helpers.return_chan(state_20146__$1,inst_20143);
} else {
if((state_val_20147 === (12))){
var inst_20130 = (state_20146[(2)]);
var state_20146__$1 = state_20146;
var statearr_20169_21646 = state_20146__$1;
(statearr_20169_21646[(2)] = inst_20130);

(statearr_20169_21646[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20147 === (2))){
var state_20146__$1 = state_20146;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_20146__$1,(4),in$);
} else {
if((state_val_20147 === (23))){
var inst_20139 = (state_20146[(2)]);
var state_20146__$1 = state_20146;
var statearr_20170_21647 = state_20146__$1;
(statearr_20170_21647[(2)] = inst_20139);

(statearr_20170_21647[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20147 === (19))){
var inst_20125 = (state_20146[(2)]);
var state_20146__$1 = state_20146;
var statearr_20172_21648 = state_20146__$1;
(statearr_20172_21648[(2)] = inst_20125);

(statearr_20172_21648[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20147 === (11))){
var inst_20094 = (state_20146[(9)]);
var inst_20110 = (state_20146[(7)]);
var inst_20110__$1 = cljs.core.seq(inst_20094);
var state_20146__$1 = (function (){var statearr_20173 = state_20146;
(statearr_20173[(7)] = inst_20110__$1);

return statearr_20173;
})();
if(inst_20110__$1){
var statearr_20174_21650 = state_20146__$1;
(statearr_20174_21650[(1)] = (14));

} else {
var statearr_20175_21651 = state_20146__$1;
(statearr_20175_21651[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20147 === (9))){
var inst_20132 = (state_20146[(2)]);
var inst_20134 = cljs.core.async.impl.protocols.closed_QMARK_(out);
var state_20146__$1 = (function (){var statearr_20177 = state_20146;
(statearr_20177[(15)] = inst_20132);

return statearr_20177;
})();
if(cljs.core.truth_(inst_20134)){
var statearr_20178_21652 = state_20146__$1;
(statearr_20178_21652[(1)] = (21));

} else {
var statearr_20179_21653 = state_20146__$1;
(statearr_20179_21653[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20147 === (5))){
var inst_20086 = cljs.core.async.close_BANG_(out);
var state_20146__$1 = state_20146;
var statearr_20180_21654 = state_20146__$1;
(statearr_20180_21654[(2)] = inst_20086);

(statearr_20180_21654[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20147 === (14))){
var inst_20110 = (state_20146[(7)]);
var inst_20112 = cljs.core.chunked_seq_QMARK_(inst_20110);
var state_20146__$1 = state_20146;
if(inst_20112){
var statearr_20181_21659 = state_20146__$1;
(statearr_20181_21659[(1)] = (17));

} else {
var statearr_20182_21660 = state_20146__$1;
(statearr_20182_21660[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20147 === (16))){
var inst_20128 = (state_20146[(2)]);
var state_20146__$1 = state_20146;
var statearr_20183_21664 = state_20146__$1;
(statearr_20183_21664[(2)] = inst_20128);

(statearr_20183_21664[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20147 === (10))){
var inst_20095 = (state_20146[(10)]);
var inst_20097 = (state_20146[(12)]);
var inst_20103 = cljs.core._nth(inst_20095,inst_20097);
var state_20146__$1 = state_20146;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_20146__$1,(13),out,inst_20103);
} else {
if((state_val_20147 === (18))){
var inst_20110 = (state_20146[(7)]);
var inst_20119 = cljs.core.first(inst_20110);
var state_20146__$1 = state_20146;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_20146__$1,(20),out,inst_20119);
} else {
if((state_val_20147 === (8))){
var inst_20097 = (state_20146[(12)]);
var inst_20096 = (state_20146[(11)]);
var inst_20099 = (inst_20097 < inst_20096);
var inst_20100 = inst_20099;
var state_20146__$1 = state_20146;
if(cljs.core.truth_(inst_20100)){
var statearr_20190_21666 = state_20146__$1;
(statearr_20190_21666[(1)] = (10));

} else {
var statearr_20191_21667 = state_20146__$1;
(statearr_20191_21667[(1)] = (11));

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
var cljs$core$async$mapcat_STAR__$_state_machine__17198__auto__ = null;
var cljs$core$async$mapcat_STAR__$_state_machine__17198__auto____0 = (function (){
var statearr_20192 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_20192[(0)] = cljs$core$async$mapcat_STAR__$_state_machine__17198__auto__);

(statearr_20192[(1)] = (1));

return statearr_20192;
});
var cljs$core$async$mapcat_STAR__$_state_machine__17198__auto____1 = (function (state_20146){
while(true){
var ret_value__17199__auto__ = (function (){try{while(true){
var result__17200__auto__ = switch__17196__auto__(state_20146);
if(cljs.core.keyword_identical_QMARK_(result__17200__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17200__auto__;
}
break;
}
}catch (e20193){var ex__17202__auto__ = e20193;
var statearr_20194_21673 = state_20146;
(statearr_20194_21673[(2)] = ex__17202__auto__);


if(cljs.core.seq((state_20146[(4)]))){
var statearr_20200_21675 = state_20146;
(statearr_20200_21675[(1)] = cljs.core.first((state_20146[(4)])));

} else {
throw ex__17202__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17199__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__21680 = state_20146;
state_20146 = G__21680;
continue;
} else {
return ret_value__17199__auto__;
}
break;
}
});
cljs$core$async$mapcat_STAR__$_state_machine__17198__auto__ = function(state_20146){
switch(arguments.length){
case 0:
return cljs$core$async$mapcat_STAR__$_state_machine__17198__auto____0.call(this);
case 1:
return cljs$core$async$mapcat_STAR__$_state_machine__17198__auto____1.call(this,state_20146);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mapcat_STAR__$_state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mapcat_STAR__$_state_machine__17198__auto____0;
cljs$core$async$mapcat_STAR__$_state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mapcat_STAR__$_state_machine__17198__auto____1;
return cljs$core$async$mapcat_STAR__$_state_machine__17198__auto__;
})()
})();
var state__17515__auto__ = (function (){var statearr_20208 = f__17514__auto__();
(statearr_20208[(6)] = c__17513__auto__);

return statearr_20208;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17515__auto__);
}));

return c__17513__auto__;
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_LT_ = (function cljs$core$async$mapcat_LT_(var_args){
var G__20217 = arguments.length;
switch (G__20217) {
case 2:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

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
var G__20237 = arguments.length;
switch (G__20237) {
case 2:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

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
var G__20256 = arguments.length;
switch (G__20256) {
case 1:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1 = (function (ch){
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2(ch,null);
}));

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2 = (function (ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__17513__auto___21696 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17514__auto__ = (function (){var switch__17196__auto__ = (function (state_20302){
var state_val_20305 = (state_20302[(1)]);
if((state_val_20305 === (7))){
var inst_20297 = (state_20302[(2)]);
var state_20302__$1 = state_20302;
var statearr_20313_21697 = state_20302__$1;
(statearr_20313_21697[(2)] = inst_20297);

(statearr_20313_21697[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20305 === (1))){
var inst_20273 = null;
var state_20302__$1 = (function (){var statearr_20319 = state_20302;
(statearr_20319[(7)] = inst_20273);

return statearr_20319;
})();
var statearr_20320_21700 = state_20302__$1;
(statearr_20320_21700[(2)] = null);

(statearr_20320_21700[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20305 === (4))){
var inst_20276 = (state_20302[(8)]);
var inst_20276__$1 = (state_20302[(2)]);
var inst_20277 = (inst_20276__$1 == null);
var inst_20278 = cljs.core.not(inst_20277);
var state_20302__$1 = (function (){var statearr_20324 = state_20302;
(statearr_20324[(8)] = inst_20276__$1);

return statearr_20324;
})();
if(inst_20278){
var statearr_20326_21702 = state_20302__$1;
(statearr_20326_21702[(1)] = (5));

} else {
var statearr_20328_21707 = state_20302__$1;
(statearr_20328_21707[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20305 === (6))){
var state_20302__$1 = state_20302;
var statearr_20329_21708 = state_20302__$1;
(statearr_20329_21708[(2)] = null);

(statearr_20329_21708[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20305 === (3))){
var inst_20299 = (state_20302[(2)]);
var inst_20300 = cljs.core.async.close_BANG_(out);
var state_20302__$1 = (function (){var statearr_20332 = state_20302;
(statearr_20332[(9)] = inst_20299);

return statearr_20332;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_20302__$1,inst_20300);
} else {
if((state_val_20305 === (2))){
var state_20302__$1 = state_20302;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_20302__$1,(4),ch);
} else {
if((state_val_20305 === (11))){
var inst_20276 = (state_20302[(8)]);
var inst_20288 = (state_20302[(2)]);
var inst_20273 = inst_20276;
var state_20302__$1 = (function (){var statearr_20344 = state_20302;
(statearr_20344[(10)] = inst_20288);

(statearr_20344[(7)] = inst_20273);

return statearr_20344;
})();
var statearr_20345_21724 = state_20302__$1;
(statearr_20345_21724[(2)] = null);

(statearr_20345_21724[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20305 === (9))){
var inst_20276 = (state_20302[(8)]);
var state_20302__$1 = state_20302;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_20302__$1,(11),out,inst_20276);
} else {
if((state_val_20305 === (5))){
var inst_20276 = (state_20302[(8)]);
var inst_20273 = (state_20302[(7)]);
var inst_20283 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_20276,inst_20273);
var state_20302__$1 = state_20302;
if(inst_20283){
var statearr_20355_21742 = state_20302__$1;
(statearr_20355_21742[(1)] = (8));

} else {
var statearr_20356_21744 = state_20302__$1;
(statearr_20356_21744[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20305 === (10))){
var inst_20292 = (state_20302[(2)]);
var state_20302__$1 = state_20302;
var statearr_20362_21756 = state_20302__$1;
(statearr_20362_21756[(2)] = inst_20292);

(statearr_20362_21756[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20305 === (8))){
var inst_20273 = (state_20302[(7)]);
var tmp20353 = inst_20273;
var inst_20273__$1 = tmp20353;
var state_20302__$1 = (function (){var statearr_20365 = state_20302;
(statearr_20365[(7)] = inst_20273__$1);

return statearr_20365;
})();
var statearr_20368_21765 = state_20302__$1;
(statearr_20368_21765[(2)] = null);

(statearr_20368_21765[(1)] = (2));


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
var cljs$core$async$state_machine__17198__auto__ = null;
var cljs$core$async$state_machine__17198__auto____0 = (function (){
var statearr_20374 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_20374[(0)] = cljs$core$async$state_machine__17198__auto__);

(statearr_20374[(1)] = (1));

return statearr_20374;
});
var cljs$core$async$state_machine__17198__auto____1 = (function (state_20302){
while(true){
var ret_value__17199__auto__ = (function (){try{while(true){
var result__17200__auto__ = switch__17196__auto__(state_20302);
if(cljs.core.keyword_identical_QMARK_(result__17200__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17200__auto__;
}
break;
}
}catch (e20375){var ex__17202__auto__ = e20375;
var statearr_20377_21772 = state_20302;
(statearr_20377_21772[(2)] = ex__17202__auto__);


if(cljs.core.seq((state_20302[(4)]))){
var statearr_20380_21776 = state_20302;
(statearr_20380_21776[(1)] = cljs.core.first((state_20302[(4)])));

} else {
throw ex__17202__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17199__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__21780 = state_20302;
state_20302 = G__21780;
continue;
} else {
return ret_value__17199__auto__;
}
break;
}
});
cljs$core$async$state_machine__17198__auto__ = function(state_20302){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__17198__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__17198__auto____1.call(this,state_20302);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__17198__auto____0;
cljs$core$async$state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__17198__auto____1;
return cljs$core$async$state_machine__17198__auto__;
})()
})();
var state__17515__auto__ = (function (){var statearr_20384 = f__17514__auto__();
(statearr_20384[(6)] = c__17513__auto___21696);

return statearr_20384;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17515__auto__);
}));


return out;
}));

(cljs.core.async.unique.cljs$lang$maxFixedArity = 2);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition = (function cljs$core$async$partition(var_args){
var G__20402 = arguments.length;
switch (G__20402) {
case 2:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__17513__auto___21793 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17514__auto__ = (function (){var switch__17196__auto__ = (function (state_20453){
var state_val_20454 = (state_20453[(1)]);
if((state_val_20454 === (7))){
var inst_20449 = (state_20453[(2)]);
var state_20453__$1 = state_20453;
var statearr_20459_21797 = state_20453__$1;
(statearr_20459_21797[(2)] = inst_20449);

(statearr_20459_21797[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20454 === (1))){
var inst_20412 = (new Array(n));
var inst_20416 = inst_20412;
var inst_20417 = (0);
var state_20453__$1 = (function (){var statearr_20460 = state_20453;
(statearr_20460[(7)] = inst_20416);

(statearr_20460[(8)] = inst_20417);

return statearr_20460;
})();
var statearr_20461_21799 = state_20453__$1;
(statearr_20461_21799[(2)] = null);

(statearr_20461_21799[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20454 === (4))){
var inst_20421 = (state_20453[(9)]);
var inst_20421__$1 = (state_20453[(2)]);
var inst_20422 = (inst_20421__$1 == null);
var inst_20423 = cljs.core.not(inst_20422);
var state_20453__$1 = (function (){var statearr_20465 = state_20453;
(statearr_20465[(9)] = inst_20421__$1);

return statearr_20465;
})();
if(inst_20423){
var statearr_20467_21804 = state_20453__$1;
(statearr_20467_21804[(1)] = (5));

} else {
var statearr_20470_21809 = state_20453__$1;
(statearr_20470_21809[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20454 === (15))){
var inst_20443 = (state_20453[(2)]);
var state_20453__$1 = state_20453;
var statearr_20472_21810 = state_20453__$1;
(statearr_20472_21810[(2)] = inst_20443);

(statearr_20472_21810[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20454 === (13))){
var state_20453__$1 = state_20453;
var statearr_20473_21812 = state_20453__$1;
(statearr_20473_21812[(2)] = null);

(statearr_20473_21812[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20454 === (6))){
var inst_20417 = (state_20453[(8)]);
var inst_20439 = (inst_20417 > (0));
var state_20453__$1 = state_20453;
if(cljs.core.truth_(inst_20439)){
var statearr_20474_21813 = state_20453__$1;
(statearr_20474_21813[(1)] = (12));

} else {
var statearr_20475_21814 = state_20453__$1;
(statearr_20475_21814[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20454 === (3))){
var inst_20451 = (state_20453[(2)]);
var state_20453__$1 = state_20453;
return cljs.core.async.impl.ioc_helpers.return_chan(state_20453__$1,inst_20451);
} else {
if((state_val_20454 === (12))){
var inst_20416 = (state_20453[(7)]);
var inst_20441 = cljs.core.vec(inst_20416);
var state_20453__$1 = state_20453;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_20453__$1,(15),out,inst_20441);
} else {
if((state_val_20454 === (2))){
var state_20453__$1 = state_20453;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_20453__$1,(4),ch);
} else {
if((state_val_20454 === (11))){
var inst_20433 = (state_20453[(2)]);
var inst_20434 = (new Array(n));
var inst_20416 = inst_20434;
var inst_20417 = (0);
var state_20453__$1 = (function (){var statearr_20477 = state_20453;
(statearr_20477[(10)] = inst_20433);

(statearr_20477[(7)] = inst_20416);

(statearr_20477[(8)] = inst_20417);

return statearr_20477;
})();
var statearr_20479_21819 = state_20453__$1;
(statearr_20479_21819[(2)] = null);

(statearr_20479_21819[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20454 === (9))){
var inst_20416 = (state_20453[(7)]);
var inst_20431 = cljs.core.vec(inst_20416);
var state_20453__$1 = state_20453;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_20453__$1,(11),out,inst_20431);
} else {
if((state_val_20454 === (5))){
var inst_20416 = (state_20453[(7)]);
var inst_20417 = (state_20453[(8)]);
var inst_20421 = (state_20453[(9)]);
var inst_20426 = (state_20453[(11)]);
var inst_20425 = (inst_20416[inst_20417] = inst_20421);
var inst_20426__$1 = (inst_20417 + (1));
var inst_20427 = (inst_20426__$1 < n);
var state_20453__$1 = (function (){var statearr_20480 = state_20453;
(statearr_20480[(12)] = inst_20425);

(statearr_20480[(11)] = inst_20426__$1);

return statearr_20480;
})();
if(cljs.core.truth_(inst_20427)){
var statearr_20481_21820 = state_20453__$1;
(statearr_20481_21820[(1)] = (8));

} else {
var statearr_20482_21821 = state_20453__$1;
(statearr_20482_21821[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20454 === (14))){
var inst_20446 = (state_20453[(2)]);
var inst_20447 = cljs.core.async.close_BANG_(out);
var state_20453__$1 = (function (){var statearr_20484 = state_20453;
(statearr_20484[(13)] = inst_20446);

return statearr_20484;
})();
var statearr_20485_21822 = state_20453__$1;
(statearr_20485_21822[(2)] = inst_20447);

(statearr_20485_21822[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20454 === (10))){
var inst_20437 = (state_20453[(2)]);
var state_20453__$1 = state_20453;
var statearr_20486_21826 = state_20453__$1;
(statearr_20486_21826[(2)] = inst_20437);

(statearr_20486_21826[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20454 === (8))){
var inst_20416 = (state_20453[(7)]);
var inst_20426 = (state_20453[(11)]);
var tmp20483 = inst_20416;
var inst_20416__$1 = tmp20483;
var inst_20417 = inst_20426;
var state_20453__$1 = (function (){var statearr_20487 = state_20453;
(statearr_20487[(7)] = inst_20416__$1);

(statearr_20487[(8)] = inst_20417);

return statearr_20487;
})();
var statearr_20488_21827 = state_20453__$1;
(statearr_20488_21827[(2)] = null);

(statearr_20488_21827[(1)] = (2));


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
var cljs$core$async$state_machine__17198__auto__ = null;
var cljs$core$async$state_machine__17198__auto____0 = (function (){
var statearr_20489 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_20489[(0)] = cljs$core$async$state_machine__17198__auto__);

(statearr_20489[(1)] = (1));

return statearr_20489;
});
var cljs$core$async$state_machine__17198__auto____1 = (function (state_20453){
while(true){
var ret_value__17199__auto__ = (function (){try{while(true){
var result__17200__auto__ = switch__17196__auto__(state_20453);
if(cljs.core.keyword_identical_QMARK_(result__17200__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17200__auto__;
}
break;
}
}catch (e20490){var ex__17202__auto__ = e20490;
var statearr_20491_21828 = state_20453;
(statearr_20491_21828[(2)] = ex__17202__auto__);


if(cljs.core.seq((state_20453[(4)]))){
var statearr_20492_21829 = state_20453;
(statearr_20492_21829[(1)] = cljs.core.first((state_20453[(4)])));

} else {
throw ex__17202__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17199__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__21830 = state_20453;
state_20453 = G__21830;
continue;
} else {
return ret_value__17199__auto__;
}
break;
}
});
cljs$core$async$state_machine__17198__auto__ = function(state_20453){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__17198__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__17198__auto____1.call(this,state_20453);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__17198__auto____0;
cljs$core$async$state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__17198__auto____1;
return cljs$core$async$state_machine__17198__auto__;
})()
})();
var state__17515__auto__ = (function (){var statearr_20493 = f__17514__auto__();
(statearr_20493[(6)] = c__17513__auto___21793);

return statearr_20493;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17515__auto__);
}));


return out;
}));

(cljs.core.async.partition.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition_by = (function cljs$core$async$partition_by(var_args){
var G__20498 = arguments.length;
switch (G__20498) {
case 2:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2 = (function (f,ch){
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3(f,ch,null);
}));

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3 = (function (f,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__17513__auto___21837 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17514__auto__ = (function (){var switch__17196__auto__ = (function (state_20549){
var state_val_20550 = (state_20549[(1)]);
if((state_val_20550 === (7))){
var inst_20545 = (state_20549[(2)]);
var state_20549__$1 = state_20549;
var statearr_20551_21838 = state_20549__$1;
(statearr_20551_21838[(2)] = inst_20545);

(statearr_20551_21838[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20550 === (1))){
var inst_20503 = [];
var inst_20504 = inst_20503;
var inst_20505 = new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123);
var state_20549__$1 = (function (){var statearr_20553 = state_20549;
(statearr_20553[(7)] = inst_20504);

(statearr_20553[(8)] = inst_20505);

return statearr_20553;
})();
var statearr_20555_21842 = state_20549__$1;
(statearr_20555_21842[(2)] = null);

(statearr_20555_21842[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20550 === (4))){
var inst_20508 = (state_20549[(9)]);
var inst_20508__$1 = (state_20549[(2)]);
var inst_20509 = (inst_20508__$1 == null);
var inst_20510 = cljs.core.not(inst_20509);
var state_20549__$1 = (function (){var statearr_20557 = state_20549;
(statearr_20557[(9)] = inst_20508__$1);

return statearr_20557;
})();
if(inst_20510){
var statearr_20559_21843 = state_20549__$1;
(statearr_20559_21843[(1)] = (5));

} else {
var statearr_20560_21844 = state_20549__$1;
(statearr_20560_21844[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20550 === (15))){
var inst_20504 = (state_20549[(7)]);
var inst_20537 = cljs.core.vec(inst_20504);
var state_20549__$1 = state_20549;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_20549__$1,(18),out,inst_20537);
} else {
if((state_val_20550 === (13))){
var inst_20532 = (state_20549[(2)]);
var state_20549__$1 = state_20549;
var statearr_20562_21846 = state_20549__$1;
(statearr_20562_21846[(2)] = inst_20532);

(statearr_20562_21846[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20550 === (6))){
var inst_20504 = (state_20549[(7)]);
var inst_20534 = inst_20504.length;
var inst_20535 = (inst_20534 > (0));
var state_20549__$1 = state_20549;
if(cljs.core.truth_(inst_20535)){
var statearr_20564_21847 = state_20549__$1;
(statearr_20564_21847[(1)] = (15));

} else {
var statearr_20565_21848 = state_20549__$1;
(statearr_20565_21848[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20550 === (17))){
var inst_20542 = (state_20549[(2)]);
var inst_20543 = cljs.core.async.close_BANG_(out);
var state_20549__$1 = (function (){var statearr_20566 = state_20549;
(statearr_20566[(10)] = inst_20542);

return statearr_20566;
})();
var statearr_20568_21849 = state_20549__$1;
(statearr_20568_21849[(2)] = inst_20543);

(statearr_20568_21849[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20550 === (3))){
var inst_20547 = (state_20549[(2)]);
var state_20549__$1 = state_20549;
return cljs.core.async.impl.ioc_helpers.return_chan(state_20549__$1,inst_20547);
} else {
if((state_val_20550 === (12))){
var inst_20504 = (state_20549[(7)]);
var inst_20524 = cljs.core.vec(inst_20504);
var state_20549__$1 = state_20549;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_20549__$1,(14),out,inst_20524);
} else {
if((state_val_20550 === (2))){
var state_20549__$1 = state_20549;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_20549__$1,(4),ch);
} else {
if((state_val_20550 === (11))){
var inst_20504 = (state_20549[(7)]);
var inst_20508 = (state_20549[(9)]);
var inst_20512 = (state_20549[(11)]);
var inst_20520 = inst_20504.push(inst_20508);
var tmp20570 = inst_20504;
var inst_20504__$1 = tmp20570;
var inst_20505 = inst_20512;
var state_20549__$1 = (function (){var statearr_20571 = state_20549;
(statearr_20571[(12)] = inst_20520);

(statearr_20571[(7)] = inst_20504__$1);

(statearr_20571[(8)] = inst_20505);

return statearr_20571;
})();
var statearr_20572_21855 = state_20549__$1;
(statearr_20572_21855[(2)] = null);

(statearr_20572_21855[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20550 === (9))){
var inst_20505 = (state_20549[(8)]);
var inst_20516 = cljs.core.keyword_identical_QMARK_(inst_20505,new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123));
var state_20549__$1 = state_20549;
var statearr_20573_21856 = state_20549__$1;
(statearr_20573_21856[(2)] = inst_20516);

(statearr_20573_21856[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20550 === (5))){
var inst_20508 = (state_20549[(9)]);
var inst_20512 = (state_20549[(11)]);
var inst_20505 = (state_20549[(8)]);
var inst_20513 = (state_20549[(13)]);
var inst_20512__$1 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_20508) : f.call(null,inst_20508));
var inst_20513__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_20512__$1,inst_20505);
var state_20549__$1 = (function (){var statearr_20575 = state_20549;
(statearr_20575[(11)] = inst_20512__$1);

(statearr_20575[(13)] = inst_20513__$1);

return statearr_20575;
})();
if(inst_20513__$1){
var statearr_20576_21860 = state_20549__$1;
(statearr_20576_21860[(1)] = (8));

} else {
var statearr_20577_21861 = state_20549__$1;
(statearr_20577_21861[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20550 === (14))){
var inst_20508 = (state_20549[(9)]);
var inst_20512 = (state_20549[(11)]);
var inst_20526 = (state_20549[(2)]);
var inst_20527 = [];
var inst_20528 = inst_20527.push(inst_20508);
var inst_20504 = inst_20527;
var inst_20505 = inst_20512;
var state_20549__$1 = (function (){var statearr_20579 = state_20549;
(statearr_20579[(14)] = inst_20526);

(statearr_20579[(15)] = inst_20528);

(statearr_20579[(7)] = inst_20504);

(statearr_20579[(8)] = inst_20505);

return statearr_20579;
})();
var statearr_20580_21862 = state_20549__$1;
(statearr_20580_21862[(2)] = null);

(statearr_20580_21862[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20550 === (16))){
var state_20549__$1 = state_20549;
var statearr_20581_21863 = state_20549__$1;
(statearr_20581_21863[(2)] = null);

(statearr_20581_21863[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20550 === (10))){
var inst_20518 = (state_20549[(2)]);
var state_20549__$1 = state_20549;
if(cljs.core.truth_(inst_20518)){
var statearr_20582_21865 = state_20549__$1;
(statearr_20582_21865[(1)] = (11));

} else {
var statearr_20583_21867 = state_20549__$1;
(statearr_20583_21867[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20550 === (18))){
var inst_20539 = (state_20549[(2)]);
var state_20549__$1 = state_20549;
var statearr_20584_21871 = state_20549__$1;
(statearr_20584_21871[(2)] = inst_20539);

(statearr_20584_21871[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20550 === (8))){
var inst_20513 = (state_20549[(13)]);
var state_20549__$1 = state_20549;
var statearr_20585_21872 = state_20549__$1;
(statearr_20585_21872[(2)] = inst_20513);

(statearr_20585_21872[(1)] = (10));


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
var cljs$core$async$state_machine__17198__auto__ = null;
var cljs$core$async$state_machine__17198__auto____0 = (function (){
var statearr_20591 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_20591[(0)] = cljs$core$async$state_machine__17198__auto__);

(statearr_20591[(1)] = (1));

return statearr_20591;
});
var cljs$core$async$state_machine__17198__auto____1 = (function (state_20549){
while(true){
var ret_value__17199__auto__ = (function (){try{while(true){
var result__17200__auto__ = switch__17196__auto__(state_20549);
if(cljs.core.keyword_identical_QMARK_(result__17200__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17200__auto__;
}
break;
}
}catch (e20592){var ex__17202__auto__ = e20592;
var statearr_20593_21873 = state_20549;
(statearr_20593_21873[(2)] = ex__17202__auto__);


if(cljs.core.seq((state_20549[(4)]))){
var statearr_20594_21874 = state_20549;
(statearr_20594_21874[(1)] = cljs.core.first((state_20549[(4)])));

} else {
throw ex__17202__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17199__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__21875 = state_20549;
state_20549 = G__21875;
continue;
} else {
return ret_value__17199__auto__;
}
break;
}
});
cljs$core$async$state_machine__17198__auto__ = function(state_20549){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__17198__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__17198__auto____1.call(this,state_20549);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__17198__auto____0;
cljs$core$async$state_machine__17198__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__17198__auto____1;
return cljs$core$async$state_machine__17198__auto__;
})()
})();
var state__17515__auto__ = (function (){var statearr_20595 = f__17514__auto__();
(statearr_20595[(6)] = c__17513__auto___21837);

return statearr_20595;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17515__auto__);
}));


return out;
}));

(cljs.core.async.partition_by.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=cljs.core.async.js.map
