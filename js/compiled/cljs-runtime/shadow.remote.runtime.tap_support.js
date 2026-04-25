goog.provide('shadow.remote.runtime.tap_support');
shadow.remote.runtime.tap_support.tap_subscribe = (function shadow$remote$runtime$tap_support$tap_subscribe(p__15264,p__15265){
var map__15267 = p__15264;
var map__15267__$1 = cljs.core.__destructure_map(map__15267);
var svc = map__15267__$1;
var subs_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15267__$1,new cljs.core.Keyword(null,"subs-ref","subs-ref",-1355989911));
var obj_support = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15267__$1,new cljs.core.Keyword(null,"obj-support","obj-support",1522559229));
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15267__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var map__15268 = p__15265;
var map__15268__$1 = cljs.core.__destructure_map(map__15268);
var msg = map__15268__$1;
var from = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15268__$1,new cljs.core.Keyword(null,"from","from",1815293044));
var summary = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15268__$1,new cljs.core.Keyword(null,"summary","summary",380847952));
var history__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15268__$1,new cljs.core.Keyword(null,"history","history",-247395220));
var num = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__15268__$1,new cljs.core.Keyword(null,"num","num",1985240673),(10));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(subs_ref,cljs.core.assoc,from,msg);

if(cljs.core.truth_(history__$1)){
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"tap-subscribed","tap-subscribed",-1882247432),new cljs.core.Keyword(null,"history","history",-247395220),cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (oid){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"oid","oid",-768692334),oid,new cljs.core.Keyword(null,"summary","summary",380847952),shadow.remote.runtime.obj_support.obj_describe_STAR_(obj_support,oid)], null);
}),shadow.remote.runtime.obj_support.get_tap_history(obj_support,num)))], null));
} else {
return null;
}
});
shadow.remote.runtime.tap_support.tap_unsubscribe = (function shadow$remote$runtime$tap_support$tap_unsubscribe(p__15278,p__15279){
var map__15280 = p__15278;
var map__15280__$1 = cljs.core.__destructure_map(map__15280);
var subs_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15280__$1,new cljs.core.Keyword(null,"subs-ref","subs-ref",-1355989911));
var map__15282 = p__15279;
var map__15282__$1 = cljs.core.__destructure_map(map__15282);
var from = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15282__$1,new cljs.core.Keyword(null,"from","from",1815293044));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(subs_ref,cljs.core.dissoc,from);
});
shadow.remote.runtime.tap_support.request_tap_history = (function shadow$remote$runtime$tap_support$request_tap_history(p__15284,p__15285){
var map__15286 = p__15284;
var map__15286__$1 = cljs.core.__destructure_map(map__15286);
var obj_support = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15286__$1,new cljs.core.Keyword(null,"obj-support","obj-support",1522559229));
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15286__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var map__15287 = p__15285;
var map__15287__$1 = cljs.core.__destructure_map(map__15287);
var msg = map__15287__$1;
var num = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__15287__$1,new cljs.core.Keyword(null,"num","num",1985240673),(10));
var tap_ids = shadow.remote.runtime.obj_support.get_tap_history(obj_support,num);
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"tap-history","tap-history",-282803347),new cljs.core.Keyword(null,"oids","oids",-1580877688),tap_ids], null));
});
shadow.remote.runtime.tap_support.tool_disconnect = (function shadow$remote$runtime$tap_support$tool_disconnect(p__15292,tid){
var map__15293 = p__15292;
var map__15293__$1 = cljs.core.__destructure_map(map__15293);
var svc = map__15293__$1;
var subs_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15293__$1,new cljs.core.Keyword(null,"subs-ref","subs-ref",-1355989911));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(subs_ref,cljs.core.dissoc,tid);
});
shadow.remote.runtime.tap_support.start = (function shadow$remote$runtime$tap_support$start(runtime,obj_support){
var subs_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var tap_fn = (function shadow$remote$runtime$tap_support$start_$_runtime_tap(obj){
if((!((obj == null)))){
var oid = shadow.remote.runtime.obj_support.register(obj_support,obj,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"from","from",1815293044),new cljs.core.Keyword(null,"tap","tap",-1086702463)], null));
var seq__15301 = cljs.core.seq(cljs.core.deref(subs_ref));
var chunk__15302 = null;
var count__15303 = (0);
var i__15304 = (0);
while(true){
if((i__15304 < count__15303)){
var vec__15314 = chunk__15302.cljs$core$IIndexed$_nth$arity$2(null,i__15304);
var tid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15314,(0),null);
var tap_config = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15314,(1),null);
shadow.remote.runtime.api.relay_msg(runtime,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"tap","tap",-1086702463),new cljs.core.Keyword(null,"to","to",192099007),tid,new cljs.core.Keyword(null,"oid","oid",-768692334),oid], null));


