goog.provide('shadow.cljs.devtools.client.browser');
shadow.cljs.devtools.client.browser.devtools_msg = (function shadow$cljs$devtools$client$browser$devtools_msg(var_args){
var args__5882__auto__ = [];
var len__5876__auto___24660 = arguments.length;
var i__5877__auto___24661 = (0);
while(true){
if((i__5877__auto___24661 < len__5876__auto___24660)){
args__5882__auto__.push((arguments[i__5877__auto___24661]));

var G__24662 = (i__5877__auto___24661 + (1));
i__5877__auto___24661 = G__24662;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((1) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((1)),(0),null)):null);
return shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5883__auto__);
});

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic = (function (msg,args){
if(shadow.cljs.devtools.client.env.log){
if(cljs.core.seq(shadow.cljs.devtools.client.env.log_style)){
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(""+"%cshadow-cljs: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)),shadow.cljs.devtools.client.env.log_style], null),args)));
} else {
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(""+"shadow-cljs: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg))], null),args)));
}
} else {
return null;
}
}));

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$applyTo = (function (seq23920){
var G__23921 = cljs.core.first(seq23920);
var seq23920__$1 = cljs.core.next(seq23920);
var self__5861__auto__ = this;
return self__5861__auto__.cljs$core$IFn$_invoke$arity$variadic(G__23921,seq23920__$1);
}));

shadow.cljs.devtools.client.browser.script_eval = (function shadow$cljs$devtools$client$browser$script_eval(code){
return goog.globalEval(code);
});
shadow.cljs.devtools.client.browser.do_js_load = (function shadow$cljs$devtools$client$browser$do_js_load(sources){
var seq__23926 = cljs.core.seq(sources);
var chunk__23927 = null;
var count__23928 = (0);
var i__23929 = (0);
while(true){
if((i__23929 < count__23928)){
var map__23941 = chunk__23927.cljs$core$IIndexed$_nth$arity$2(null,i__23929);
var map__23941__$1 = cljs.core.__destructure_map(map__23941);
var src = map__23941__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23941__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23941__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23941__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23941__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(js)+"\n//# sourceURL="+cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)));
}catch (e23942){var e_24665 = e23942;
if(shadow.cljs.devtools.client.env.log){
console.error((""+"Failed to load "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)),e_24665);
} else {
}

throw (new Error((""+"Failed to load "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)+": "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_24665.message))));
}

var G__24666 = seq__23926;
var G__24667 = chunk__23927;
var G__24668 = count__23928;
var G__24669 = (i__23929 + (1));
seq__23926 = G__24666;
chunk__23927 = G__24667;
count__23928 = G__24668;
i__23929 = G__24669;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__23926);
if(temp__5825__auto__){
var seq__23926__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__23926__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__23926__$1);
var G__24670 = cljs.core.chunk_rest(seq__23926__$1);
var G__24671 = c__5673__auto__;
var G__24672 = cljs.core.count(c__5673__auto__);
var G__24673 = (0);
seq__23926 = G__24670;
chunk__23927 = G__24671;
count__23928 = G__24672;
i__23929 = G__24673;
continue;
} else {
var map__23948 = cljs.core.first(seq__23926__$1);
var map__23948__$1 = cljs.core.__destructure_map(map__23948);
var src = map__23948__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23948__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23948__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23948__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23948__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(js)+"\n//# sourceURL="+cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)));
}catch (e23951){var e_24674 = e23951;
if(shadow.cljs.devtools.client.env.log){
console.error((""+"Failed to load "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)),e_24674);
} else {
}

throw (new Error((""+"Failed to load "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)+": "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_24674.message))));
}

var G__24675 = cljs.core.next(seq__23926__$1);
var G__24676 = null;
var G__24677 = (0);
var G__24678 = (0);
seq__23926 = G__24675;
chunk__23927 = G__24676;
count__23928 = G__24677;
i__23929 = G__24678;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.do_js_reload = (function shadow$cljs$devtools$client$browser$do_js_reload(msg,sources,complete_fn,failure_fn){
return shadow.cljs.devtools.client.env.do_js_reload.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(msg,new cljs.core.Keyword(null,"log-missing-fn","log-missing-fn",732676765),(function (fn_sym){
return null;
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"log-call-async","log-call-async",183826192),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg((""+"call async "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)));
}),new cljs.core.Keyword(null,"log-call","log-call",412404391),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)));
})], 0)),(function (next){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (next.cljs$core$IFn$_invoke$arity$0 ? next.cljs$core$IFn$_invoke$arity$0() : next.call(null));
}),complete_fn,failure_fn);
});
/**
 * when (require '["some-str" :as x]) is done at the REPL we need to manually call the shadow.js.require for it
 * since the file only adds the shadow$provide. only need to do this for shadow-js.
 */
shadow.cljs.devtools.client.browser.do_js_requires = (function shadow$cljs$devtools$client$browser$do_js_requires(js_requires){
var seq__23966 = cljs.core.seq(js_requires);
var chunk__23967 = null;
var count__23968 = (0);
var i__23969 = (0);
while(true){
if((i__23969 < count__23968)){
var js_ns = chunk__23967.cljs$core$IIndexed$_nth$arity$2(null,i__23969);
var require_str_24685 = (""+"var "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)+" = shadow.js.require(\""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)+"\");");
shadow.cljs.devtools.client.browser.script_eval(require_str_24685);


var G__24686 = seq__23966;
var G__24687 = chunk__23967;
var G__24688 = count__23968;
var G__24689 = (i__23969 + (1));
seq__23966 = G__24686;
chunk__23967 = G__24687;
count__23968 = G__24688;
i__23969 = G__24689;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__23966);
if(temp__5825__auto__){
var seq__23966__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__23966__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__23966__$1);
var G__24690 = cljs.core.chunk_rest(seq__23966__$1);
var G__24691 = c__5673__auto__;
var G__24692 = cljs.core.count(c__5673__auto__);
var G__24693 = (0);
seq__23966 = G__24690;
chunk__23967 = G__24691;
count__23968 = G__24692;
i__23969 = G__24693;
continue;
} else {
var js_ns = cljs.core.first(seq__23966__$1);
var require_str_24695 = (""+"var "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)+" = shadow.js.require(\""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)+"\");");
shadow.cljs.devtools.client.browser.script_eval(require_str_24695);


