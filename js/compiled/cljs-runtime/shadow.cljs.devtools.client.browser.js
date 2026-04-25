goog.provide('shadow.cljs.devtools.client.browser');
shadow.cljs.devtools.client.browser.devtools_msg = (function shadow$cljs$devtools$client$browser$devtools_msg(var_args){
var args__5775__auto__ = [];
var len__5769__auto___15777 = arguments.length;
var i__5770__auto___15778 = (0);
while(true){
if((i__5770__auto___15778 < len__5769__auto___15777)){
args__5775__auto__.push((arguments[i__5770__auto___15778]));

var G__15779 = (i__5770__auto___15778 + (1));
i__5770__auto___15778 = G__15779;
continue;
} else {
}
break;
}

var argseq__5776__auto__ = ((((1) < args__5775__auto__.length))?(new cljs.core.IndexedSeq(args__5775__auto__.slice((1)),(0),null)):null);
return shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5776__auto__);
});

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic = (function (msg,args){
if(shadow.cljs.devtools.client.env.log){
if(cljs.core.seq(shadow.cljs.devtools.client.env.log_style)){
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [["%cshadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join(''),shadow.cljs.devtools.client.env.log_style], null),args)));
} else {
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [["shadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join('')], null),args)));
}
} else {
return null;
}
}));

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$applyTo = (function (seq15496){
var G__15497 = cljs.core.first(seq15496);
var seq15496__$1 = cljs.core.next(seq15496);
var self__5754__auto__ = this;
return self__5754__auto__.cljs$core$IFn$_invoke$arity$variadic(G__15497,seq15496__$1);
}));

shadow.cljs.devtools.client.browser.script_eval = (function shadow$cljs$devtools$client$browser$script_eval(code){
return goog.globalEval(code);
});
shadow.cljs.devtools.client.browser.do_js_load = (function shadow$cljs$devtools$client$browser$do_js_load(sources){
var seq__15501 = cljs.core.seq(sources);
var chunk__15502 = null;
var count__15503 = (0);
var i__15504 = (0);
while(true){
if((i__15504 < count__15503)){
var map__15509 = chunk__15502.cljs$core$IIndexed$_nth$arity$2(null,i__15504);
var map__15509__$1 = cljs.core.__destructure_map(map__15509);
var src = map__15509__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15509__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15509__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15509__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15509__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e15510){var e_15780 = e15510;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_15780);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_15780.message)].join('')));
}

var G__15781 = seq__15501;
var G__15782 = chunk__15502;
var G__15783 = count__15503;
var G__15784 = (i__15504 + (1));
seq__15501 = G__15781;
chunk__15502 = G__15782;
count__15503 = G__15783;
i__15504 = G__15784;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__15501);
if(temp__5804__auto__){
var seq__15501__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__15501__$1)){
var c__5568__auto__ = cljs.core.chunk_first(seq__15501__$1);
var G__15785 = cljs.core.chunk_rest(seq__15501__$1);
var G__15786 = c__5568__auto__;
var G__15787 = cljs.core.count(c__5568__auto__);
var G__15788 = (0);
seq__15501 = G__15785;
chunk__15502 = G__15786;
count__15503 = G__15787;
i__15504 = G__15788;
continue;
} else {
var map__15511 = cljs.core.first(seq__15501__$1);
var map__15511__$1 = cljs.core.__destructure_map(map__15511);
var src = map__15511__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15511__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15511__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15511__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15511__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e15512){var e_15789 = e15512;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_15789);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_15789.message)].join('')));
}

var G__15790 = cljs.core.next(seq__15501__$1);
var G__15791 = null;
var G__15792 = (0);
var G__15793 = (0);
seq__15501 = G__15790;
chunk__15502 = G__15791;
count__15503 = G__15792;
i__15504 = G__15793;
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
return shadow.cljs.devtools.client.browser.devtools_msg(["call async ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
}),new cljs.core.Keyword(null,"log-call","log-call",412404391),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
})], 0)),(function (){
return shadow.cljs.devtools.client.browser.do_js_load(sources);
}),complete_fn,failure_fn);
});
/**
 * when (require '["some-str" :as x]) is done at the REPL we need to manually call the shadow.js.require for it
 * since the file only adds the shadow$provide. only need to do this for shadow-js.
 */
