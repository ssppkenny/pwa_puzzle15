goog.provide('shadow.remote.runtime.tap_support');
shadow.remote.runtime.tap_support.tap_subscribe = (function shadow$remote$runtime$tap_support$tap_subscribe(p__22859,p__22860){
var map__22861 = p__22859;
var map__22861__$1 = cljs.core.__destructure_map(map__22861);
var svc = map__22861__$1;
var subs_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22861__$1,new cljs.core.Keyword(null,"subs-ref","subs-ref",-1355989911));
var obj_support = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22861__$1,new cljs.core.Keyword(null,"obj-support","obj-support",1522559229));
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22861__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var map__22862 = p__22860;
var map__22862__$1 = cljs.core.__destructure_map(map__22862);
var msg = map__22862__$1;
var from = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22862__$1,new cljs.core.Keyword(null,"from","from",1815293044));
var summary = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22862__$1,new cljs.core.Keyword(null,"summary","summary",380847952));
var history__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22862__$1,new cljs.core.Keyword(null,"history","history",-247395220));
var num = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__22862__$1,new cljs.core.Keyword(null,"num","num",1985240673),(10));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(subs_ref,cljs.core.assoc,from,msg);

if(cljs.core.truth_(history__$1)){
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"tap-subscribed","tap-subscribed",-1882247432),new cljs.core.Keyword(null,"history","history",-247395220),cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (oid){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"oid","oid",-768692334),oid,new cljs.core.Keyword(null,"summary","summary",380847952),shadow.remote.runtime.obj_support.obj_describe_STAR_(obj_support,oid)], null);
}),shadow.remote.runtime.obj_support.get_tap_history(obj_support,num)))], null));
} else {
return null;
}
});
shadow.remote.runtime.tap_support.tap_unsubscribe = (function shadow$remote$runtime$tap_support$tap_unsubscribe(p__22882,p__22883){
var map__22885 = p__22882;
var map__22885__$1 = cljs.core.__destructure_map(map__22885);
var subs_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22885__$1,new cljs.core.Keyword(null,"subs-ref","subs-ref",-1355989911));
var map__22886 = p__22883;
var map__22886__$1 = cljs.core.__destructure_map(map__22886);
var from = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22886__$1,new cljs.core.Keyword(null,"from","from",1815293044));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(subs_ref,cljs.core.dissoc,from);
});
shadow.remote.runtime.tap_support.request_tap_history = (function shadow$remote$runtime$tap_support$request_tap_history(p__22895,p__22896){
var map__22898 = p__22895;
var map__22898__$1 = cljs.core.__destructure_map(map__22898);
var obj_support = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22898__$1,new cljs.core.Keyword(null,"obj-support","obj-support",1522559229));
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22898__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var map__22899 = p__22896;
var map__22899__$1 = cljs.core.__destructure_map(map__22899);
var msg = map__22899__$1;
var num = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__22899__$1,new cljs.core.Keyword(null,"num","num",1985240673),(10));
var tap_ids = shadow.remote.runtime.obj_support.get_tap_history(obj_support,num);
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"tap-history","tap-history",-282803347),new cljs.core.Keyword(null,"oids","oids",-1580877688),tap_ids], null));
});
shadow.remote.runtime.tap_support.tool_disconnect = (function shadow$remote$runtime$tap_support$tool_disconnect(p__22905,tid){
var map__22906 = p__22905;
var map__22906__$1 = cljs.core.__destructure_map(map__22906);
var svc = map__22906__$1;
var subs_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22906__$1,new cljs.core.Keyword(null,"subs-ref","subs-ref",-1355989911));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(subs_ref,cljs.core.dissoc,tid);
});
shadow.remote.runtime.tap_support.start = (function shadow$remote$runtime$tap_support$start(runtime,obj_support){
var subs_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var tap_fn = (function shadow$remote$runtime$tap_support$start_$_runtime_tap(obj){
if((!((obj == null)))){
var oid = shadow.remote.runtime.obj_support.register(obj_support,obj,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"from","from",1815293044),new cljs.core.Keyword(null,"tap","tap",-1086702463)], null));
var seq__22929 = cljs.core.seq(cljs.core.deref(subs_ref));
var chunk__22930 = null;
var count__22931 = (0);
var i__22932 = (0);
while(true){
if((i__22932 < count__22931)){
var vec__22955 = chunk__22930.cljs$core$IIndexed$_nth$arity$2(null,i__22932);
var tid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22955,(0),null);
var tap_config = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22955,(1),null);
shadow.remote.runtime.api.relay_msg(runtime,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"tap","tap",-1086702463),new cljs.core.Keyword(null,"to","to",192099007),tid,new cljs.core.Keyword(null,"oid","oid",-768692334),oid], null));