var G__24696 = cljs.core.next(seq__23966__$1);
var G__24697 = null;
var G__24698 = (0);
var G__24699 = (0);
seq__23966 = G__24696;
chunk__23967 = G__24697;
count__23968 = G__24698;
i__23969 = G__24699;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.handle_build_complete = (function shadow$cljs$devtools$client$browser$handle_build_complete(runtime,p__23978){
var map__23979 = p__23978;
var map__23979__$1 = cljs.core.__destructure_map(map__23979);
var msg = map__23979__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23979__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23979__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var warnings = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.distinct.cljs$core$IFn$_invoke$arity$1((function (){var iter__5628__auto__ = (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__23980(s__23981){
return (new cljs.core.LazySeq(null,(function (){
var s__23981__$1 = s__23981;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__23981__$1);
if(temp__5825__auto__){
var xs__6385__auto__ = temp__5825__auto__;
var map__23992 = cljs.core.first(xs__6385__auto__);
var map__23992__$1 = cljs.core.__destructure_map(map__23992);
var src = map__23992__$1;
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23992__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var warnings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23992__$1,new cljs.core.Keyword(null,"warnings","warnings",-735437651));
if(cljs.core.not(new cljs.core.Keyword(null,"from-jar","from-jar",1050932827).cljs$core$IFn$_invoke$arity$1(src))){
var iterys__5624__auto__ = ((function (s__23981__$1,map__23992,map__23992__$1,src,resource_name,warnings,xs__6385__auto__,temp__5825__auto__,map__23979,map__23979__$1,msg,info,reload_info){
return (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__23980_$_iter__23982(s__23983){
return (new cljs.core.LazySeq(null,((function (s__23981__$1,map__23992,map__23992__$1,src,resource_name,warnings,xs__6385__auto__,temp__5825__auto__,map__23979,map__23979__$1,msg,info,reload_info){
return (function (){
var s__23983__$1 = s__23983;
while(true){
var temp__5825__auto____$1 = cljs.core.seq(s__23983__$1);
if(temp__5825__auto____$1){
var s__23983__$2 = temp__5825__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__23983__$2)){
var c__5626__auto__ = cljs.core.chunk_first(s__23983__$2);
var size__5627__auto__ = cljs.core.count(c__5626__auto__);
var b__23985 = cljs.core.chunk_buffer(size__5627__auto__);
if((function (){var i__23984 = (0);
while(true){
if((i__23984 < size__5627__auto__)){
var warning = cljs.core._nth(c__5626__auto__,i__23984);
cljs.core.chunk_append(b__23985,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name));

var G__24717 = (i__23984 + (1));
i__23984 = G__24717;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__23985),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__23980_$_iter__23982(cljs.core.chunk_rest(s__23983__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__23985),null);
}
} else {
var warning = cljs.core.first(s__23983__$2);
return cljs.core.cons(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__23980_$_iter__23982(cljs.core.rest(s__23983__$2)));
}
} else {
return null;
}
break;
}
});})(s__23981__$1,map__23992,map__23992__$1,src,resource_name,warnings,xs__6385__auto__,temp__5825__auto__,map__23979,map__23979__$1,msg,info,reload_info))
,null,null));
});})(s__23981__$1,map__23992,map__23992__$1,src,resource_name,warnings,xs__6385__auto__,temp__5825__auto__,map__23979,map__23979__$1,msg,info,reload_info))
;
var fs__5625__auto__ = cljs.core.seq(iterys__5624__auto__(warnings));
if(fs__5625__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5625__auto__,shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__23980(cljs.core.rest(s__23981__$1)));
} else {
var G__24718 = cljs.core.rest(s__23981__$1);
s__23981__$1 = G__24718;
continue;
}
} else {
var G__24719 = cljs.core.rest(s__23981__$1);
s__23981__$1 = G__24719;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5628__auto__(new cljs.core.Keyword(null,"sources","sources",-321166424).cljs$core$IFn$_invoke$arity$1(info));
})()));
if(shadow.cljs.devtools.client.env.log){
var seq__24017_24720 = cljs.core.seq(warnings);
var chunk__24018_24721 = null;
var count__24019_24722 = (0);
var i__24020_24723 = (0);
while(true){
if((i__24020_24723 < count__24019_24722)){
var map__24032_24724 = chunk__24018_24721.cljs$core$IIndexed$_nth$arity$2(null,i__24020_24723);
var map__24032_24725__$1 = cljs.core.__destructure_map(map__24032_24724);
var w_24726 = map__24032_24725__$1;
var msg_24727__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24032_24725__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_24728 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24032_24725__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_24729 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24032_24725__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_24730 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24032_24725__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn((""+"BUILD-WARNING in "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_24730)+" at ["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_24728)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_24729)+"]\n\t"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_24727__$1)));


var G__24739 = seq__24017_24720;
var G__24741 = chunk__24018_24721;
var G__24742 = count__24019_24722;
var G__24743 = (i__24020_24723 + (1));
seq__24017_24720 = G__24739;
chunk__24018_24721 = G__24741;
count__24019_24722 = G__24742;
i__24020_24723 = G__24743;
continue;
} else {
var temp__5825__auto___24745 = cljs.core.seq(seq__24017_24720);
if(temp__5825__auto___24745){
var seq__24017_24746__$1 = temp__5825__auto___24745;
if(cljs.core.chunked_seq_QMARK_(seq__24017_24746__$1)){
var c__5673__auto___24747 = cljs.core.chunk_first(seq__24017_24746__$1);
var G__24748 = cljs.core.chunk_rest(seq__24017_24746__$1);
var G__24749 = c__5673__auto___24747;
var G__24750 = cljs.core.count(c__5673__auto___24747);
var G__24751 = (0);
seq__24017_24720 = G__24748;
chunk__24018_24721 = G__24749;
count__24019_24722 = G__24750;
i__24020_24723 = G__24751;
continue;
} else {
var map__24040_24756 = cljs.core.first(seq__24017_24746__$1);
var map__24040_24757__$1 = cljs.core.__destructure_map(map__24040_24756);
var w_24758 = map__24040_24757__$1;
var msg_24759__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24040_24757__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_24760 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24040_24757__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_24761 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24040_24757__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_24762 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24040_24757__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn((""+"BUILD-WARNING in "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_24762)+" at ["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_24760)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_24761)+"]\n\t"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_24759__$1)));


var G__24765 = cljs.core.next(seq__24017_24746__$1);
var G__24767 = null;
var G__24768 = (0);
var G__24769 = (0);
seq__24017_24720 = G__24765;
chunk__24018_24721 = G__24767;
count__24019_24722 = G__24768;
i__24020_24723 = G__24769;
continue;
}
} else {
}
}
break;
}
} else {
}