shadow.cljs.devtools.client.browser.do_js_requires = (function shadow$cljs$devtools$client$browser$do_js_requires(js_requires){
var seq__15513 = cljs.core.seq(js_requires);
var chunk__15514 = null;
var count__15515 = (0);
var i__15516 = (0);
while(true){
if((i__15516 < count__15515)){
var js_ns = chunk__15514.cljs$core$IIndexed$_nth$arity$2(null,i__15516);
var require_str_15794 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_15794);


var G__15795 = seq__15513;
var G__15796 = chunk__15514;
var G__15797 = count__15515;
var G__15798 = (i__15516 + (1));
seq__15513 = G__15795;
chunk__15514 = G__15796;
count__15515 = G__15797;
i__15516 = G__15798;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__15513);
if(temp__5804__auto__){
var seq__15513__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__15513__$1)){
var c__5568__auto__ = cljs.core.chunk_first(seq__15513__$1);
var G__15799 = cljs.core.chunk_rest(seq__15513__$1);
var G__15800 = c__5568__auto__;
var G__15801 = cljs.core.count(c__5568__auto__);
var G__15802 = (0);
seq__15513 = G__15799;
chunk__15514 = G__15800;
count__15515 = G__15801;
i__15516 = G__15802;
continue;
} else {
var js_ns = cljs.core.first(seq__15513__$1);
var require_str_15803 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_15803);


var G__15804 = cljs.core.next(seq__15513__$1);
var G__15805 = null;
var G__15806 = (0);
var G__15807 = (0);
seq__15513 = G__15804;
chunk__15514 = G__15805;
count__15515 = G__15806;
i__15516 = G__15807;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.handle_build_complete = (function shadow$cljs$devtools$client$browser$handle_build_complete(runtime,p__15518){
var map__15519 = p__15518;
var map__15519__$1 = cljs.core.__destructure_map(map__15519);
var msg = map__15519__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15519__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15519__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var warnings = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.distinct.cljs$core$IFn$_invoke$arity$1((function (){var iter__5523__auto__ = (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__15520(s__15521){
return (new cljs.core.LazySeq(null,(function (){
var s__15521__$1 = s__15521;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__15521__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var map__15526 = cljs.core.first(xs__6360__auto__);
var map__15526__$1 = cljs.core.__destructure_map(map__15526);
var src = map__15526__$1;
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15526__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var warnings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15526__$1,new cljs.core.Keyword(null,"warnings","warnings",-735437651));
if(cljs.core.not(new cljs.core.Keyword(null,"from-jar","from-jar",1050932827).cljs$core$IFn$_invoke$arity$1(src))){
var iterys__5519__auto__ = ((function (s__15521__$1,map__15526,map__15526__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__15519,map__15519__$1,msg,info,reload_info){
return (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__15520_$_iter__15522(s__15523){
return (new cljs.core.LazySeq(null,((function (s__15521__$1,map__15526,map__15526__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__15519,map__15519__$1,msg,info,reload_info){
return (function (){
var s__15523__$1 = s__15523;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__15523__$1);
if(temp__5804__auto____$1){
var s__15523__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__15523__$2)){
var c__5521__auto__ = cljs.core.chunk_first(s__15523__$2);
var size__5522__auto__ = cljs.core.count(c__5521__auto__);
var b__15525 = cljs.core.chunk_buffer(size__5522__auto__);
if((function (){var i__15524 = (0);
while(true){
if((i__15524 < size__5522__auto__)){
var warning = cljs.core._nth(c__5521__auto__,i__15524);
cljs.core.chunk_append(b__15525,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name));

var G__15808 = (i__15524 + (1));
i__15524 = G__15808;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__15525),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__15520_$_iter__15522(cljs.core.chunk_rest(s__15523__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__15525),null);
}
} else {
var warning = cljs.core.first(s__15523__$2);
return cljs.core.cons(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__15520_$_iter__15522(cljs.core.rest(s__15523__$2)));
}
} else {
return null;
}
break;
}
});})(s__15521__$1,map__15526,map__15526__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__15519,map__15519__$1,msg,info,reload_info))
,null,null));
});})(s__15521__$1,map__15526,map__15526__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__15519,map__15519__$1,msg,info,reload_info))
;
var fs__5520__auto__ = cljs.core.seq(iterys__5519__auto__(warnings));
if(fs__5520__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5520__auto__,shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__15520(cljs.core.rest(s__15521__$1)));
} else {
var G__15809 = cljs.core.rest(s__15521__$1);
s__15521__$1 = G__15809;
continue;
}
} else {
var G__15810 = cljs.core.rest(s__15521__$1);
s__15521__$1 = G__15810;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5523__auto__(new cljs.core.Keyword(null,"sources","sources",-321166424).cljs$core$IFn$_invoke$arity$1(info));
})()));
if(shadow.cljs.devtools.client.env.log){
var seq__15527_15811 = cljs.core.seq(warnings);
var chunk__15528_15812 = null;
var count__15529_15813 = (0);
var i__15530_15814 = (0);
while(true){
if((i__15530_15814 < count__15529_15813)){
var map__15533_15815 = chunk__15528_15812.cljs$core$IIndexed$_nth$arity$2(null,i__15530_15814);
var map__15533_15816__$1 = cljs.core.__destructure_map(map__15533_15815);
var w_15817 = map__15533_15816__$1;
var msg_15818__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15533_15816__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_15819 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15533_15816__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_15820 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15533_15816__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_15821 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15533_15816__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_15821)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_15819),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_15820),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_15818__$1)].join(''));


var G__15822 = seq__15527_15811;
var G__15823 = chunk__15528_15812;
var G__15824 = count__15529_15813;
var G__15825 = (i__15530_15814 + (1));
seq__15527_15811 = G__15822;
chunk__15528_15812 = G__15823;
count__15529_15813 = G__15824;
i__15530_15814 = G__15825;
continue;
} else {
var temp__5804__auto___15826 = cljs.core.seq(seq__15527_15811);
if(temp__5804__auto___15826){
var seq__15527_15827__$1 = temp__5804__auto___15826;
if(cljs.core.chunked_seq_QMARK_(seq__15527_15827__$1)){
var c__5568__auto___15828 = cljs.core.chunk_first(seq__15527_15827__$1);
var G__15829 = cljs.core.chunk_rest(seq__15527_15827__$1);
var G__15830 = c__5568__auto___15828;
var G__15831 = cljs.core.count(c__5568__auto___15828);
var G__15832 = (0);
seq__15527_15811 = G__15829;
chunk__15528_15812 = G__15830;
count__15529_15813 = G__15831;
i__15530_15814 = G__15832;
continue;
} else {
var map__15534_15833 = cljs.core.first(seq__15527_15827__$1);
var map__15534_15834__$1 = cljs.core.__destructure_map(map__15534_15833);
var w_15835 = map__15534_15834__$1;
var msg_15836__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15534_15834__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_15837 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15534_15834__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_15838 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15534_15834__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_15839 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15534_15834__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_15839)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_15837),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_15838),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_15836__$1)].join(''));


