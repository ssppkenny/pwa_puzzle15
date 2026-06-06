goog.provide('shadow.remote.runtime.shared');
shadow.remote.runtime.shared.init_state = (function shadow$remote$runtime$shared$init_state(client_info){
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"extensions","extensions",-1103629196),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"ops","ops",1237330063),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"client-info","client-info",1958982504),client_info,new cljs.core.Keyword(null,"call-id-seq","call-id-seq",-1679248218),(0),new cljs.core.Keyword(null,"call-handlers","call-handlers",386605551),cljs.core.PersistentArrayMap.EMPTY], null);
});
shadow.remote.runtime.shared.now = (function shadow$remote$runtime$shared$now(){
return Date.now();
});
shadow.remote.runtime.shared.get_client_id = (function shadow$remote$runtime$shared$get_client_id(p__18041){
var map__18043 = p__18041;
var map__18043__$1 = cljs.core.__destructure_map(map__18043);
var runtime = map__18043__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18043__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
var or__5142__auto__ = new cljs.core.Keyword(null,"client-id","client-id",-464622140).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref));
if(cljs.core.truth_(or__5142__auto__)){
return or__5142__auto__;
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("runtime has no assigned runtime-id",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime], null));
}
});
shadow.remote.runtime.shared.relay_msg = (function shadow$remote$runtime$shared$relay_msg(runtime,msg){
var self_id_18471 = shadow.remote.runtime.shared.get_client_id(runtime);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"to","to",192099007).cljs$core$IFn$_invoke$arity$1(msg),self_id_18471)){
shadow.remote.runtime.api.relay_msg(runtime,msg);
} else {
Promise.resolve((1)).then((function (){
var G__18060 = runtime;
var G__18061 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"from","from",1815293044),self_id_18471);
return (shadow.remote.runtime.shared.process.cljs$core$IFn$_invoke$arity$2 ? shadow.remote.runtime.shared.process.cljs$core$IFn$_invoke$arity$2(G__18060,G__18061) : shadow.remote.runtime.shared.process.call(null,G__18060,G__18061));
}));
}

return msg;
});
shadow.remote.runtime.shared.reply = (function shadow$remote$runtime$shared$reply(runtime,p__18071,res){
var map__18073 = p__18071;
var map__18073__$1 = cljs.core.__destructure_map(map__18073);
var call_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18073__$1,new cljs.core.Keyword(null,"call-id","call-id",1043012968));
var from = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18073__$1,new cljs.core.Keyword(null,"from","from",1815293044));
var res__$1 = (function (){var G__18076 = res;
var G__18076__$1 = (cljs.core.truth_(call_id)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__18076,new cljs.core.Keyword(null,"call-id","call-id",1043012968),call_id):G__18076);
if(cljs.core.truth_(from)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__18076__$1,new cljs.core.Keyword(null,"to","to",192099007),from);
} else {
return G__18076__$1;
}
})();
return shadow.remote.runtime.api.relay_msg(runtime,res__$1);
});
shadow.remote.runtime.shared.call = (function shadow$remote$runtime$shared$call(var_args){
var G__18096 = arguments.length;
switch (G__18096) {
case 3:
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3 = (function (runtime,msg,handlers){
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$4(runtime,msg,handlers,(0));
}));

(shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$4 = (function (p__18124,msg,handlers,timeout_after_ms){
var map__18125 = p__18124;
var map__18125__$1 = cljs.core.__destructure_map(map__18125);
var runtime = map__18125__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18125__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
if(cljs.core.map_QMARK_(msg)){
} else {
throw (new Error("Assert failed: (map? msg)"));
}

if(cljs.core.map_QMARK_(handlers)){
} else {
throw (new Error("Assert failed: (map? handlers)"));
}

if(cljs.core.nat_int_QMARK_(timeout_after_ms)){
} else {
throw (new Error("Assert failed: (nat-int? timeout-after-ms)"));
}

var call_id = new cljs.core.Keyword(null,"call-id-seq","call-id-seq",-1679248218).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(state_ref,cljs.core.update,new cljs.core.Keyword(null,"call-id-seq","call-id-seq",-1679248218),cljs.core.inc);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(state_ref,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-handlers","call-handlers",386605551),call_id], null),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"handlers","handlers",79528781),handlers,new cljs.core.Keyword(null,"called-at","called-at",607081160),shadow.remote.runtime.shared.now(),new cljs.core.Keyword(null,"msg","msg",-1386103444),msg,new cljs.core.Keyword(null,"timeout","timeout",-318625318),timeout_after_ms], null));

return shadow.remote.runtime.api.relay_msg(runtime,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"call-id","call-id",1043012968),call_id));
}));

(shadow.remote.runtime.shared.call.cljs$lang$maxFixedArity = 4);

shadow.remote.runtime.shared.trigger_BANG_ = (function shadow$remote$runtime$shared$trigger_BANG_(var_args){
var args__5882__auto__ = [];
var len__5876__auto___18520 = arguments.length;
var i__5877__auto___18521 = (0);
while(true){
if((i__5877__auto___18521 < len__5876__auto___18520)){
args__5882__auto__.push((arguments[i__5877__auto___18521]));

var G__18522 = (i__5877__auto___18521 + (1));
i__5877__auto___18521 = G__18522;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((2) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((2)),(0),null)):null);
return shadow.remote.runtime.shared.trigger_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5883__auto__);
});