if((!(shadow.cljs.devtools.client.env.autoload))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(((cljs.core.empty_QMARK_(warnings)) || (shadow.cljs.devtools.client.env.ignore_warnings))){
var sources_to_get = shadow.cljs.devtools.client.env.filter_reload_sources(info,reload_info);
if(cljs.core.not(cljs.core.seq(sources_to_get))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"after-load","after-load",-1278503285)], null)))){
} else {
shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("reloading code but no :after-load hooks are configured!",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["https://shadow-cljs.github.io/docs/UsersGuide.html#_lifecycle_hooks"], 0));
}

return shadow.cljs.devtools.client.shared.load_sources(runtime,sources_to_get,(function (p1__23977_SHARP_){
return shadow.cljs.devtools.client.browser.do_js_reload(msg,p1__23977_SHARP_,shadow.cljs.devtools.client.hud.load_end_success,shadow.cljs.devtools.client.hud.load_failure);
}));
}
} else {
return null;
}
}
});
shadow.cljs.devtools.client.browser.page_load_uri = (cljs.core.truth_(goog.global.document)?goog.Uri.parse(document.location.href):null);
shadow.cljs.devtools.client.browser.match_paths = (function shadow$cljs$devtools$client$browser$match_paths(old,new$){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("file",shadow.cljs.devtools.client.browser.page_load_uri.getScheme())){
var rel_new = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(new$,(1));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(old,rel_new)) || (clojure.string.starts_with_QMARK_(old,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(rel_new)+"?"))))){
return rel_new;
} else {
return null;
}
} else {
var node_uri = goog.Uri.parse(old);
var node_uri_resolved = shadow.cljs.devtools.client.browser.page_load_uri.resolve(node_uri);
var node_abs = node_uri_resolved.getPath();
var and__5140__auto__ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$1(shadow.cljs.devtools.client.browser.page_load_uri.hasSameDomainAs(node_uri))) || (cljs.core.not(node_uri.hasDomain())));
if(and__5140__auto__){
var and__5140__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(node_abs,new$);
if(and__5140__auto____$1){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__24056 = node_uri;
G__24056.setQuery(null);

G__24056.setPath(new$);

return G__24056;
})()));
} else {
return and__5140__auto____$1;
}
} else {
return and__5140__auto__;
}
}
});
shadow.cljs.devtools.client.browser.handle_asset_update = (function shadow$cljs$devtools$client$browser$handle_asset_update(p__24061){
var map__24063 = p__24061;
var map__24063__$1 = cljs.core.__destructure_map(map__24063);
var msg = map__24063__$1;
var updates = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24063__$1,new cljs.core.Keyword(null,"updates","updates",2013983452));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24063__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var seq__24066 = cljs.core.seq(updates);
var chunk__24068 = null;
var count__24069 = (0);
var i__24070 = (0);
while(true){
if((i__24070 < count__24069)){
var path = chunk__24068.cljs$core$IIndexed$_nth$arity$2(null,i__24070);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__24324_24787 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__24328_24788 = null;
var count__24329_24789 = (0);
var i__24330_24790 = (0);
while(true){
if((i__24330_24790 < count__24329_24789)){
var node_24792 = chunk__24328_24788.cljs$core$IIndexed$_nth$arity$2(null,i__24330_24790);
if(cljs.core.not(node_24792.shadow$old)){
var path_match_24793 = shadow.cljs.devtools.client.browser.match_paths(node_24792.getAttribute("href"),path);
if(cljs.core.truth_(path_match_24793)){
var new_link_24798 = (function (){var G__24413 = node_24792.cloneNode(true);
G__24413.setAttribute("href",(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_24793)+"?r="+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())));

return G__24413;
})();
(node_24792.shadow$old = true);

(new_link_24798.onload = ((function (seq__24324_24787,chunk__24328_24788,count__24329_24789,i__24330_24790,seq__24066,chunk__24068,count__24069,i__24070,new_link_24798,path_match_24793,node_24792,path,map__24063,map__24063__$1,msg,updates,reload_info){
return (function (e){
var seq__24417_24799 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__24419_24800 = null;
var count__24420_24801 = (0);
var i__24421_24802 = (0);
while(true){
if((i__24421_24802 < count__24420_24801)){
var map__24427_24805 = chunk__24419_24800.cljs$core$IIndexed$_nth$arity$2(null,i__24421_24802);
var map__24427_24806__$1 = cljs.core.__destructure_map(map__24427_24805);
var task_24807 = map__24427_24806__$1;
var fn_str_24809 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24427_24806__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_24810 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24427_24806__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_24811 = goog.getObjectByName(fn_str_24809,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_24810)));

(fn_obj_24811.cljs$core$IFn$_invoke$arity$2 ? fn_obj_24811.cljs$core$IFn$_invoke$arity$2(path,new_link_24798) : fn_obj_24811.call(null,path,new_link_24798));


var G__24813 = seq__24417_24799;
var G__24814 = chunk__24419_24800;
var G__24815 = count__24420_24801;
var G__24816 = (i__24421_24802 + (1));
seq__24417_24799 = G__24813;
chunk__24419_24800 = G__24814;
count__24420_24801 = G__24815;
i__24421_24802 = G__24816;
continue;
} else {
var temp__5825__auto___24821 = cljs.core.seq(seq__24417_24799);
if(temp__5825__auto___24821){
var seq__24417_24823__$1 = temp__5825__auto___24821;
if(cljs.core.chunked_seq_QMARK_(seq__24417_24823__$1)){
var c__5673__auto___24824 = cljs.core.chunk_first(seq__24417_24823__$1);
var G__24825 = cljs.core.chunk_rest(seq__24417_24823__$1);
var G__24826 = c__5673__auto___24824;
var G__24827 = cljs.core.count(c__5673__auto___24824);
var G__24828 = (0);
seq__24417_24799 = G__24825;
chunk__24419_24800 = G__24826;
count__24420_24801 = G__24827;
i__24421_24802 = G__24828;
continue;
} else {
var map__24428_24829 = cljs.core.first(seq__24417_24823__$1);
var map__24428_24830__$1 = cljs.core.__destructure_map(map__24428_24829);
var task_24831 = map__24428_24830__$1;
var fn_str_24832 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24428_24830__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_24833 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24428_24830__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_24834 = goog.getObjectByName(fn_str_24832,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_24833)));

(fn_obj_24834.cljs$core$IFn$_invoke$arity$2 ? fn_obj_24834.cljs$core$IFn$_invoke$arity$2(path,new_link_24798) : fn_obj_24834.call(null,path,new_link_24798));


var G__24835 = cljs.core.next(seq__24417_24823__$1);
var G__24836 = null;
var G__24837 = (0);
var G__24838 = (0);
seq__24417_24799 = G__24835;
chunk__24419_24800 = G__24836;
count__24420_24801 = G__24837;
i__24421_24802 = G__24838;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_24792);
});})(seq__24324_24787,chunk__24328_24788,count__24329_24789,i__24330_24790,seq__24066,chunk__24068,count__24069,i__24070,new_link_24798,path_match_24793,node_24792,path,map__24063,map__24063__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_24793], 0));

goog.dom.insertSiblingAfter(new_link_24798,node_24792);


var G__24841 = seq__24324_24787;
var G__24842 = chunk__24328_24788;
var G__24843 = count__24329_24789;
var G__24844 = (i__24330_24790 + (1));
seq__24324_24787 = G__24841;
chunk__24328_24788 = G__24842;
count__24329_24789 = G__24843;
i__24330_24790 = G__24844;
continue;
} else {
var G__24846 = seq__24324_24787;
var G__24847 = chunk__24328_24788;
var G__24848 = count__24329_24789;
var G__24849 = (i__24330_24790 + (1));
seq__24324_24787 = G__24846;
chunk__24328_24788 = G__24847;
count__24329_24789 = G__24848;
i__24330_24790 = G__24849;
continue;
}
} else {
var G__24850 = seq__24324_24787;
var G__24851 = chunk__24328_24788;
var G__24852 = count__24329_24789;
var G__24853 = (i__24330_24790 + (1));
seq__24324_24787 = G__24850;
chunk__24328_24788 = G__24851;
count__24329_24789 = G__24852;
i__24330_24790 = G__24853;
continue;
}
} else {
var temp__5825__auto___24854 = cljs.core.seq(seq__24324_24787);
if(temp__5825__auto___24854){
var seq__24324_24855__$1 = temp__5825__auto___24854;
if(cljs.core.chunked_seq_QMARK_(seq__24324_24855__$1)){
var c__5673__auto___24856 = cljs.core.chunk_first(seq__24324_24855__$1);
var G__24857 = cljs.core.chunk_rest(seq__24324_24855__$1);
var G__24858 = c__5673__auto___24856;
var G__24859 = cljs.core.count(c__5673__auto___24856);
var G__24860 = (0);
seq__24324_24787 = G__24857;
chunk__24328_24788 = G__24858;
count__24329_24789 = G__24859;
i__24330_24790 = G__24860;
continue;
} else {
var node_24865 = cljs.core.first(seq__24324_24855__$1);
if(cljs.core.not(node_24865.shadow$old)){
var path_match_24869 = shadow.cljs.devtools.client.browser.match_paths(node_24865.getAttribute("href"),path);
if(cljs.core.truth_(path_match_24869)){
var new_link_24870 = (function (){var G__24438 = node_24865.cloneNode(true);
G__24438.setAttribute("href",(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_24869)+"?r="+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())));

return G__24438;
})();
(node_24865.shadow$old = true);

(new_link_24870.onload = ((function (seq__24324_24787,chunk__24328_24788,count__24329_24789,i__24330_24790,seq__24066,chunk__24068,count__24069,i__24070,new_link_24870,path_match_24869,node_24865,seq__24324_24855__$1,temp__5825__auto___24854,path,map__24063,map__24063__$1,msg,updates,reload_info){
return (function (e){
var seq__24439_24877 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__24441_24878 = null;
var count__24442_24879 = (0);
var i__24443_24880 = (0);
while(true){
if((i__24443_24880 < count__24442_24879)){
var map__24448_24888 = chunk__24441_24878.cljs$core$IIndexed$_nth$arity$2(null,i__24443_24880);
var map__24448_24889__$1 = cljs.core.__destructure_map(map__24448_24888);
var task_24890 = map__24448_24889__$1;
var fn_str_24891 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24448_24889__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_24892 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24448_24889__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_24894 = goog.getObjectByName(fn_str_24891,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_24892)));

(fn_obj_24894.cljs$core$IFn$_invoke$arity$2 ? fn_obj_24894.cljs$core$IFn$_invoke$arity$2(path,new_link_24870) : fn_obj_24894.call(null,path,new_link_24870));


var G__24895 = seq__24439_24877;
var G__24896 = chunk__24441_24878;
var G__24897 = count__24442_24879;
var G__24898 = (i__24443_24880 + (1));
seq__24439_24877 = G__24895;
chunk__24441_24878 = G__24896;
count__24442_24879 = G__24897;
i__24443_24880 = G__24898;
continue;
} else {
var temp__5825__auto___24899__$1 = cljs.core.seq(seq__24439_24877);
if(temp__5825__auto___24899__$1){
var seq__24439_24900__$1 = temp__5825__auto___24899__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24439_24900__$1)){
var c__5673__auto___24901 = cljs.core.chunk_first(seq__24439_24900__$1);
var G__24902 = cljs.core.chunk_rest(seq__24439_24900__$1);
var G__24903 = c__5673__auto___24901;
var G__24904 = cljs.core.count(c__5673__auto___24901);
var G__24905 = (0);
seq__24439_24877 = G__24902;
chunk__24441_24878 = G__24903;
count__24442_24879 = G__24904;
i__24443_24880 = G__24905;
continue;
} else {
var map__24451_24906 = cljs.core.first(seq__24439_24900__$1);
var map__24451_24907__$1 = cljs.core.__destructure_map(map__24451_24906);
var task_24908 = map__24451_24907__$1;
var fn_str_24909 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24451_24907__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_24910 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24451_24907__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_24911 = goog.getObjectByName(fn_str_24909,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_24910)));

(fn_obj_24911.cljs$core$IFn$_invoke$arity$2 ? fn_obj_24911.cljs$core$IFn$_invoke$arity$2(path,new_link_24870) : fn_obj_24911.call(null,path,new_link_24870));


var G__24913 = cljs.core.next(seq__24439_24900__$1);
var G__24914 = null;
var G__24915 = (0);
var G__24916 = (0);
seq__24439_24877 = G__24913;
chunk__24441_24878 = G__24914;
count__24442_24879 = G__24915;
i__24443_24880 = G__24916;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_24865);
});})(seq__24324_24787,chunk__24328_24788,count__24329_24789,i__24330_24790,seq__24066,chunk__24068,count__24069,i__24070,new_link_24870,path_match_24869,node_24865,seq__24324_24855__$1,temp__5825__auto___24854,path,map__24063,map__24063__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_24869], 0));

goog.dom.insertSiblingAfter(new_link_24870,node_24865);


var G__24918 = cljs.core.next(seq__24324_24855__$1);
var G__24919 = null;
var G__24920 = (0);
var G__24921 = (0);
seq__24324_24787 = G__24918;
chunk__24328_24788 = G__24919;
count__24329_24789 = G__24920;
i__24330_24790 = G__24921;
continue;
} else {
var G__24926 = cljs.core.next(seq__24324_24855__$1);
var G__24927 = null;
var G__24928 = (0);
var G__24929 = (0);
seq__24324_24787 = G__24926;
chunk__24328_24788 = G__24927;
count__24329_24789 = G__24928;
i__24330_24790 = G__24929;
continue;
}
} else {
var G__24930 = cljs.core.next(seq__24324_24855__$1);
var G__24931 = null;
var G__24932 = (0);
var G__24933 = (0);
seq__24324_24787 = G__24930;
chunk__24328_24788 = G__24931;
count__24329_24789 = G__24932;
i__24330_24790 = G__24933;
continue;
}
}
} else {
}
}
break;
}