var G__15840 = cljs.core.next(seq__15527_15827__$1);
var G__15841 = null;
var G__15842 = (0);
var G__15843 = (0);
seq__15527_15811 = G__15840;
chunk__15528_15812 = G__15841;
count__15529_15813 = G__15842;
i__15530_15814 = G__15843;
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

return shadow.cljs.devtools.client.shared.load_sources(runtime,sources_to_get,(function (p1__15517_SHARP_){
return shadow.cljs.devtools.client.browser.do_js_reload(msg,p1__15517_SHARP_,shadow.cljs.devtools.client.hud.load_end_success,shadow.cljs.devtools.client.hud.load_failure);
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
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(old,rel_new)) || (clojure.string.starts_with_QMARK_(old,[rel_new,"?"].join(''))))){
return rel_new;
} else {
return null;
}
} else {
var node_uri = goog.Uri.parse(old);
var node_uri_resolved = shadow.cljs.devtools.client.browser.page_load_uri.resolve(node_uri);
var node_abs = node_uri_resolved.getPath();
var and__5043__auto__ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$1(shadow.cljs.devtools.client.browser.page_load_uri.hasSameDomainAs(node_uri))) || (cljs.core.not(node_uri.hasDomain())));
if(and__5043__auto__){
var and__5043__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(node_abs,new$);
if(and__5043__auto____$1){
return new$;
} else {
return and__5043__auto____$1;
}
} else {
return and__5043__auto__;
}
}
});
shadow.cljs.devtools.client.browser.handle_asset_update = (function shadow$cljs$devtools$client$browser$handle_asset_update(p__15535){
var map__15536 = p__15535;
var map__15536__$1 = cljs.core.__destructure_map(map__15536);
var msg = map__15536__$1;
var updates = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15536__$1,new cljs.core.Keyword(null,"updates","updates",2013983452));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15536__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var seq__15537 = cljs.core.seq(updates);
var chunk__15539 = null;
var count__15540 = (0);
var i__15541 = (0);
while(true){
if((i__15541 < count__15540)){
var path = chunk__15539.cljs$core$IIndexed$_nth$arity$2(null,i__15541);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__15651_15844 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__15655_15845 = null;
var count__15656_15846 = (0);
var i__15657_15847 = (0);
while(true){
if((i__15657_15847 < count__15656_15846)){
var node_15848 = chunk__15655_15845.cljs$core$IIndexed$_nth$arity$2(null,i__15657_15847);
if(cljs.core.not(node_15848.shadow$old)){
var path_match_15849 = shadow.cljs.devtools.client.browser.match_paths(node_15848.getAttribute("href"),path);
if(cljs.core.truth_(path_match_15849)){
var new_link_15850 = (function (){var G__15683 = node_15848.cloneNode(true);
G__15683.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_15849),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__15683;
})();
(node_15848.shadow$old = true);

(new_link_15850.onload = ((function (seq__15651_15844,chunk__15655_15845,count__15656_15846,i__15657_15847,seq__15537,chunk__15539,count__15540,i__15541,new_link_15850,path_match_15849,node_15848,path,map__15536,map__15536__$1,msg,updates,reload_info){
return (function (e){
var seq__15684_15851 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__15686_15852 = null;
var count__15687_15853 = (0);
var i__15688_15854 = (0);
while(true){
if((i__15688_15854 < count__15687_15853)){
var map__15692_15855 = chunk__15686_15852.cljs$core$IIndexed$_nth$arity$2(null,i__15688_15854);
var map__15692_15856__$1 = cljs.core.__destructure_map(map__15692_15855);
var task_15857 = map__15692_15856__$1;
var fn_str_15858 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15692_15856__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_15859 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15692_15856__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_15860 = goog.getObjectByName(fn_str_15858,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_15859)].join(''));

(fn_obj_15860.cljs$core$IFn$_invoke$arity$2 ? fn_obj_15860.cljs$core$IFn$_invoke$arity$2(path,new_link_15850) : fn_obj_15860.call(null,path,new_link_15850));


var G__15861 = seq__15684_15851;
var G__15862 = chunk__15686_15852;
var G__15863 = count__15687_15853;
var G__15864 = (i__15688_15854 + (1));
seq__15684_15851 = G__15861;
chunk__15686_15852 = G__15862;
count__15687_15853 = G__15863;
i__15688_15854 = G__15864;
continue;
} else {
var temp__5804__auto___15865 = cljs.core.seq(seq__15684_15851);
if(temp__5804__auto___15865){
var seq__15684_15866__$1 = temp__5804__auto___15865;
if(cljs.core.chunked_seq_QMARK_(seq__15684_15866__$1)){
var c__5568__auto___15867 = cljs.core.chunk_first(seq__15684_15866__$1);
var G__15868 = cljs.core.chunk_rest(seq__15684_15866__$1);
var G__15869 = c__5568__auto___15867;
var G__15870 = cljs.core.count(c__5568__auto___15867);
var G__15871 = (0);
seq__15684_15851 = G__15868;
chunk__15686_15852 = G__15869;
count__15687_15853 = G__15870;
i__15688_15854 = G__15871;
continue;
} else {
var map__15693_15872 = cljs.core.first(seq__15684_15866__$1);
var map__15693_15873__$1 = cljs.core.__destructure_map(map__15693_15872);
var task_15874 = map__15693_15873__$1;
var fn_str_15875 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15693_15873__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_15876 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15693_15873__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_15877 = goog.getObjectByName(fn_str_15875,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_15876)].join(''));

(fn_obj_15877.cljs$core$IFn$_invoke$arity$2 ? fn_obj_15877.cljs$core$IFn$_invoke$arity$2(path,new_link_15850) : fn_obj_15877.call(null,path,new_link_15850));


var G__15878 = cljs.core.next(seq__15684_15866__$1);
var G__15879 = null;
var G__15880 = (0);
var G__15881 = (0);
seq__15684_15851 = G__15878;
chunk__15686_15852 = G__15879;
count__15687_15853 = G__15880;
i__15688_15854 = G__15881;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_15848);
});})(seq__15651_15844,chunk__15655_15845,count__15656_15846,i__15657_15847,seq__15537,chunk__15539,count__15540,i__15541,new_link_15850,path_match_15849,node_15848,path,map__15536,map__15536__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_15849], 0));

goog.dom.insertSiblingAfter(new_link_15850,node_15848);


var G__15882 = seq__15651_15844;
var G__15883 = chunk__15655_15845;
var G__15884 = count__15656_15846;
var G__15885 = (i__15657_15847 + (1));
seq__15651_15844 = G__15882;
chunk__15655_15845 = G__15883;
count__15656_15846 = G__15884;
i__15657_15847 = G__15885;
continue;
} else {
var G__15886 = seq__15651_15844;
var G__15887 = chunk__15655_15845;
var G__15888 = count__15656_15846;
var G__15889 = (i__15657_15847 + (1));
seq__15651_15844 = G__15886;
chunk__15655_15845 = G__15887;
count__15656_15846 = G__15888;
i__15657_15847 = G__15889;
continue;
}
} else {
var G__15890 = seq__15651_15844;
var G__15891 = chunk__15655_15845;
var G__15892 = count__15656_15846;
var G__15893 = (i__15657_15847 + (1));
seq__15651_15844 = G__15890;
chunk__15655_15845 = G__15891;
count__15656_15846 = G__15892;
i__15657_15847 = G__15893;
continue;
}
} else {
var temp__5804__auto___15894 = cljs.core.seq(seq__15651_15844);
if(temp__5804__auto___15894){
var seq__15651_15895__$1 = temp__5804__auto___15894;
if(cljs.core.chunked_seq_QMARK_(seq__15651_15895__$1)){
var c__5568__auto___15896 = cljs.core.chunk_first(seq__15651_15895__$1);
var G__15897 = cljs.core.chunk_rest(seq__15651_15895__$1);
var G__15898 = c__5568__auto___15896;
var G__15899 = cljs.core.count(c__5568__auto___15896);
var G__15900 = (0);
seq__15651_15844 = G__15897;
chunk__15655_15845 = G__15898;
count__15656_15846 = G__15899;
i__15657_15847 = G__15900;
continue;
} else {
var node_15901 = cljs.core.first(seq__15651_15895__$1);
if(cljs.core.not(node_15901.shadow$old)){
var path_match_15902 = shadow.cljs.devtools.client.browser.match_paths(node_15901.getAttribute("href"),path);
if(cljs.core.truth_(path_match_15902)){
var new_link_15903 = (function (){var G__15694 = node_15901.cloneNode(true);
G__15694.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_15902),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__15694;
})();
(node_15901.shadow$old = true);

(new_link_15903.onload = ((function (seq__15651_15844,chunk__15655_15845,count__15656_15846,i__15657_15847,seq__15537,chunk__15539,count__15540,i__15541,new_link_15903,path_match_15902,node_15901,seq__15651_15895__$1,temp__5804__auto___15894,path,map__15536,map__15536__$1,msg,updates,reload_info){
return (function (e){
var seq__15695_15904 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__15697_15905 = null;
var count__15698_15906 = (0);
var i__15699_15907 = (0);
while(true){
if((i__15699_15907 < count__15698_15906)){
var map__15703_15908 = chunk__15697_15905.cljs$core$IIndexed$_nth$arity$2(null,i__15699_15907);
var map__15703_15909__$1 = cljs.core.__destructure_map(map__15703_15908);
var task_15910 = map__15703_15909__$1;
var fn_str_15911 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15703_15909__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_15912 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15703_15909__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_15913 = goog.getObjectByName(fn_str_15911,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_15912)].join(''));

(fn_obj_15913.cljs$core$IFn$_invoke$arity$2 ? fn_obj_15913.cljs$core$IFn$_invoke$arity$2(path,new_link_15903) : fn_obj_15913.call(null,path,new_link_15903));


var G__15914 = seq__15695_15904;
var G__15915 = chunk__15697_15905;
var G__15916 = count__15698_15906;
var G__15917 = (i__15699_15907 + (1));
seq__15695_15904 = G__15914;
chunk__15697_15905 = G__15915;
count__15698_15906 = G__15916;
i__15699_15907 = G__15917;
continue;
} else {
var temp__5804__auto___15918__$1 = cljs.core.seq(seq__15695_15904);
if(temp__5804__auto___15918__$1){
var seq__15695_15919__$1 = temp__5804__auto___15918__$1;
if(cljs.core.chunked_seq_QMARK_(seq__15695_15919__$1)){
var c__5568__auto___15920 = cljs.core.chunk_first(seq__15695_15919__$1);
var G__15921 = cljs.core.chunk_rest(seq__15695_15919__$1);
var G__15922 = c__5568__auto___15920;
var G__15923 = cljs.core.count(c__5568__auto___15920);
var G__15924 = (0);
seq__15695_15904 = G__15921;
chunk__15697_15905 = G__15922;
count__15698_15906 = G__15923;
i__15699_15907 = G__15924;
continue;
} else {
var map__15704_15925 = cljs.core.first(seq__15695_15919__$1);
var map__15704_15926__$1 = cljs.core.__destructure_map(map__15704_15925);
var task_15927 = map__15704_15926__$1;
var fn_str_15928 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15704_15926__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_15929 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15704_15926__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_15930 = goog.getObjectByName(fn_str_15928,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_15929)].join(''));

(fn_obj_15930.cljs$core$IFn$_invoke$arity$2 ? fn_obj_15930.cljs$core$IFn$_invoke$arity$2(path,new_link_15903) : fn_obj_15930.call(null,path,new_link_15903));


var G__15931 = cljs.core.next(seq__15695_15919__$1);
var G__15932 = null;
var G__15933 = (0);
var G__15934 = (0);
seq__15695_15904 = G__15931;
chunk__15697_15905 = G__15932;
count__15698_15906 = G__15933;
i__15699_15907 = G__15934;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_15901);
});})(seq__15651_15844,chunk__15655_15845,count__15656_15846,i__15657_15847,seq__15537,chunk__15539,count__15540,i__15541,new_link_15903,path_match_15902,node_15901,seq__15651_15895__$1,temp__5804__auto___15894,path,map__15536,map__15536__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_15902], 0));

goog.dom.insertSiblingAfter(new_link_15903,node_15901);


var G__15935 = cljs.core.next(seq__15651_15895__$1);
var G__15936 = null;
var G__15937 = (0);
var G__15938 = (0);
seq__15651_15844 = G__15935;
chunk__15655_15845 = G__15936;
count__15656_15846 = G__15937;
i__15657_15847 = G__15938;
continue;
} else {
var G__15939 = cljs.core.next(seq__15651_15895__$1);
var G__15940 = null;
var G__15941 = (0);
var G__15942 = (0);
seq__15651_15844 = G__15939;
chunk__15655_15845 = G__15940;
count__15656_15846 = G__15941;
i__15657_15847 = G__15942;
continue;
}
} else {
var G__15943 = cljs.core.next(seq__15651_15895__$1);
var G__15944 = null;
var G__15945 = (0);
var G__15946 = (0);
seq__15651_15844 = G__15943;
chunk__15655_15845 = G__15944;
count__15656_15846 = G__15945;
i__15657_15847 = G__15946;
continue;
}
}
} else {
}
}
break;
}