var G__15323 = seq__15301;
var G__15324 = chunk__15302;
var G__15325 = count__15303;
var G__15326 = (i__15304 + (1));
seq__15301 = G__15323;
chunk__15302 = G__15324;
count__15303 = G__15325;
i__15304 = G__15326;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__15301);
if(temp__5804__auto__){
var seq__15301__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__15301__$1)){
var c__5568__auto__ = cljs.core.chunk_first(seq__15301__$1);
var G__15327 = cljs.core.chunk_rest(seq__15301__$1);
var G__15328 = c__5568__auto__;
var G__15329 = cljs.core.count(c__5568__auto__);
var G__15330 = (0);
seq__15301 = G__15327;
chunk__15302 = G__15328;
count__15303 = G__15329;
i__15304 = G__15330;
continue;
} else {
var vec__15317 = cljs.core.first(seq__15301__$1);
var tid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15317,(0),null);
var tap_config = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15317,(1),null);
shadow.remote.runtime.api.relay_msg(runtime,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"tap","tap",-1086702463),new cljs.core.Keyword(null,"to","to",192099007),tid,new cljs.core.Keyword(null,"oid","oid",-768692334),oid], null));


var G__15331 = cljs.core.next(seq__15301__$1);
var G__15332 = null;
var G__15333 = (0);
var G__15334 = (0);
seq__15301 = G__15331;
chunk__15302 = G__15332;
count__15303 = G__15333;
i__15304 = G__15334;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return null;
}
});
var svc = new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime,new cljs.core.Keyword(null,"obj-support","obj-support",1522559229),obj_support,new cljs.core.Keyword(null,"tap-fn","tap-fn",1573556461),tap_fn,new cljs.core.Keyword(null,"subs-ref","subs-ref",-1355989911),subs_ref], null);
shadow.remote.runtime.api.add_extension(runtime,new cljs.core.Keyword("shadow.remote.runtime.tap-support","ext","shadow.remote.runtime.tap-support/ext",1019069674),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"tap-subscribe","tap-subscribe",411179050),(function (p1__15295_SHARP_){
return shadow.remote.runtime.tap_support.tap_subscribe(svc,p1__15295_SHARP_);
}),new cljs.core.Keyword(null,"tap-unsubscribe","tap-unsubscribe",1183890755),(function (p1__15296_SHARP_){
return shadow.remote.runtime.tap_support.tap_unsubscribe(svc,p1__15296_SHARP_);
}),new cljs.core.Keyword(null,"request-tap-history","request-tap-history",-670837812),(function (p1__15297_SHARP_){
return shadow.remote.runtime.tap_support.request_tap_history(svc,p1__15297_SHARP_);
})], null),new cljs.core.Keyword(null,"on-tool-disconnect","on-tool-disconnect",693464366),(function (p1__15298_SHARP_){
return shadow.remote.runtime.tap_support.tool_disconnect(svc,p1__15298_SHARP_);
})], null));

cljs.core.add_tap(tap_fn);

return svc;
});
shadow.remote.runtime.tap_support.stop = (function shadow$remote$runtime$tap_support$stop(p__15321){
var map__15322 = p__15321;
var map__15322__$1 = cljs.core.__destructure_map(map__15322);
var svc = map__15322__$1;
var tap_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15322__$1,new cljs.core.Keyword(null,"tap-fn","tap-fn",1573556461));
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15322__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
cljs.core.remove_tap(tap_fn);

return shadow.remote.runtime.api.del_extension(runtime,new cljs.core.Keyword("shadow.remote.runtime.tap-support","ext","shadow.remote.runtime.tap-support/ext",1019069674));
});

//# sourceMappingURL=shadow.remote.runtime.tap_support.js.map