var G__24935 = seq__24066;
var G__24936 = chunk__24068;
var G__24937 = count__24069;
var G__24938 = (i__24070 + (1));
seq__24066 = G__24935;
chunk__24068 = G__24936;
count__24069 = G__24937;
i__24070 = G__24938;
continue;
} else {
var G__24940 = seq__24066;
var G__24941 = chunk__24068;
var G__24942 = count__24069;
var G__24943 = (i__24070 + (1));
seq__24066 = G__24940;
chunk__24068 = G__24941;
count__24069 = G__24942;
i__24070 = G__24943;
continue;
}
} else {
var temp__5825__auto__ = cljs.core.seq(seq__24066);
if(temp__5825__auto__){
var seq__24066__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__24066__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__24066__$1);
var G__24948 = cljs.core.chunk_rest(seq__24066__$1);
var G__24949 = c__5673__auto__;
var G__24950 = cljs.core.count(c__5673__auto__);
var G__24951 = (0);
seq__24066 = G__24948;
chunk__24068 = G__24949;
count__24069 = G__24950;
i__24070 = G__24951;
continue;
} else {
var path = cljs.core.first(seq__24066__$1);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__24455_24952 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__24459_24953 = null;
var count__24460_24954 = (0);
var i__24461_24955 = (0);
while(true){
if((i__24461_24955 < count__24460_24954)){
var node_24956 = chunk__24459_24953.cljs$core$IIndexed$_nth$arity$2(null,i__24461_24955);
if(cljs.core.not(node_24956.shadow$old)){
var path_match_24958 = shadow.cljs.devtools.client.browser.match_paths(node_24956.getAttribute("href"),path);
if(cljs.core.truth_(path_match_24958)){
var new_link_24960 = (function (){var G__24517 = node_24956.cloneNode(true);
G__24517.setAttribute("href",(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_24958)+"?r="+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())));

return G__24517;
})();
(node_24956.shadow$old = true);

(new_link_24960.onload = ((function (seq__24455_24952,chunk__24459_24953,count__24460_24954,i__24461_24955,seq__24066,chunk__24068,count__24069,i__24070,new_link_24960,path_match_24958,node_24956,path,seq__24066__$1,temp__5825__auto__,map__24063,map__24063__$1,msg,updates,reload_info){
return (function (e){
var seq__24518_24965 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__24524_24966 = null;
var count__24525_24967 = (0);
var i__24526_24968 = (0);
while(true){
if((i__24526_24968 < count__24525_24967)){
var map__24544_24969 = chunk__24524_24966.cljs$core$IIndexed$_nth$arity$2(null,i__24526_24968);
var map__24544_24970__$1 = cljs.core.__destructure_map(map__24544_24969);
var task_24971 = map__24544_24970__$1;
var fn_str_24972 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24544_24970__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_24973 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24544_24970__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_24974 = goog.getObjectByName(fn_str_24972,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_24973)));

(fn_obj_24974.cljs$core$IFn$_invoke$arity$2 ? fn_obj_24974.cljs$core$IFn$_invoke$arity$2(path,new_link_24960) : fn_obj_24974.call(null,path,new_link_24960));


var G__24975 = seq__24518_24965;
var G__24976 = chunk__24524_24966;
var G__24977 = count__24525_24967;
var G__24978 = (i__24526_24968 + (1));
seq__24518_24965 = G__24975;
chunk__24524_24966 = G__24976;
count__24525_24967 = G__24977;
i__24526_24968 = G__24978;
continue;
} else {
var temp__5825__auto___24979__$1 = cljs.core.seq(seq__24518_24965);
if(temp__5825__auto___24979__$1){
var seq__24518_24980__$1 = temp__5825__auto___24979__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24518_24980__$1)){
var c__5673__auto___24981 = cljs.core.chunk_first(seq__24518_24980__$1);
var G__24982 = cljs.core.chunk_rest(seq__24518_24980__$1);
var G__24983 = c__5673__auto___24981;
var G__24984 = cljs.core.count(c__5673__auto___24981);
var G__24985 = (0);
seq__24518_24965 = G__24982;
chunk__24524_24966 = G__24983;
count__24525_24967 = G__24984;
i__24526_24968 = G__24985;
continue;
} else {
var map__24557_24986 = cljs.core.first(seq__24518_24980__$1);
var map__24557_24987__$1 = cljs.core.__destructure_map(map__24557_24986);
var task_24988 = map__24557_24987__$1;
var fn_str_24989 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24557_24987__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_24990 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24557_24987__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_24994 = goog.getObjectByName(fn_str_24989,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_24990)));

(fn_obj_24994.cljs$core$IFn$_invoke$arity$2 ? fn_obj_24994.cljs$core$IFn$_invoke$arity$2(path,new_link_24960) : fn_obj_24994.call(null,path,new_link_24960));


var G__24996 = cljs.core.next(seq__24518_24980__$1);
var G__24997 = null;
var G__24998 = (0);
var G__24999 = (0);
seq__24518_24965 = G__24996;
chunk__24524_24966 = G__24997;
count__24525_24967 = G__24998;
i__24526_24968 = G__24999;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_24956);
});})(seq__24455_24952,chunk__24459_24953,count__24460_24954,i__24461_24955,seq__24066,chunk__24068,count__24069,i__24070,new_link_24960,path_match_24958,node_24956,path,seq__24066__$1,temp__5825__auto__,map__24063,map__24063__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_24958], 0));