var G__22970 = seq__22929;
var G__22971 = chunk__22930;
var G__22972 = count__22931;
var G__22973 = (i__22932 + (1));
seq__22929 = G__22970;
chunk__22930 = G__22971;
count__22931 = G__22972;
i__22932 = G__22973;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__22929);
if(temp__5825__auto__){
var seq__22929__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22929__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__22929__$1);
var G__22974 = cljs.core.chunk_rest(seq__22929__$1);
var G__22975 = c__5673__auto__;
var G__22976 = cljs.core.count(c__5673__auto__);
var G__22977 = (0);
seq__22929 = G__22974;
chunk__22930 = G__22975;
count__22931 = G__22976;
i__22932 = G__22977;
continue;
} else {
var vec__22958 = cljs.core.first(seq__22929__$1);
var tid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22958,(0),null);
var tap_config = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22958,(1),null);
shadow.remote.runtime.api.relay_msg(runtime,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"tap","tap",-1086702463),new cljs.core.Keyword(null,"to","to",192099007),tid,new cljs.core.Keyword(null,"oid","oid",-768692334),oid], null));


var G__22978 = cljs.core.next(seq__22929__$1);
var G__22979 = null;
var G__22980 = (0);
var G__22981 = (0);
seq__22929 = G__22978;
chunk__22930 = G__22979;
count__22931 = G__22980;
i__22932 = G__22981;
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
shadow.remote.runtime.api.add_extension(runtime,new cljs.core.Keyword("shadow.remote.runtime.tap-support","ext","shadow.remote.runtime.tap-support/ext",1019069674),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"tap-subscribe","tap-subscribe",411179050),(function (p1__22908_SHARP_){
return shadow.remote.runtime.tap_support.tap_subscribe(svc,p1__22908_SHARP_);
}),new cljs.core.Keyword(null,"tap-unsubscribe","tap-unsubscribe",1183890755),(function (p1__22909_SHARP_){
return shadow.remote.runtime.tap_support.tap_unsubscribe(svc,p1__22909_SHARP_);
}),new cljs.core.Keyword(null,"request-tap-history","request-tap-history",-670837812),(function (p1__22910_SHARP_){
return shadow.remote.runtime.tap_support.request_tap_history(svc,p1__22910_SHARP_);
})], null),new cljs.core.Keyword(null,"on-tool-disconnect","on-tool-disconnect",693464366),(function (p1__22911_SHARP_){
return shadow.remote.runtime.tap_support.tool_disconnect(svc,p1__22911_SHARP_);
})], null));

cljs.core.add_tap(tap_fn);

return svc;
});
shadow.remote.runtime.tap_support.stop = (function shadow$remote$runtime$tap_support$stop(p__22965){
var map__22966 = p__22965;
var map__22966__$1 = cljs.core.__destructure_map(map__22966);
var svc = map__22966__$1;
var tap_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22966__$1,new cljs.core.Keyword(null,"tap-fn","tap-fn",1573556461));
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22966__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
cljs.core.remove_tap(tap_fn);

return shadow.remote.runtime.api.del_extension(runtime,new cljs.core.Keyword("shadow.remote.runtime.tap-support","ext","shadow.remote.runtime.tap-support/ext",1019069674));
});

//# sourceMappingURL=shadow.remote.runtime.tap_support.js.map
