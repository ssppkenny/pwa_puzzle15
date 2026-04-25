goog.provide('shadow.remote.runtime.shared');
shadow.remote.runtime.shared.init_state = (function shadow$remote$runtime$shared$init_state(client_info){
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"extensions","extensions",-1103629196),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"ops","ops",1237330063),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"client-info","client-info",1958982504),client_info,new cljs.core.Keyword(null,"call-id-seq","call-id-seq",-1679248218),(0),new cljs.core.Keyword(null,"call-handlers","call-handlers",386605551),cljs.core.PersistentArrayMap.EMPTY], null);
});
shadow.remote.runtime.shared.now = (function shadow$remote$runtime$shared$now(){
return Date.now();
});
shadow.remote.runtime.shared.get_client_id = (function shadow$remote$runtime$shared$get_client_id(p__11862){
var map__11864 = p__11862;
var map__11864__$1 = cljs.core.__destructure_map(map__11864);
var runtime = map__11864__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__11864__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
var or__5045__auto__ = new cljs.core.Keyword(null,"client-id","client-id",-464622140).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref));
if(cljs.core.truth_(or__5045__auto__)){
return or__5045__auto__;
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("runtime has no assigned runtime-id",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime], null));
}
});
shadow.remote.runtime.shared.relay_msg = (function shadow$remote$runtime$shared$relay_msg(runtime,msg){
var self_id_12086 = shadow.remote.runtime.shared.get_client_id(runtime);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"to","to",192099007).cljs$core$IFn$_invoke$arity$1(msg),self_id_12086)){
shadow.remote.runtime.api.relay_msg(runtime,msg);
} else {
Promise.resolve((1)).then((function (){
var G__11884 = runtime;
var G__11885 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"from","from",1815293044),self_id_12086);
return (shadow.remote.runtime.shared.process.cljs$core$IFn$_invoke$arity$2 ? shadow.remote.runtime.shared.process.cljs$core$IFn$_invoke$arity$2(G__11884,G__11885) : shadow.remote.runtime.shared.process.call(null,G__11884,G__11885));
}));
}

