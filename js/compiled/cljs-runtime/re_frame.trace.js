goog.provide('re_frame.trace');
re_frame.trace.id = cljs.core.atom.cljs$core$IFn$_invoke$arity$1((0));
re_frame.trace._STAR_current_trace_STAR_ = null;
re_frame.trace.reset_tracing_BANG_ = (function re_frame$trace$reset_tracing_BANG_(){
return cljs.core.reset_BANG_(re_frame.trace.id,(0));
});
/**
 * @define {boolean}
 * @type {boolean}
 */
re_frame.trace.trace_enabled_QMARK_ = goog.define("re_frame.trace.trace_enabled_QMARK_",false);
/**
 * See https://groups.google.com/d/msg/clojurescript/jk43kmYiMhA/IHglVr_TPdgJ for more details
 */
re_frame.trace.is_trace_enabled_QMARK_ = (function re_frame$trace$is_trace_enabled_QMARK_(){
return re_frame.trace.trace_enabled_QMARK_;
});
re_frame.trace.trace_cbs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
if((typeof re_frame !== 'undefined') && (typeof re_frame.trace !== 'undefined') && (typeof re_frame.trace.traces !== 'undefined')){
} else {
re_frame.trace.traces = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentVector.EMPTY);
}
if((typeof re_frame !== 'undefined') && (typeof re_frame.trace !== 'undefined') && (typeof re_frame.trace.next_delivery !== 'undefined')){
} else {
re_frame.trace.next_delivery = cljs.core.atom.cljs$core$IFn$_invoke$arity$1((0));
}
/**
 * Registers a tracing callback function which will receive a collection of one or more traces.
 *   Will replace an existing callback function if it shares the same key.
 */