var G__15947 = seq__15537;
var G__15948 = chunk__15539;
var G__15949 = count__15540;
var G__15950 = (i__15541 + (1));
seq__15537 = G__15947;
chunk__15539 = G__15948;
count__15540 = G__15949;
i__15541 = G__15950;
continue;
} else {
var G__15951 = seq__15537;
var G__15952 = chunk__15539;
var G__15953 = count__15540;
var G__15954 = (i__15541 + (1));
seq__15537 = G__15951;
chunk__15539 = G__15952;
count__15540 = G__15953;
i__15541 = G__15954;
continue;
}
} else {
var temp__5804__auto__ = cljs.core.seq(seq__15537);
if(temp__5804__auto__){
var seq__15537__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__15537__$1)){
var c__5568__auto__ = cljs.core.chunk_first(seq__15537__$1);
var G__15955 = cljs.core.chunk_rest(seq__15537__$1);
var G__15956 = c__5568__auto__;
var G__15957 = cljs.core.count(c__5568__auto__);
var G__15958 = (0);
seq__15537 = G__15955;
chunk__15539 = G__15956;
count__15540 = G__15957;
i__15541 = G__15958;
continue;
} else {
var path = cljs.core.first(seq__15537__$1);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__15705_15959 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__15709_15960 = null;
var count__15710_15961 = (0);
var i__15711_15962 = (0);
while(true){
if((i__15711_15962 < count__15710_15961)){
var node_15963 = chunk__15709_15960.cljs$core$IIndexed$_nth$arity$2(null,i__15711_15962);
if(cljs.core.not(node_15963.shadow$old)){
var path_match_15964 = shadow.cljs.devtools.client.browser.match_paths(node_15963.getAttribute("href"),path);
if(cljs.core.truth_(path_match_15964)){
var new_link_15965 = (function (){var G__15737 = node_15963.cloneNode(true);
G__15737.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_15964),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__15737;
})();
(node_15963.shadow$old = true);

(new_link_15965.onload = ((function (seq__15705_15959,chunk__15709_15960,count__15710_15961,i__15711_15962,seq__15537,chunk__15539,count__15540,i__15541,new_link_15965,path_match_15964,node_15963,path,seq__15537__$1,temp__5804__auto__,map__15536,map__15536__$1,msg,updates,reload_info){
return (function (e){
var seq__15738_15966 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__15740_15967 = null;
var count__15741_15968 = (0);
var i__15742_15969 = (0);
while(true){
if((i__15742_15969 < count__15741_15968)){
var map__15746_15970 = chunk__15740_15967.cljs$core$IIndexed$_nth$arity$2(null,i__15742_15969);
var map__15746_15971__$1 = cljs.core.__destructure_map(map__15746_15970);
var task_15972 = map__15746_15971__$1;
var fn_str_15973 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15746_15971__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_15974 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15746_15971__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_15975 = goog.getObjectByName(fn_str_15973,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_15974)].join(''));

(fn_obj_15975.cljs$core$IFn$_invoke$arity$2 ? fn_obj_15975.cljs$core$IFn$_invoke$arity$2(path,new_link_15965) : fn_obj_15975.call(null,path,new_link_15965));


var G__15976 = seq__15738_15966;
var G__15977 = chunk__15740_15967;
var G__15978 = count__15741_15968;
var G__15979 = (i__15742_15969 + (1));
seq__15738_15966 = G__15976;
chunk__15740_15967 = G__15977;
count__15741_15968 = G__15978;
i__15742_15969 = G__15979;
continue;
} else {
var temp__5804__auto___15980__$1 = cljs.core.seq(seq__15738_15966);
if(temp__5804__auto___15980__$1){
var seq__15738_15981__$1 = temp__5804__auto___15980__$1;
if(cljs.core.chunked_seq_QMARK_(seq__15738_15981__$1)){
var c__5568__auto___15982 = cljs.core.chunk_first(seq__15738_15981__$1);
var G__15983 = cljs.core.chunk_rest(seq__15738_15981__$1);
var G__15984 = c__5568__auto___15982;
var G__15985 = cljs.core.count(c__5568__auto___15982);
var G__15986 = (0);
seq__15738_15966 = G__15983;
chunk__15740_15967 = G__15984;
count__15741_15968 = G__15985;
i__15742_15969 = G__15986;
continue;
} else {
var map__15747_15987 = cljs.core.first(seq__15738_15981__$1);
var map__15747_15988__$1 = cljs.core.__destructure_map(map__15747_15987);
var task_15989 = map__15747_15988__$1;
var fn_str_15990 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15747_15988__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_15991 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15747_15988__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_15992 = goog.getObjectByName(fn_str_15990,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_15991)].join(''));

(fn_obj_15992.cljs$core$IFn$_invoke$arity$2 ? fn_obj_15992.cljs$core$IFn$_invoke$arity$2(path,new_link_15965) : fn_obj_15992.call(null,path,new_link_15965));


var G__15993 = cljs.core.next(seq__15738_15981__$1);
var G__15994 = null;
var G__15995 = (0);
var G__15996 = (0);
seq__15738_15966 = G__15993;
chunk__15740_15967 = G__15994;
count__15741_15968 = G__15995;
i__15742_15969 = G__15996;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_15963);
});})(seq__15705_15959,chunk__15709_15960,count__15710_15961,i__15711_15962,seq__15537,chunk__15539,count__15540,i__15541,new_link_15965,path_match_15964,node_15963,path,seq__15537__$1,temp__5804__auto__,map__15536,map__15536__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_15964], 0));

goog.dom.insertSiblingAfter(new_link_15965,node_15963);


var G__15997 = seq__15705_15959;
var G__15998 = chunk__15709_15960;
var G__15999 = count__15710_15961;
var G__16000 = (i__15711_15962 + (1));
seq__15705_15959 = G__15997;
chunk__15709_15960 = G__15998;
count__15710_15961 = G__15999;
i__15711_15962 = G__16000;
continue;
} else {
var G__16001 = seq__15705_15959;
var G__16002 = chunk__15709_15960;
var G__16003 = count__15710_15961;
var G__16004 = (i__15711_15962 + (1));
seq__15705_15959 = G__16001;
chunk__15709_15960 = G__16002;
count__15710_15961 = G__16003;
i__15711_15962 = G__16004;
continue;
}
} else {
var G__16005 = seq__15705_15959;
var G__16006 = chunk__15709_15960;
var G__16007 = count__15710_15961;
var G__16008 = (i__15711_15962 + (1));
seq__15705_15959 = G__16005;
chunk__15709_15960 = G__16006;
count__15710_15961 = G__16007;
i__15711_15962 = G__16008;
continue;
}
} else {
var temp__5804__auto___16009__$1 = cljs.core.seq(seq__15705_15959);
if(temp__5804__auto___16009__$1){
var seq__15705_16010__$1 = temp__5804__auto___16009__$1;
if(cljs.core.chunked_seq_QMARK_(seq__15705_16010__$1)){
var c__5568__auto___16011 = cljs.core.chunk_first(seq__15705_16010__$1);
var G__16012 = cljs.core.chunk_rest(seq__15705_16010__$1);
var G__16013 = c__5568__auto___16011;
var G__16014 = cljs.core.count(c__5568__auto___16011);
var G__16015 = (0);
seq__15705_15959 = G__16012;
chunk__15709_15960 = G__16013;
count__15710_15961 = G__16014;
i__15711_15962 = G__16015;
continue;
} else {
var node_16016 = cljs.core.first(seq__15705_16010__$1);
if(cljs.core.not(node_16016.shadow$old)){
var path_match_16017 = shadow.cljs.devtools.client.browser.match_paths(node_16016.getAttribute("href"),path);
if(cljs.core.truth_(path_match_16017)){
var new_link_16018 = (function (){var G__15748 = node_16016.cloneNode(true);
G__15748.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_16017),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__15748;
})();
(node_16016.shadow$old = true);

(new_link_16018.onload = ((function (seq__15705_15959,chunk__15709_15960,count__15710_15961,i__15711_15962,seq__15537,chunk__15539,count__15540,i__15541,new_link_16018,path_match_16017,node_16016,seq__15705_16010__$1,temp__5804__auto___16009__$1,path,seq__15537__$1,temp__5804__auto__,map__15536,map__15536__$1,msg,updates,reload_info){
return (function (e){
var seq__15749_16019 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__15751_16020 = null;
var count__15752_16021 = (0);
var i__15753_16022 = (0);
while(true){
if((i__15753_16022 < count__15752_16021)){
var map__15757_16023 = chunk__15751_16020.cljs$core$IIndexed$_nth$arity$2(null,i__15753_16022);
var map__15757_16024__$1 = cljs.core.__destructure_map(map__15757_16023);
var task_16025 = map__15757_16024__$1;
var fn_str_16026 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15757_16024__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_16027 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15757_16024__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_16028 = goog.getObjectByName(fn_str_16026,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_16027)].join(''));

(fn_obj_16028.cljs$core$IFn$_invoke$arity$2 ? fn_obj_16028.cljs$core$IFn$_invoke$arity$2(path,new_link_16018) : fn_obj_16028.call(null,path,new_link_16018));


var G__16029 = seq__15749_16019;
var G__16030 = chunk__15751_16020;
var G__16031 = count__15752_16021;
var G__16032 = (i__15753_16022 + (1));
seq__15749_16019 = G__16029;
chunk__15751_16020 = G__16030;
count__15752_16021 = G__16031;
i__15753_16022 = G__16032;
continue;
} else {
var temp__5804__auto___16033__$2 = cljs.core.seq(seq__15749_16019);
if(temp__5804__auto___16033__$2){
var seq__15749_16034__$1 = temp__5804__auto___16033__$2;
if(cljs.core.chunked_seq_QMARK_(seq__15749_16034__$1)){
var c__5568__auto___16035 = cljs.core.chunk_first(seq__15749_16034__$1);
var G__16036 = cljs.core.chunk_rest(seq__15749_16034__$1);
var G__16037 = c__5568__auto___16035;
var G__16038 = cljs.core.count(c__5568__auto___16035);
var G__16039 = (0);
seq__15749_16019 = G__16036;
chunk__15751_16020 = G__16037;
count__15752_16021 = G__16038;
i__15753_16022 = G__16039;
continue;
} else {
var map__15758_16040 = cljs.core.first(seq__15749_16034__$1);
var map__15758_16041__$1 = cljs.core.__destructure_map(map__15758_16040);
var task_16042 = map__15758_16041__$1;
var fn_str_16043 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15758_16041__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_16044 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15758_16041__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_16045 = goog.getObjectByName(fn_str_16043,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_16044)].join(''));

(fn_obj_16045.cljs$core$IFn$_invoke$arity$2 ? fn_obj_16045.cljs$core$IFn$_invoke$arity$2(path,new_link_16018) : fn_obj_16045.call(null,path,new_link_16018));


var G__16046 = cljs.core.next(seq__15749_16034__$1);
var G__16047 = null;
var G__16048 = (0);
var G__16049 = (0);
seq__15749_16019 = G__16046;
chunk__15751_16020 = G__16047;
count__15752_16021 = G__16048;
i__15753_16022 = G__16049;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_16016);
});})(seq__15705_15959,chunk__15709_15960,count__15710_15961,i__15711_15962,seq__15537,chunk__15539,count__15540,i__15541,new_link_16018,path_match_16017,node_16016,seq__15705_16010__$1,temp__5804__auto___16009__$1,path,seq__15537__$1,temp__5804__auto__,map__15536,map__15536__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_16017], 0));

goog.dom.insertSiblingAfter(new_link_16018,node_16016);


var G__16050 = cljs.core.next(seq__15705_16010__$1);
var G__16051 = null;
var G__16052 = (0);
var G__16053 = (0);
seq__15705_15959 = G__16050;
chunk__15709_15960 = G__16051;
count__15710_15961 = G__16052;
i__15711_15962 = G__16053;
continue;
} else {
var G__16054 = cljs.core.next(seq__15705_16010__$1);
var G__16055 = null;
var G__16056 = (0);
var G__16057 = (0);
seq__15705_15959 = G__16054;
chunk__15709_15960 = G__16055;
count__15710_15961 = G__16056;
i__15711_15962 = G__16057;
continue;
}
} else {
var G__16058 = cljs.core.next(seq__15705_16010__$1);
var G__16059 = null;
var G__16060 = (0);
var G__16061 = (0);
seq__15705_15959 = G__16058;
chunk__15709_15960 = G__16059;
count__15710_15961 = G__16060;
i__15711_15962 = G__16061;
continue;
}
}
} else {
}
}
break;
}