(shadow.remote.runtime.shared.trigger_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (p__18140,ev,args){
var map__18141 = p__18140;
var map__18141__$1 = cljs.core.__destructure_map(map__18141);
var runtime = map__18141__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18141__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
var seq__18143 = cljs.core.seq(cljs.core.vals(new cljs.core.Keyword(null,"extensions","extensions",-1103629196).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref))));
var chunk__18146 = null;
var count__18147 = (0);
var i__18148 = (0);
while(true){
if((i__18148 < count__18147)){
var ext = chunk__18146.cljs$core$IIndexed$_nth$arity$2(null,i__18148);
var ev_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(ext,ev);
if(cljs.core.truth_(ev_fn)){
cljs.core.apply.cljs$core$IFn$_invoke$arity$2(ev_fn,args);


var G__18526 = seq__18143;
var G__18527 = chunk__18146;
var G__18528 = count__18147;
var G__18529 = (i__18148 + (1));
seq__18143 = G__18526;
chunk__18146 = G__18527;
count__18147 = G__18528;
i__18148 = G__18529;
continue;
} else {
var G__18530 = seq__18143;
var G__18531 = chunk__18146;
var G__18532 = count__18147;
var G__18533 = (i__18148 + (1));
seq__18143 = G__18530;
chunk__18146 = G__18531;
count__18147 = G__18532;
i__18148 = G__18533;
continue;
}
} else {
var temp__5825__auto__ = cljs.core.seq(seq__18143);
if(temp__5825__auto__){
var seq__18143__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__18143__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__18143__$1);
var G__18535 = cljs.core.chunk_rest(seq__18143__$1);
var G__18536 = c__5673__auto__;
var G__18537 = cljs.core.count(c__5673__auto__);
var G__18538 = (0);
seq__18143 = G__18535;
chunk__18146 = G__18536;
count__18147 = G__18537;
i__18148 = G__18538;
continue;
} else {
var ext = cljs.core.first(seq__18143__$1);
var ev_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(ext,ev);
if(cljs.core.truth_(ev_fn)){
cljs.core.apply.cljs$core$IFn$_invoke$arity$2(ev_fn,args);


var G__18545 = cljs.core.next(seq__18143__$1);
var G__18546 = null;
var G__18547 = (0);
var G__18548 = (0);
seq__18143 = G__18545;
chunk__18146 = G__18546;
count__18147 = G__18547;
i__18148 = G__18548;
continue;
} else {
var G__18549 = cljs.core.next(seq__18143__$1);
var G__18550 = null;
var G__18551 = (0);
var G__18552 = (0);
seq__18143 = G__18549;
chunk__18146 = G__18550;
count__18147 = G__18551;
i__18148 = G__18552;
continue;
}
}
} else {
return null;
}
}
break;
}
}));

(shadow.remote.runtime.shared.trigger_BANG_.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(shadow.remote.runtime.shared.trigger_BANG_.cljs$lang$applyTo = (function (seq18132){
var G__18133 = cljs.core.first(seq18132);
var seq18132__$1 = cljs.core.next(seq18132);
var G__18134 = cljs.core.first(seq18132__$1);
var seq18132__$2 = cljs.core.next(seq18132__$1);
var self__5861__auto__ = this;
return self__5861__auto__.cljs$core$IFn$_invoke$arity$variadic(G__18133,G__18134,seq18132__$2);
}));

shadow.remote.runtime.shared.welcome = (function shadow$remote$runtime$shared$welcome(p__18226,p__18227){
var map__18234 = p__18226;
var map__18234__$1 = cljs.core.__destructure_map(map__18234);
var runtime = map__18234__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18234__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
var map__18236 = p__18227;
var map__18236__$1 = cljs.core.__destructure_map(map__18236);
var msg = map__18236__$1;
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18236__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(state_ref,cljs.core.assoc,new cljs.core.Keyword(null,"client-id","client-id",-464622140),client_id,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"welcome","welcome",-578152123),true], 0));