re_frame.trace.register_trace_cb = (function re_frame$trace$register_trace_cb(key,f){
if(re_frame.trace.trace_enabled_QMARK_){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(re_frame.trace.trace_cbs,cljs.core.assoc,key,f);
} else {
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Tracing is not enabled. Please set {\"re_frame.trace.trace_enabled_QMARK_\" true} in :closure-defines. See: https://github.com/day8/re-frame-10x#installation."], 0));
}
});
re_frame.trace.remove_trace_cb = (function re_frame$trace$remove_trace_cb(key){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(re_frame.trace.trace_cbs,cljs.core.dissoc,key);

return null;
});
re_frame.trace.next_id = (function re_frame$trace$next_id(){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(re_frame.trace.id,cljs.core.inc);
});
re_frame.trace.start_trace = (function re_frame$trace$start_trace(p__23720){
var map__23723 = p__23720;
var map__23723__$1 = cljs.core.__destructure_map(map__23723);
var operation = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23723__$1,new cljs.core.Keyword(null,"operation","operation",-1267664310));
var op_type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23723__$1,new cljs.core.Keyword(null,"op-type","op-type",-1636141668));
var tags = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23723__$1,new cljs.core.Keyword(null,"tags","tags",1771418977));
var child_of = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23723__$1,new cljs.core.Keyword(null,"child-of","child-of",-903376662));
return new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"id","id",-1388402092),re_frame.trace.next_id(),new cljs.core.Keyword(null,"operation","operation",-1267664310),operation,new cljs.core.Keyword(null,"op-type","op-type",-1636141668),op_type,new cljs.core.Keyword(null,"tags","tags",1771418977),tags,new cljs.core.Keyword(null,"child-of","child-of",-903376662),(function (){var or__5142__auto__ = child_of;
if(cljs.core.truth_(or__5142__auto__)){
return or__5142__auto__;
} else {
return new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(re_frame.trace._STAR_current_trace_STAR_);
}
})(),new cljs.core.Keyword(null,"start","start",-355208981),re_frame.interop.now()], null);
});
re_frame.trace.debounce_time = (50);
re_frame.trace.debounce = (function re_frame$trace$debounce(f,interval){
return goog.functions.debounce(f,interval);
});
re_frame.trace.schedule_debounce = re_frame.trace.debounce((function re_frame$trace$tracing_cb_debounced(){
var seq__23725_23770 = cljs.core.seq(cljs.core.deref(re_frame.trace.trace_cbs));
var chunk__23726_23771 = null;
var count__23727_23772 = (0);
var i__23728_23773 = (0);
while(true){
if((i__23728_23773 < count__23727_23772)){
var vec__23740_23774 = chunk__23726_23771.cljs$core$IIndexed$_nth$arity$2(null,i__23728_23773);
var k_23776 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23740_23774,(0),null);
var cb_23777 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23740_23774,(1),null);
try{var G__23744_23778 = cljs.core.deref(re_frame.trace.traces);
(cb_23777.cljs$core$IFn$_invoke$arity$1 ? cb_23777.cljs$core$IFn$_invoke$arity$1(G__23744_23778) : cb_23777.call(null,G__23744_23778));
}catch (e23743){var e_23779 = e23743;
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Error thrown from trace cb",k_23776,"while storing",cljs.core.deref(re_frame.trace.traces),e_23779], 0));
}

var G__23780 = seq__23725_23770;
var G__23781 = chunk__23726_23771;
var G__23782 = count__23727_23772;
var G__23783 = (i__23728_23773 + (1));
seq__23725_23770 = G__23780;
chunk__23726_23771 = G__23781;
count__23727_23772 = G__23782;
i__23728_23773 = G__23783;
continue;
} else {
var temp__5825__auto___23785 = cljs.core.seq(seq__23725_23770);
if(temp__5825__auto___23785){
var seq__23725_23786__$1 = temp__5825__auto___23785;
if(cljs.core.chunked_seq_QMARK_(seq__23725_23786__$1)){
var c__5673__auto___23787 = cljs.core.chunk_first(seq__23725_23786__$1);
var G__23788 = cljs.core.chunk_rest(seq__23725_23786__$1);
var G__23789 = c__5673__auto___23787;
var G__23790 = cljs.core.count(c__5673__auto___23787);
var G__23791 = (0);
seq__23725_23770 = G__23788;
chunk__23726_23771 = G__23789;
count__23727_23772 = G__23790;
i__23728_23773 = G__23791;
continue;
} else {
var vec__23745_23792 = cljs.core.first(seq__23725_23786__$1);
var k_23793 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23745_23792,(0),null);
var cb_23794 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23745_23792,(1),null);
try{var G__23749_23795 = cljs.core.deref(re_frame.trace.traces);
(cb_23794.cljs$core$IFn$_invoke$arity$1 ? cb_23794.cljs$core$IFn$_invoke$arity$1(G__23749_23795) : cb_23794.call(null,G__23749_23795));
}catch (e23748){var e_23796 = e23748;
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Error thrown from trace cb",k_23793,"while storing",cljs.core.deref(re_frame.trace.traces),e_23796], 0));
}

var G__23801 = cljs.core.next(seq__23725_23786__$1);
var G__23802 = null;
var G__23803 = (0);
var G__23804 = (0);
seq__23725_23770 = G__23801;
chunk__23726_23771 = G__23802;
count__23727_23772 = G__23803;
i__23728_23773 = G__23804;
continue;
}
} else {
}
}
break;
}

return cljs.core.reset_BANG_(re_frame.trace.traces,cljs.core.PersistentVector.EMPTY);
}),re_frame.trace.debounce_time);
re_frame.trace.run_tracing_callbacks_BANG_ = (function re_frame$trace$run_tracing_callbacks_BANG_(now){
if(((cljs.core.deref(re_frame.trace.next_delivery) - (25)) < now)){
(re_frame.trace.schedule_debounce.cljs$core$IFn$_invoke$arity$0 ? re_frame.trace.schedule_debounce.cljs$core$IFn$_invoke$arity$0() : re_frame.trace.schedule_debounce.call(null));

return cljs.core.reset_BANG_(re_frame.trace.next_delivery,(now + re_frame.trace.debounce_time));
} else {
return null;
}
});

//# sourceMappingURL=re_frame.trace.js.map