var G__16062 = cljs.core.next(seq__15537__$1);
var G__16063 = null;
var G__16064 = (0);
var G__16065 = (0);
seq__15537 = G__16062;
chunk__15539 = G__16063;
count__15540 = G__16064;
i__15541 = G__16065;
continue;
} else {
var G__16066 = cljs.core.next(seq__15537__$1);
var G__16067 = null;
var G__16068 = (0);
var G__16069 = (0);
seq__15537 = G__16066;
chunk__15539 = G__16067;
count__15540 = G__16068;
i__15541 = G__16069;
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
shadow.cljs.devtools.client.browser.client_info = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([shadow.cljs.devtools.client.browser.runtime_info,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"host","host",-1558485167),(cljs.core.truth_(goog.global.document)?new cljs.core.Keyword(null,"browser","browser",828191719):new cljs.core.Keyword(null,"browser-worker","browser-worker",1638998282)),new cljs.core.Keyword(null,"user-agent","user-agent",1220426212),[(cljs.core.truth_(goog.userAgent.OPERA)?"Opera":(cljs.core.truth_(goog.userAgent.product.CHROME)?"Chrome":(cljs.core.truth_(goog.userAgent.IE)?"MSIE":(cljs.core.truth_(goog.userAgent.EDGE)?"Edge":(cljs.core.truth_(goog.userAgent.GECKO)?"Firefox":(cljs.core.truth_(goog.userAgent.SAFARI)?"Safari":(cljs.core.truth_(goog.userAgent.WEBKIT)?"Webkit":null)))))))," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.VERSION)," [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.PLATFORM),"]"].join(''),new cljs.core.Keyword(null,"dom","dom",-1236537922),(!((goog.global.document == null)))], null)], 0));
if((typeof shadow !== 'undefined') && (typeof shadow.cljs !== 'undefined') && (typeof shadow.cljs.devtools !== 'undefined') && (typeof shadow.cljs.devtools.client !== 'undefined') && (typeof shadow.cljs.devtools.client.browser !== 'undefined') && (typeof shadow.cljs.devtools.client.browser.ws_was_welcome_ref !== 'undefined')){
} else {
shadow.cljs.devtools.client.browser.ws_was_welcome_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
}
if(((shadow.cljs.devtools.client.env.enabled) && ((shadow.cljs.devtools.client.env.worker_client_id > (0))))){
(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$_js_eval$arity$2 = (function (this$,code){
var this$__$1 = this;
return shadow.cljs.devtools.client.browser.global_eval(code);
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_invoke$arity$3 = (function (this$,ns,p__15759){
var map__15760 = p__15759;
var map__15760__$1 = cljs.core.__destructure_map(map__15760);
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15760__$1,new cljs.core.Keyword(null,"js","js",1768080579));
var this$__$1 = this;
return shadow.cljs.devtools.client.browser.global_eval(js);
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_init$arity$4 = (function (runtime,p__15761,done,error){
var map__15762 = p__15761;
var map__15762__$1 = cljs.core.__destructure_map(map__15762);
var repl_sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15762__$1,new cljs.core.Keyword(null,"repl-sources","repl-sources",723867535));
var runtime__$1 = this;
return shadow.cljs.devtools.client.shared.load_sources(runtime__$1,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2(shadow.cljs.devtools.client.env.src_is_loaded_QMARK_,repl_sources)),(function (sources){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null));
}));
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_require$arity$4 = (function (runtime,p__15763,done,error){
var map__15764 = p__15763;
var map__15764__$1 = cljs.core.__destructure_map(map__15764);
var msg = map__15764__$1;
var sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15764__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
var reload_namespaces = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15764__$1,new cljs.core.Keyword(null,"reload-namespaces","reload-namespaces",250210134));
var js_requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15764__$1,new cljs.core.Keyword(null,"js-requires","js-requires",-1311472051));
var runtime__$1 = this;
var sources_to_load = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p__15765){
var map__15766 = p__15765;
var map__15766__$1 = cljs.core.__destructure_map(map__15766);
var src = map__15766__$1;
var provides = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15766__$1,new cljs.core.Keyword(null,"provides","provides",-1634397992));
var and__5043__auto__ = shadow.cljs.devtools.client.env.src_is_loaded_QMARK_(src);
if(cljs.core.truth_(and__5043__auto__)){
return cljs.core.not(cljs.core.some(reload_namespaces,provides));
} else {
return and__5043__auto__;
}
}),sources));
if(cljs.core.not(cljs.core.seq(sources_to_load))){
var G__15767 = cljs.core.PersistentVector.EMPTY;
return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(G__15767) : done.call(null,G__15767));
} else {
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3(runtime__$1,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"cljs-load-sources","cljs-load-sources",-1458295962),new cljs.core.Keyword(null,"to","to",192099007),shadow.cljs.devtools.client.env.worker_client_id,new cljs.core.Keyword(null,"sources","sources",-321166424),cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582)),sources_to_load)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"cljs-sources","cljs-sources",31121610),(function (p__15768){
var map__15769 = p__15768;
var map__15769__$1 = cljs.core.__destructure_map(map__15769);
var msg__$1 = map__15769__$1;
var sources__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15769__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
try{shadow.cljs.devtools.client.browser.do_js_load(sources__$1);

if(cljs.core.seq(js_requires)){
shadow.cljs.devtools.client.browser.do_js_requires(js_requires);
} else {
}

return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(sources_to_load) : done.call(null,sources_to_load));
}catch (e15770){var ex = e15770;
return (error.cljs$core$IFn$_invoke$arity$1 ? error.cljs$core$IFn$_invoke$arity$1(ex) : error.call(null,ex));
}})], null));
}
}));