var map__18250 = cljs.core.deref(state_ref);
var map__18250__$1 = cljs.core.__destructure_map(map__18250);
var client_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18250__$1,new cljs.core.Keyword(null,"client-info","client-info",1958982504));
var extensions = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18250__$1,new cljs.core.Keyword(null,"extensions","extensions",-1103629196));
shadow.remote.runtime.shared.relay_msg(runtime,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"hello","hello",-245025397),new cljs.core.Keyword(null,"client-info","client-info",1958982504),client_info], null));

return shadow.remote.runtime.shared.trigger_BANG_(runtime,new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125));
});
shadow.remote.runtime.shared.ping = (function shadow$remote$runtime$shared$ping(runtime,msg){
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"pong","pong",-172484958)], null));
});
shadow.remote.runtime.shared.request_supported_ops = (function shadow$remote$runtime$shared$request_supported_ops(p__18263,msg){
var map__18264 = p__18263;
var map__18264__$1 = cljs.core.__destructure_map(map__18264);
var runtime = map__18264__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18264__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"supported-ops","supported-ops",337914702),new cljs.core.Keyword(null,"ops","ops",1237330063),cljs.core.disj.cljs$core$IFn$_invoke$arity$variadic(cljs.core.set(cljs.core.keys(new cljs.core.Keyword(null,"ops","ops",1237330063).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref)))),new cljs.core.Keyword(null,"welcome","welcome",-578152123),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"unknown-relay-op","unknown-relay-op",170832753),new cljs.core.Keyword(null,"unknown-op","unknown-op",1900385996),new cljs.core.Keyword(null,"request-supported-ops","request-supported-ops",-1034994502),new cljs.core.Keyword(null,"tool-disconnect","tool-disconnect",189103996)], 0))], null));
});
shadow.remote.runtime.shared.unknown_relay_op = (function shadow$remote$runtime$shared$unknown_relay_op(msg){
return console.warn("unknown-relay-op",msg);
});
shadow.remote.runtime.shared.unknown_op = (function shadow$remote$runtime$shared$unknown_op(msg){
return console.warn("unknown-op",msg);
});
shadow.remote.runtime.shared.add_extension_STAR_ = (function shadow$remote$runtime$shared$add_extension_STAR_(p__18277,key,p__18278){
var map__18280 = p__18277;
var map__18280__$1 = cljs.core.__destructure_map(map__18280);
var state = map__18280__$1;
var extensions = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18280__$1,new cljs.core.Keyword(null,"extensions","extensions",-1103629196));
var map__18281 = p__18278;
var map__18281__$1 = cljs.core.__destructure_map(map__18281);
var spec = map__18281__$1;
var ops = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18281__$1,new cljs.core.Keyword(null,"ops","ops",1237330063));
var transit_write_handlers = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18281__$1,new cljs.core.Keyword(null,"transit-write-handlers","transit-write-handlers",1886308716));
if(cljs.core.contains_QMARK_(extensions,key)){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("extension already registered",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),key,new cljs.core.Keyword(null,"spec","spec",347520401),spec], null));
} else {
}

return cljs.core.reduce_kv((function (state__$1,op_kw,op_handler){
if(cljs.core.truth_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state__$1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ops","ops",1237330063),op_kw], null)))){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("op already registered",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),key,new cljs.core.Keyword(null,"op","op",-1882987955),op_kw], null));
} else {
}

return cljs.core.assoc_in(state__$1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ops","ops",1237330063),op_kw], null),op_handler);
}),cljs.core.assoc_in(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"extensions","extensions",-1103629196),key], null),spec),ops);
});
shadow.remote.runtime.shared.add_extension = (function shadow$remote$runtime$shared$add_extension(p__18286,key,spec){
var map__18287 = p__18286;
var map__18287__$1 = cljs.core.__destructure_map(map__18287);
var runtime = map__18287__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18287__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(state_ref,shadow.remote.runtime.shared.add_extension_STAR_,key,spec);

var temp__5829__auto___18642 = new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125).cljs$core$IFn$_invoke$arity$1(spec);
if((temp__5829__auto___18642 == null)){
} else {
var on_welcome_18643 = temp__5829__auto___18642;
if(cljs.core.truth_(new cljs.core.Keyword(null,"welcome","welcome",-578152123).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref)))){
(on_welcome_18643.cljs$core$IFn$_invoke$arity$0 ? on_welcome_18643.cljs$core$IFn$_invoke$arity$0() : on_welcome_18643.call(null));
} else {
}
}