goog.dom.insertSiblingAfter(new_link_24960,node_24956);


var G__25006 = seq__24455_24952;
var G__25007 = chunk__24459_24953;
var G__25008 = count__24460_24954;
var G__25009 = (i__24461_24955 + (1));
seq__24455_24952 = G__25006;
chunk__24459_24953 = G__25007;
count__24460_24954 = G__25008;
i__24461_24955 = G__25009;
continue;
} else {
var G__25010 = seq__24455_24952;
var G__25011 = chunk__24459_24953;
var G__25012 = count__24460_24954;
var G__25013 = (i__24461_24955 + (1));
seq__24455_24952 = G__25010;
chunk__24459_24953 = G__25011;
count__24460_24954 = G__25012;
i__24461_24955 = G__25013;
continue;
}
} else {
var G__25014 = seq__24455_24952;
var G__25015 = chunk__24459_24953;
var G__25016 = count__24460_24954;
var G__25017 = (i__24461_24955 + (1));
seq__24455_24952 = G__25014;
chunk__24459_24953 = G__25015;
count__24460_24954 = G__25016;
i__24461_24955 = G__25017;
continue;
}
} else {
var temp__5825__auto___25022__$1 = cljs.core.seq(seq__24455_24952);
if(temp__5825__auto___25022__$1){
var seq__24455_25023__$1 = temp__5825__auto___25022__$1;
if(cljs.core.chunked_seq_QMARK_(seq__24455_25023__$1)){
var c__5673__auto___25024 = cljs.core.chunk_first(seq__24455_25023__$1);
var G__25025 = cljs.core.chunk_rest(seq__24455_25023__$1);
var G__25026 = c__5673__auto___25024;
var G__25027 = cljs.core.count(c__5673__auto___25024);
var G__25028 = (0);
seq__24455_24952 = G__25025;
chunk__24459_24953 = G__25026;
count__24460_24954 = G__25027;
i__24461_24955 = G__25028;
continue;
} else {
var node_25034 = cljs.core.first(seq__24455_25023__$1);
if(cljs.core.not(node_25034.shadow$old)){
var path_match_25035 = shadow.cljs.devtools.client.browser.match_paths(node_25034.getAttribute("href"),path);
if(cljs.core.truth_(path_match_25035)){
var new_link_25036 = (function (){var G__24562 = node_25034.cloneNode(true);
G__24562.setAttribute("href",(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_25035)+"?r="+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())));

return G__24562;
})();
(node_25034.shadow$old = true);

(new_link_25036.onload = ((function (seq__24455_24952,chunk__24459_24953,count__24460_24954,i__24461_24955,seq__24066,chunk__24068,count__24069,i__24070,new_link_25036,path_match_25035,node_25034,seq__24455_25023__$1,temp__5825__auto___25022__$1,path,seq__24066__$1,temp__5825__auto__,map__24063,map__24063__$1,msg,updates,reload_info){
return (function (e){
var seq__24563_25040 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__24565_25041 = null;
var count__24566_25042 = (0);
var i__24567_25043 = (0);
while(true){
if((i__24567_25043 < count__24566_25042)){
var map__24574_25049 = chunk__24565_25041.cljs$core$IIndexed$_nth$arity$2(null,i__24567_25043);
var map__24574_25050__$1 = cljs.core.__destructure_map(map__24574_25049);
var task_25051 = map__24574_25050__$1;
var fn_str_25052 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24574_25050__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_25053 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24574_25050__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_25055 = goog.getObjectByName(fn_str_25052,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_25053)));

(fn_obj_25055.cljs$core$IFn$_invoke$arity$2 ? fn_obj_25055.cljs$core$IFn$_invoke$arity$2(path,new_link_25036) : fn_obj_25055.call(null,path,new_link_25036));


var G__25062 = seq__24563_25040;
var G__25063 = chunk__24565_25041;
var G__25064 = count__24566_25042;
var G__25065 = (i__24567_25043 + (1));
seq__24563_25040 = G__25062;
chunk__24565_25041 = G__25063;
count__24566_25042 = G__25064;
i__24567_25043 = G__25065;
continue;
} else {
var temp__5825__auto___25066__$2 = cljs.core.seq(seq__24563_25040);
if(temp__5825__auto___25066__$2){
var seq__24563_25071__$1 = temp__5825__auto___25066__$2;
if(cljs.core.chunked_seq_QMARK_(seq__24563_25071__$1)){
var c__5673__auto___25072 = cljs.core.chunk_first(seq__24563_25071__$1);
var G__25073 = cljs.core.chunk_rest(seq__24563_25071__$1);
var G__25074 = c__5673__auto___25072;
var G__25075 = cljs.core.count(c__5673__auto___25072);
var G__25076 = (0);
seq__24563_25040 = G__25073;
chunk__24565_25041 = G__25074;
count__24566_25042 = G__25075;
i__24567_25043 = G__25076;
continue;
} else {
var map__24578_25077 = cljs.core.first(seq__24563_25071__$1);
var map__24578_25078__$1 = cljs.core.__destructure_map(map__24578_25077);
var task_25079 = map__24578_25078__$1;
var fn_str_25080 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24578_25078__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_25081 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24578_25078__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_25082 = goog.getObjectByName(fn_str_25080,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_25081)));

(fn_obj_25082.cljs$core$IFn$_invoke$arity$2 ? fn_obj_25082.cljs$core$IFn$_invoke$arity$2(path,new_link_25036) : fn_obj_25082.call(null,path,new_link_25036));


var G__25083 = cljs.core.next(seq__24563_25071__$1);
var G__25084 = null;
var G__25085 = (0);
var G__25086 = (0);
seq__24563_25040 = G__25083;
chunk__24565_25041 = G__25084;
count__24566_25042 = G__25085;
i__24567_25043 = G__25086;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_25034);
});})(seq__24455_24952,chunk__24459_24953,count__24460_24954,i__24461_24955,seq__24066,chunk__24068,count__24069,i__24070,new_link_25036,path_match_25035,node_25034,seq__24455_25023__$1,temp__5825__auto___25022__$1,path,seq__24066__$1,temp__5825__auto__,map__24063,map__24063__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_25035], 0));

goog.dom.insertSiblingAfter(new_link_25036,node_25034);


var G__25087 = cljs.core.next(seq__24455_25023__$1);
var G__25088 = null;
var G__25089 = (0);
var G__25090 = (0);
seq__24455_24952 = G__25087;
chunk__24459_24953 = G__25088;
count__24460_24954 = G__25089;
i__24461_24955 = G__25090;
continue;
} else {
var G__25099 = cljs.core.next(seq__24455_25023__$1);
var G__25100 = null;
var G__25101 = (0);
var G__25102 = (0);
seq__24455_24952 = G__25099;
chunk__24459_24953 = G__25100;
count__24460_24954 = G__25101;
i__24461_24955 = G__25102;
continue;
}
} else {
var G__25103 = cljs.core.next(seq__24455_25023__$1);
var G__25104 = null;
var G__25105 = (0);
var G__25106 = (0);
seq__24455_24952 = G__25103;
chunk__24459_24953 = G__25104;
count__24460_24954 = G__25105;
i__24461_24955 = G__25106;
continue;
}
}
} else {
}
}
break;
}