shadow.cljs.devtools.client.shared.add_plugin_BANG_(new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),cljs.core.PersistentHashSet.EMPTY,(function (p__15771){
var map__15772 = p__15771;
var map__15772__$1 = cljs.core.__destructure_map(map__15772);
var env = map__15772__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15772__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var svc = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime], null);
shadow.remote.runtime.api.add_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125),(function (){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,true);

shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.env.patch_goog_BANG_();

return shadow.cljs.devtools.client.browser.devtools_msg(["#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"client-id","client-id",-464622140).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"state-ref","state-ref",2127874952).cljs$core$IFn$_invoke$arity$1(runtime))))," ready!"].join(''));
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

return shadow.cljs.devtools.client.hud.connection_error(["Stale Output! Your loaded JS was not produced by the running shadow-cljs instance."," Is the watch for this build running?"].join(''));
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
}),new cljs.core.Keyword("shadow.cljs.devtools.client.env","worker-notify","shadow.cljs.devtools.client.env/worker-notify",-1456820670),(function (p__15773){
var map__15774 = p__15773;
var map__15774__$1 = cljs.core.__destructure_map(map__15774);
var event_op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15774__$1,new cljs.core.Keyword(null,"event-op","event-op",200358057));
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15774__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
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
}),(function (p__15775){
var map__15776 = p__15775;
var map__15776__$1 = cljs.core.__destructure_map(map__15776);
var svc = map__15776__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15776__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
return shadow.remote.runtime.api.del_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282));
}));

shadow.cljs.devtools.client.shared.init_runtime_BANG_(shadow.cljs.devtools.client.browser.client_info,shadow.cljs.devtools.client.websocket.start,shadow.cljs.devtools.client.websocket.send,shadow.cljs.devtools.client.websocket.stop);
} else {
}

//# sourceMappingURL=shadow.cljs.devtools.client.browser.js.map