return runtime;
});
shadow.remote.runtime.shared.add_defaults = (function shadow$remote$runtime$shared$add_defaults(runtime){
return shadow.remote.runtime.shared.add_extension(runtime,new cljs.core.Keyword("shadow.remote.runtime.shared","defaults","shadow.remote.runtime.shared/defaults",-1821257543),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"welcome","welcome",-578152123),(function (p1__18297_SHARP_){
return shadow.remote.runtime.shared.welcome(runtime,p1__18297_SHARP_);
}),new cljs.core.Keyword(null,"unknown-relay-op","unknown-relay-op",170832753),(function (p1__18299_SHARP_){
return shadow.remote.runtime.shared.unknown_relay_op(p1__18299_SHARP_);
}),new cljs.core.Keyword(null,"unknown-op","unknown-op",1900385996),(function (p1__18300_SHARP_){
return shadow.remote.runtime.shared.unknown_op(p1__18300_SHARP_);
}),new cljs.core.Keyword(null,"ping","ping",-1670114784),(function (p1__18301_SHARP_){
return shadow.remote.runtime.shared.ping(runtime,p1__18301_SHARP_);
}),new cljs.core.Keyword(null,"request-supported-ops","request-supported-ops",-1034994502),(function (p1__18303_SHARP_){
return shadow.remote.runtime.shared.request_supported_ops(runtime,p1__18303_SHARP_);
})], null)], null));
});
shadow.remote.runtime.shared.del_extension_STAR_ = (function shadow$remote$runtime$shared$del_extension_STAR_(state,key){
var ext = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"extensions","extensions",-1103629196),key], null));
if(cljs.core.not(ext)){
return state;
} else {
return cljs.core.reduce_kv((function (state__$1,op_kw,op_handler){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(state__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ops","ops",1237330063)], null),cljs.core.dissoc,op_kw);
}),cljs.core.update.cljs$core$IFn$_invoke$arity$4(state,new cljs.core.Keyword(null,"extensions","extensions",-1103629196),cljs.core.dissoc,key),new cljs.core.Keyword(null,"ops","ops",1237330063).cljs$core$IFn$_invoke$arity$1(ext));
}
});
shadow.remote.runtime.shared.del_extension = (function shadow$remote$runtime$shared$del_extension(p__18337,key){
var map__18338 = p__18337;
var map__18338__$1 = cljs.core.__destructure_map(map__18338);
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18338__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(state_ref,shadow.remote.runtime.shared.del_extension_STAR_,key);
});
shadow.remote.runtime.shared.unhandled_call_result = (function shadow$remote$runtime$shared$unhandled_call_result(call_config,msg){
return console.warn("unhandled call result",msg,call_config);
});
shadow.remote.runtime.shared.unhandled_client_not_found = (function shadow$remote$runtime$shared$unhandled_client_not_found(p__18346,msg){
var map__18347 = p__18346;
var map__18347__$1 = cljs.core.__destructure_map(map__18347);
var runtime = map__18347__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18347__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
return shadow.remote.runtime.shared.trigger_BANG_.cljs$core$IFn$_invoke$arity$variadic(runtime,new cljs.core.Keyword(null,"on-client-not-found","on-client-not-found",-642452849),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([msg], 0));
});
shadow.remote.runtime.shared.reply_unknown_op = (function shadow$remote$runtime$shared$reply_unknown_op(runtime,msg){
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"unknown-op","unknown-op",1900385996),new cljs.core.Keyword(null,"msg","msg",-1386103444),msg], null));
});
shadow.remote.runtime.shared.process = (function shadow$remote$runtime$shared$process(p__18357,p__18358){
var map__18360 = p__18357;
var map__18360__$1 = cljs.core.__destructure_map(map__18360);
var runtime = map__18360__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18360__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
var map__18361 = p__18358;
var map__18361__$1 = cljs.core.__destructure_map(map__18361);
var msg = map__18361__$1;
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18361__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var call_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18361__$1,new cljs.core.Keyword(null,"call-id","call-id",1043012968));
var state = cljs.core.deref(state_ref);
var op_handler = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ops","ops",1237330063),op], null));
if(cljs.core.truth_(call_id)){
var cfg = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-handlers","call-handlers",386605551),call_id], null));
var call_handler = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cfg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"handlers","handlers",79528781),op], null));
if(cljs.core.truth_(call_handler)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(state_ref,cljs.core.update,new cljs.core.Keyword(null,"call-handlers","call-handlers",386605551),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([call_id], 0));

return (call_handler.cljs$core$IFn$_invoke$arity$1 ? call_handler.cljs$core$IFn$_invoke$arity$1(msg) : call_handler.call(null,msg));
} else {
if(cljs.core.truth_(op_handler)){
return (op_handler.cljs$core$IFn$_invoke$arity$1 ? op_handler.cljs$core$IFn$_invoke$arity$1(msg) : op_handler.call(null,msg));
} else {
return shadow.remote.runtime.shared.unhandled_call_result(cfg,msg);

}
}
} else {
if(cljs.core.truth_(op_handler)){
return (op_handler.cljs$core$IFn$_invoke$arity$1 ? op_handler.cljs$core$IFn$_invoke$arity$1(msg) : op_handler.call(null,msg));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-not-found","client-not-found",-1754042614),op)){
return shadow.remote.runtime.shared.unhandled_client_not_found(runtime,msg);
} else {
return shadow.remote.runtime.shared.reply_unknown_op(runtime,msg);

}
}
}
});
shadow.remote.runtime.shared.run_on_idle = (function shadow$remote$runtime$shared$run_on_idle(state_ref){
var seq__18375 = cljs.core.seq(cljs.core.vals(new cljs.core.Keyword(null,"extensions","extensions",-1103629196).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref))));
var chunk__18377 = null;
var count__18378 = (0);
var i__18379 = (0);
while(true){
if((i__18379 < count__18378)){
var map__18433 = chunk__18377.cljs$core$IIndexed$_nth$arity$2(null,i__18379);
var map__18433__$1 = cljs.core.__destructure_map(map__18433);
var on_idle = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18433__$1,new cljs.core.Keyword(null,"on-idle","on-idle",2044706602));
if(cljs.core.truth_(on_idle)){
(on_idle.cljs$core$IFn$_invoke$arity$0 ? on_idle.cljs$core$IFn$_invoke$arity$0() : on_idle.call(null));


var G__18743 = seq__18375;
var G__18744 = chunk__18377;
var G__18745 = count__18378;
var G__18746 = (i__18379 + (1));
seq__18375 = G__18743;
chunk__18377 = G__18744;
count__18378 = G__18745;
i__18379 = G__18746;
continue;
} else {
var G__18747 = seq__18375;
var G__18748 = chunk__18377;
var G__18749 = count__18378;
var G__18750 = (i__18379 + (1));
seq__18375 = G__18747;
chunk__18377 = G__18748;
count__18378 = G__18749;
i__18379 = G__18750;
continue;
}
} else {
var temp__5825__auto__ = cljs.core.seq(seq__18375);
if(temp__5825__auto__){
var seq__18375__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__18375__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__18375__$1);
var G__18753 = cljs.core.chunk_rest(seq__18375__$1);
var G__18754 = c__5673__auto__;
var G__18755 = cljs.core.count(c__5673__auto__);
var G__18756 = (0);
seq__18375 = G__18753;
chunk__18377 = G__18754;
count__18378 = G__18755;
i__18379 = G__18756;
continue;
} else {
var map__18450 = cljs.core.first(seq__18375__$1);
var map__18450__$1 = cljs.core.__destructure_map(map__18450);
var on_idle = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18450__$1,new cljs.core.Keyword(null,"on-idle","on-idle",2044706602));
if(cljs.core.truth_(on_idle)){
(on_idle.cljs$core$IFn$_invoke$arity$0 ? on_idle.cljs$core$IFn$_invoke$arity$0() : on_idle.call(null));


var G__18760 = cljs.core.next(seq__18375__$1);
var G__18761 = null;
var G__18762 = (0);
var G__18763 = (0);
seq__18375 = G__18760;
chunk__18377 = G__18761;
count__18378 = G__18762;
i__18379 = G__18763;
continue;
} else {
var G__18769 = cljs.core.next(seq__18375__$1);
var G__18770 = null;
var G__18771 = (0);
var G__18772 = (0);
seq__18375 = G__18769;
chunk__18377 = G__18770;
count__18378 = G__18771;
i__18379 = G__18772;
continue;
}
}
} else {
return null;
}
}
break;
}
});

//# sourceMappingURL=shadow.remote.runtime.shared.js.map