var G__25107 = cljs.core.next(seq__24066__$1);
var G__25108 = null;
var G__25109 = (0);
var G__25110 = (0);
seq__24066 = G__25107;
chunk__24068 = G__25108;
count__24069 = G__25109;
i__24070 = G__25110;
continue;
} else {
var G__25111 = cljs.core.next(seq__24066__$1);
var G__25112 = null;
var G__25113 = (0);
var G__25114 = (0);
seq__24066 = G__25111;
chunk__24068 = G__25112;
count__24069 = G__25113;
i__24070 = G__25114;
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
shadow.cljs.devtools.client.browser.global_eval = (function shadow$cljs$devtools$client$browser$global_eval(js){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2("undefined",typeof(module))){
return eval(js);
} else {
return (0,eval)(js);;
}
});
shadow.cljs.devtools.client.browser.runtime_info = (((typeof SHADOW_CONFIG !== 'undefined'))?shadow.json.to_clj.cljs$core$IFn$_invoke$arity$1(SHADOW_CONFIG):null);
shadow.cljs.devtools.client.browser.client_info = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([shadow.cljs.devtools.client.browser.runtime_info,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"host","host",-1558485167),(cljs.core.truth_(goog.global.document)?new cljs.core.Keyword(null,"browser","browser",828191719):new cljs.core.Keyword(null,"browser-worker","browser-worker",1638998282)),new cljs.core.Keyword(null,"user-agent","user-agent",1220426212),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(goog.userAgent.OPERA)?"Opera":(cljs.core.truth_(goog.userAgent.product.CHROME)?"Chrome":(cljs.core.truth_(goog.userAgent.IE)?"MSIE":(cljs.core.truth_(goog.userAgent.EDGE)?"Edge":(cljs.core.truth_(goog.userAgent.GECKO)?"Firefox":(cljs.core.truth_(goog.userAgent.SAFARI)?"Safari":(cljs.core.truth_(goog.userAgent.WEBKIT)?"Webkit":null))))))))+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.VERSION)+" ["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.PLATFORM)+"]"),new cljs.core.Keyword(null,"dom","dom",-1236537922),(!((goog.global.document == null)))], null)], 0));
if((typeof shadow !== 'undefined') && (typeof shadow.cljs !== 'undefined') && (typeof shadow.cljs.devtools !== 'undefined') && (typeof shadow.cljs.devtools.client !== 'undefined') && (typeof shadow.cljs.devtools.client.browser !== 'undefined') && (typeof shadow.cljs.devtools.client.browser.ws_was_welcome_ref !== 'undefined')){
} else {
shadow.cljs.devtools.client.browser.ws_was_welcome_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
}
if(((shadow.cljs.devtools.client.env.enabled) && ((shadow.cljs.devtools.client.env.worker_client_id > (0))))){
(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$_js_eval$arity$4 = (function (this$,code,success,fail){
var this$__$1 = this;
try{var G__24607 = shadow.cljs.devtools.client.browser.global_eval(code);
return (success.cljs$core$IFn$_invoke$arity$1 ? success.cljs$core$IFn$_invoke$arity$1(G__24607) : success.call(null,G__24607));
}catch (e24602){var e = e24602;
return (fail.cljs$core$IFn$_invoke$arity$1 ? fail.cljs$core$IFn$_invoke$arity$1(e) : fail.call(null,e));
}}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_invoke$arity$5 = (function (this$,ns,p__24610,success,fail){
var map__24611 = p__24610;
var map__24611__$1 = cljs.core.__destructure_map(map__24611);
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24611__$1,new cljs.core.Keyword(null,"js","js",1768080579));
var this$__$1 = this;
try{var G__24616 = shadow.cljs.devtools.client.browser.global_eval(js);
return (success.cljs$core$IFn$_invoke$arity$1 ? success.cljs$core$IFn$_invoke$arity$1(G__24616) : success.call(null,G__24616));
}catch (e24615){var e = e24615;
return (fail.cljs$core$IFn$_invoke$arity$1 ? fail.cljs$core$IFn$_invoke$arity$1(e) : fail.call(null,e));
}}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_init$arity$4 = (function (runtime,p__24619,done,error){
var map__24620 = p__24619;
var map__24620__$1 = cljs.core.__destructure_map(map__24620);
var repl_sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24620__$1,new cljs.core.Keyword(null,"repl-sources","repl-sources",723867535));
var runtime__$1 = this;
return shadow.cljs.devtools.client.shared.load_sources(runtime__$1,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2(shadow.cljs.devtools.client.env.src_is_loaded_QMARK_,repl_sources)),(function (sources){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null));
}));
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_require$arity$4 = (function (runtime,p__24624,done,error){
var map__24625 = p__24624;
var map__24625__$1 = cljs.core.__destructure_map(map__24625);
var msg = map__24625__$1;
var sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24625__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
var reload_namespaces = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24625__$1,new cljs.core.Keyword(null,"reload-namespaces","reload-namespaces",250210134));
var js_requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24625__$1,new cljs.core.Keyword(null,"js-requires","js-requires",-1311472051));
var runtime__$1 = this;
var sources_to_load = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p__24626){
var map__24627 = p__24626;
var map__24627__$1 = cljs.core.__destructure_map(map__24627);
var src = map__24627__$1;
var provides = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24627__$1,new cljs.core.Keyword(null,"provides","provides",-1634397992));
var and__5140__auto__ = shadow.cljs.devtools.client.env.src_is_loaded_QMARK_(src);
if(cljs.core.truth_(and__5140__auto__)){
return cljs.core.not(cljs.core.some(reload_namespaces,provides));
} else {
return and__5140__auto__;
}
}),sources));
if(cljs.core.not(cljs.core.seq(sources_to_load))){
var G__24632 = cljs.core.PersistentVector.EMPTY;
return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(G__24632) : done.call(null,G__24632));
} else {
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3(runtime__$1,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"cljs-load-sources","cljs-load-sources",-1458295962),new cljs.core.Keyword(null,"to","to",192099007),shadow.cljs.devtools.client.env.worker_client_id,new cljs.core.Keyword(null,"sources","sources",-321166424),cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582)),sources_to_load)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"cljs-sources","cljs-sources",31121610),(function (p__24633){
var map__24634 = p__24633;
var map__24634__$1 = cljs.core.__destructure_map(map__24634);
var msg__$1 = map__24634__$1;
var sources__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24634__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
try{shadow.cljs.devtools.client.browser.do_js_load(sources__$1);

if(cljs.core.seq(js_requires)){
shadow.cljs.devtools.client.browser.do_js_requires(js_requires);
} else {
}

return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(sources_to_load) : done.call(null,sources_to_load));
}catch (e24635){var ex = e24635;
return (error.cljs$core$IFn$_invoke$arity$1 ? error.cljs$core$IFn$_invoke$arity$1(ex) : error.call(null,ex));
}})], null));
}
}));