return msg;
});
shadow.remote.runtime.shared.reply = (function shadow$remote$runtime$shared$reply(runtime,p__11907,res){
var map__11908 = p__11907;
var map__11908__$1 = cljs.core.__destructure_map(map__11908);
var call_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__11908__$1,new cljs.core.Keyword(null,"call-id","call-id",1043012968));
var from = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__11908__$1,new cljs.core.Keyword(null,"from","from",1815293044));
var res__$1 = (function (){var G__11911 = res;
var G__11911__$1 = (cljs.core.truth_(call_id)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__11911,new cljs.core.Keyword(null,"call-id","call-id",1043012968),call_id):G__11911);
if(cljs.core.truth_(from)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__11911__$1,new cljs.core.Keyword(null,"to","to",192099007),from);
} else {
return G__11911__$1;
}
})();
return shadow.remote.runtime.api.relay_msg(runtime,res__$1);
});
shadow.remote.runtime.shared.call = (function shadow$remote$runtime$shared$call(var_args){
var G__11921 = arguments.length;
switch (G__11921) {
case 3:
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3 = (function (runtime,msg,handlers){
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$4(runtime,msg,handlers,(0));
}));

(shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$4 = (function (p__11929,msg,handlers,timeout_after_ms){
var map__11931 = p__11929;
var map__11931__$1 = cljs.core.__destructure_map(map__11931);
var runtime = map__11931__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__11931__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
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
var args__5775__auto__ = [];
var len__5769__auto___12124 = arguments.length;
var i__5770__auto___12125 = (0);
while(true){
if((i__5770__auto___12125 < len__5769__auto___12124)){
args__5775__auto__.push((arguments[i__5770__auto___12125]));

var G__12127 = (i__5770__auto___12125 + (1));
i__5770__auto___12125 = G__12127;
continue;
} else {
}
break;
}

var argseq__5776__auto__ = ((((2) < args__5775__auto__.length))?(new cljs.core.IndexedSeq(args__5775__auto__.slice((2)),(0),null)):null);
return shadow.remote.runtime.shared.trigger_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5776__auto__);
});

(shadow.remote.runtime.shared.trigger_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (p__11946,ev,args){
var map__11947 = p__11946;
var map__11947__$1 = cljs.core.__destructure_map(map__11947);
var runtime = map__11947__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__11947__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
var seq__11948 = cljs.core.seq(cljs.core.vals(new cljs.core.Keyword(null,"extensions","extensions",-1103629196).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref))));
var chunk__11952 = null;
var count__11953 = (0);
var i__11954 = (0);
while(true){
if((i__11954 < count__11953)){
var ext = chunk__11952.cljs$core$IIndexed$_nth$arity$2(null,i__11954);
var ev_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(ext,ev);
if(cljs.core.truth_(ev_fn)){
cljs.core.apply.cljs$core$IFn$_invoke$arity$2(ev_fn,args);


var G__12132 = seq__11948;
var G__12133 = chunk__11952;
var G__12134 = count__11953;
var G__12135 = (i__11954 + (1));
seq__11948 = G__12132;
chunk__11952 = G__12133;
count__11953 = G__12134;
i__11954 = G__12135;
continue;
} else {
var G__12136 = seq__11948;
var G__12137 = chunk__11952;
var G__12138 = count__11953;
var G__12139 = (i__11954 + (1));
seq__11948 = G__12136;
chunk__11952 = G__12137;
count__11953 = G__12138;
i__11954 = G__12139;
continue;
}
} else {
var temp__5804__auto__ = cljs.core.seq(seq__11948);
if(temp__5804__auto__){
var seq__11948__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__11948__$1)){
var c__5568__auto__ = cljs.core.chunk_first(seq__11948__$1);
var G__12140 = cljs.core.chunk_rest(seq__11948__$1);
var G__12141 = c__5568__auto__;
var G__12142 = cljs.core.count(c__5568__auto__);
var G__12143 = (0);
seq__11948 = G__12140;
chunk__11952 = G__12141;
count__11953 = G__12142;
i__11954 = G__12143;
continue;
} else {
var ext = cljs.core.first(seq__11948__$1);
var ev_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(ext,ev);
if(cljs.core.truth_(ev_fn)){
cljs.core.apply.cljs$core$IFn$_invoke$arity$2(ev_fn,args);


var G__12145 = cljs.core.next(seq__11948__$1);
var G__12146 = null;
var G__12147 = (0);
var G__12148 = (0);
seq__11948 = G__12145;
chunk__11952 = G__12146;
count__11953 = G__12147;
i__11954 = G__12148;
continue;
} else {
var G__12149 = cljs.core.next(seq__11948__$1);
var G__12150 = null;
var G__12151 = (0);
var G__12152 = (0);
seq__11948 = G__12149;
chunk__11952 = G__12150;
count__11953 = G__12151;
i__11954 = G__12152;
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
(shadow.remote.runtime.shared.trigger_BANG_.cljs$lang$applyTo = (function (seq11937){
var G__11938 = cljs.core.first(seq11937);
var seq11937__$1 = cljs.core.next(seq11937);
var G__11939 = cljs.core.first(seq11937__$1);
var seq11937__$2 = cljs.core.next(seq11937__$1);
var self__5754__auto__ = this;
return self__5754__auto__.cljs$core$IFn$_invoke$arity$variadic(G__11938,G__11939,seq11937__$2);
}));

shadow.remote.runtime.shared.welcome = (function shadow$remote$runtime$shared$welcome(p__11977,p__11978){
var map__11979 = p__11977;
var map__11979__$1 = cljs.core.__destructure_map(map__11979);
var runtime = map__11979__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__11979__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
var map__11980 = p__11978;
var map__11980__$1 = cljs.core.__destructure_map(map__11980);
var msg = map__11980__$1;
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__11980__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(state_ref,cljs.core.assoc,new cljs.core.Keyword(null,"client-id","client-id",-464622140),client_id);

var map__11989 = cljs.core.deref(state_ref);
var map__11989__$1 = cljs.core.__destructure_map(map__11989);
var client_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__11989__$1,new cljs.core.Keyword(null,"client-info","client-info",1958982504));
var extensions = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__11989__$1,new cljs.core.Keyword(null,"extensions","extensions",-1103629196));
shadow.remote.runtime.shared.relay_msg(runtime,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"hello","hello",-245025397),new cljs.core.Keyword(null,"client-info","client-info",1958982504),client_info], null));

return shadow.remote.runtime.shared.trigger_BANG_(runtime,new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125));
});
shadow.remote.runtime.shared.ping = (function shadow$remote$runtime$shared$ping(runtime,msg){
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"pong","pong",-172484958)], null));
});
shadow.remote.runtime.shared.request_supported_ops = (function shadow$remote$runtime$shared$request_supported_ops(p__11994,msg){
var map__11995 = p__11994;
var map__11995__$1 = cljs.core.__destructure_map(map__11995);
var runtime = map__11995__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__11995__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"supported-ops","supported-ops",337914702),new cljs.core.Keyword(null,"ops","ops",1237330063),cljs.core.disj.cljs$core$IFn$_invoke$arity$variadic(cljs.core.set(cljs.core.keys(new cljs.core.Keyword(null,"ops","ops",1237330063).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref)))),new cljs.core.Keyword(null,"welcome","welcome",-578152123),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"unknown-relay-op","unknown-relay-op",170832753),new cljs.core.Keyword(null,"unknown-op","unknown-op",1900385996),new cljs.core.Keyword(null,"request-supported-ops","request-supported-ops",-1034994502),new cljs.core.Keyword(null,"tool-disconnect","tool-disconnect",189103996)], 0))], null));
});
shadow.remote.runtime.shared.unknown_relay_op = (function shadow$remote$runtime$shared$unknown_relay_op(msg){
return console.warn("unknown-relay-op",msg);
});
shadow.remote.runtime.shared.unknown_op = (function shadow$remote$runtime$shared$unknown_op(msg){
return console.warn("unknown-op",msg);
});
shadow.remote.runtime.shared.add_extension_STAR_ = (function shadow$remote$runtime$shared$add_extension_STAR_(p__12005,key,p__12006){
var map__12009 = p__12005;
var map__12009__$1 = cljs.core.__destructure_map(map__12009);
var state = map__12009__$1;
var extensions = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__12009__$1,new cljs.core.Keyword(null,"extensions","extensions",-1103629196));
var map__12010 = p__12006;
var map__12010__$1 = cljs.core.__destructure_map(map__12010);
var spec = map__12010__$1;
var ops = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__12010__$1,new cljs.core.Keyword(null,"ops","ops",1237330063));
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
shadow.remote.runtime.shared.add_extension = (function shadow$remote$runtime$shared$add_extension(p__12016,key,spec){
var map__12017 = p__12016;
var map__12017__$1 = cljs.core.__destructure_map(map__12017);
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__12017__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(state_ref,shadow.remote.runtime.shared.add_extension_STAR_,key,spec);
});
shadow.remote.runtime.shared.add_defaults = (function shadow$remote$runtime$shared$add_defaults(runtime){
return shadow.remote.runtime.shared.add_extension(runtime,new cljs.core.Keyword("shadow.remote.runtime.shared","defaults","shadow.remote.runtime.shared/defaults",-1821257543),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"welcome","welcome",-578152123),(function (p1__12018_SHARP_){
return shadow.remote.runtime.shared.welcome(runtime,p1__12018_SHARP_);
}),new cljs.core.Keyword(null,"unknown-relay-op","unknown-relay-op",170832753),(function (p1__12019_SHARP_){
return shadow.remote.runtime.shared.unknown_relay_op(p1__12019_SHARP_);
}),new cljs.core.Keyword(null,"unknown-op","unknown-op",1900385996),(function (p1__12020_SHARP_){
return shadow.remote.runtime.shared.unknown_op(p1__12020_SHARP_);
}),new cljs.core.Keyword(null,"ping","ping",-1670114784),(function (p1__12021_SHARP_){
return shadow.remote.runtime.shared.ping(runtime,p1__12021_SHARP_);
}),new cljs.core.Keyword(null,"request-supported-ops","request-supported-ops",-1034994502),(function (p1__12022_SHARP_){
return shadow.remote.runtime.shared.request_supported_ops(runtime,p1__12022_SHARP_);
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
shadow.remote.runtime.shared.del_extension = (function shadow$remote$runtime$shared$del_extension(p__12024,key){
var map__12025 = p__12024;
var map__12025__$1 = cljs.core.__destructure_map(map__12025);
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__12025__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(state_ref,shadow.remote.runtime.shared.del_extension_STAR_,key);
});
shadow.remote.runtime.shared.unhandled_call_result = (function shadow$remote$runtime$shared$unhandled_call_result(call_config,msg){
return console.warn("unhandled call result",msg,call_config);
});
shadow.remote.runtime.shared.unhandled_client_not_found = (function shadow$remote$runtime$shared$unhandled_client_not_found(p__12028,msg){
var map__12029 = p__12028;
var map__12029__$1 = cljs.core.__destructure_map(map__12029);
var runtime = map__12029__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__12029__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
return shadow.remote.runtime.shared.trigger_BANG_.cljs$core$IFn$_invoke$arity$variadic(runtime,new cljs.core.Keyword(null,"on-client-not-found","on-client-not-found",-642452849),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([msg], 0));
});
shadow.remote.runtime.shared.reply_unknown_op = (function shadow$remote$runtime$shared$reply_unknown_op(runtime,msg){
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"unknown-op","unknown-op",1900385996),new cljs.core.Keyword(null,"msg","msg",-1386103444),msg], null));
});
shadow.remote.runtime.shared.process = (function shadow$remote$runtime$shared$process(p__12037,p__12038){
var map__12040 = p__12037;
var map__12040__$1 = cljs.core.__destructure_map(map__12040);
var runtime = map__12040__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__12040__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
var map__12041 = p__12038;
var map__12041__$1 = cljs.core.__destructure_map(map__12041);
var msg = map__12041__$1;
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__12041__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var call_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__12041__$1,new cljs.core.Keyword(null,"call-id","call-id",1043012968));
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
var seq__12051 = cljs.core.seq(cljs.core.vals(new cljs.core.Keyword(null,"extensions","extensions",-1103629196).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref))));
var chunk__12053 = null;
var count__12054 = (0);
var i__12055 = (0);
while(true){
if((i__12055 < count__12054)){
var map__12069 = chunk__12053.cljs$core$IIndexed$_nth$arity$2(null,i__12055);
var map__12069__$1 = cljs.core.__destructure_map(map__12069);
var on_idle = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__12069__$1,new cljs.core.Keyword(null,"on-idle","on-idle",2044706602));
if(cljs.core.truth_(on_idle)){
(on_idle.cljs$core$IFn$_invoke$arity$0 ? on_idle.cljs$core$IFn$_invoke$arity$0() : on_idle.call(null));


var G__12263 = seq__12051;
var G__12264 = chunk__12053;
var G__12265 = count__12054;
var G__12266 = (i__12055 + (1));
seq__12051 = G__12263;
chunk__12053 = G__12264;
count__12054 = G__12265;
i__12055 = G__12266;
continue;
} else {
var G__12267 = seq__12051;
var G__12268 = chunk__12053;
var G__12269 = count__12054;
var G__12270 = (i__12055 + (1));
seq__12051 = G__12267;
chunk__12053 = G__12268;
count__12054 = G__12269;
i__12055 = G__12270;
continue;
}
} else {
var temp__5804__auto__ = cljs.core.seq(seq__12051);
if(temp__5804__auto__){
var seq__12051__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__12051__$1)){
var c__5568__auto__ = cljs.core.chunk_first(seq__12051__$1);
var G__12271 = cljs.core.chunk_rest(seq__12051__$1);
var G__12272 = c__5568__auto__;
var G__12273 = cljs.core.count(c__5568__auto__);
var G__12274 = (0);
seq__12051 = G__12271;
chunk__12053 = G__12272;
count__12054 = G__12273;
i__12055 = G__12274;
continue;
} else {
var map__12074 = cljs.core.first(seq__12051__$1);
var map__12074__$1 = cljs.core.__destructure_map(map__12074);
var on_idle = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__12074__$1,new cljs.core.Keyword(null,"on-idle","on-idle",2044706602));
if(cljs.core.truth_(on_idle)){
(on_idle.cljs$core$IFn$_invoke$arity$0 ? on_idle.cljs$core$IFn$_invoke$arity$0() : on_idle.call(null));


var G__12276 = cljs.core.next(seq__12051__$1);
var G__12277 = null;
var G__12278 = (0);
var G__12279 = (0);
seq__12051 = G__12276;
chunk__12053 = G__12277;
count__12054 = G__12278;
i__12055 = G__12279;
continue;
} else {
var G__12280 = cljs.core.next(seq__12051__$1);
var G__12281 = null;
var G__12282 = (0);
var G__12283 = (0);
seq__12051 = G__12280;
chunk__12053 = G__12281;
count__12054 = G__12282;
i__12055 = G__12283;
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