shadow.cljs.devtools.client.shared.add_plugin_BANG_(new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),cljs.core.PersistentHashSet.EMPTY,(function (p__24639){
var map__24640 = p__24639;
var map__24640__$1 = cljs.core.__destructure_map(map__24640);
var env = map__24640__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24640__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var svc = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime], null);
shadow.remote.runtime.api.add_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125),(function (){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,true);

shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.env.patch_goog_BANG_();

return shadow.cljs.devtools.client.browser.devtools_msg((""+"#"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"client-id","client-id",-464622140).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"state-ref","state-ref",2127874952).cljs$core$IFn$_invoke$arity$1(runtime))))+" ready!"));
}),new cljs.core.Keyword(null,"on-disconnect","on-disconnect",-809021814),(function (e){
if(cljs.core.truth_(cljs.core.deref(shadow.cljs.devtools.client.browser.ws_was_welcome_ref))){
shadow.cljs.devtools.client.hud.connection_error("The Websocket connection was closed!");

return cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-reconnect","on-reconnect",1239988702),(function (e){
return shadow.cljs.devtools.client.hud.connection_error("Reconnecting ...");
}),new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"access-denied","access-denied",959449406),(function (msg){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);

return shadow.cljs.devtools.client.hud.connection_error((""+"Stale Output! Your loaded JS was not produced by the running shadow-cljs instance."+" Is the watch for this build running?"));
}),new cljs.core.Keyword(null,"cljs-asset-update","cljs-asset-update",1224093028),(function (msg){
return shadow.cljs.devtools.client.browser.handle_asset_update(msg);
}),new cljs.core.Keyword(null,"cljs-build-configure","cljs-build-configure",-2089891268),(function (msg){
return null;
}),new cljs.core.Keyword(null,"cljs-build-start","cljs-build-start",-725781241),(function (msg){
shadow.cljs.devtools.client.hud.hud_hide();

shadow.cljs.devtools.client.hud.load_start();

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-start","build-start",-959649480)));
}),new cljs.core.Keyword(null,"cljs-build-complete","cljs-build-complete",273626153),(function (msg){
var msg__$1 = shadow.cljs.devtools.client.env.add_warnings_to_info(msg);
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.hud.hud_warnings(msg__$1);

shadow.cljs.devtools.client.browser.handle_build_complete(runtime,msg__$1);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg__$1,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-complete","build-complete",-501868472)));
}),new cljs.core.Keyword(null,"cljs-build-failure","cljs-build-failure",1718154990),(function (msg){
shadow.cljs.devtools.client.hud.load_end();

shadow.cljs.devtools.client.hud.hud_error(msg);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-failure","build-failure",-2107487466)));
}),new cljs.core.Keyword("shadow.cljs.devtools.client.env","worker-notify","shadow.cljs.devtools.client.env/worker-notify",-1456820670),(function (p__24650){
var map__24651 = p__24650;
var map__24651__$1 = cljs.core.__destructure_map(map__24651);
var event_op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24651__$1,new cljs.core.Keyword(null,"event-op","event-op",200358057));
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24651__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-disconnect","client-disconnect",640227957),event_op)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(client_id,shadow.cljs.devtools.client.env.worker_client_id)))){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was stopped!");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-connect","client-connect",-1113973888),event_op)){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was restarted. Reload required!");
} else {
return null;
}
}
})], null)], null));

return svc;
}),(function (p__24654){
var map__24655 = p__24654;
var map__24655__$1 = cljs.core.__destructure_map(map__24655);
var svc = map__24655__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24655__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
return shadow.remote.runtime.api.del_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282));
}));

shadow.cljs.devtools.client.shared.init_runtime_BANG_(shadow.cljs.devtools.client.browser.client_info,shadow.cljs.devtools.client.websocket.start,shadow.cljs.devtools.client.websocket.send,shadow.cljs.devtools.client.websocket.stop);
} else {
}

//# sourceMappingURL=shadow.cljs.devtools.client.browser.js.map
