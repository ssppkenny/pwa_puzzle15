goog.provide('re_frame.fx');
re_frame.fx.kind = new cljs.core.Keyword(null,"fx","fx",-1237829572);
if(cljs.core.truth_((re_frame.registrar.kinds.cljs$core$IFn$_invoke$arity$1 ? re_frame.registrar.kinds.cljs$core$IFn$_invoke$arity$1(re_frame.fx.kind) : re_frame.registrar.kinds.call(null,re_frame.fx.kind)))){
} else {
throw (new Error("Assert failed: (re-frame.registrar/kinds kind)"));
}
re_frame.fx.reg_fx = (function re_frame$fx$reg_fx(id,handler){
return re_frame.registrar.register_handler(re_frame.fx.kind,id,handler);
});
/**
 * An interceptor whose `:after` actions the contents of `:effects`. As a result,
 *   this interceptor is Domino 3.
 * 
 *   This interceptor is silently added (by reg-event-db etc) to the front of
 *   interceptor chains for all events.
 * 
 *   For each key in `:effects` (a map), it calls the registered `effects handler`
 *   (see `reg-fx` for registration of effect handlers).
 * 
 *   So, if `:effects` was:
 *    {:dispatch  [:hello 42]
 *     :db        {...}
 *     :undo      "set flag"}
 * 
 *   it will call the registered effect handlers for each of the map's keys:
 *   `:dispatch`, `:undo` and `:db`. When calling each handler, provides the map
 *   value for that key - so in the example above the effect handler for :dispatch
 *   will be given one arg `[:hello 42]`.
 * 
 *   You cannot rely on the ordering in which effects are executed, other than that
 *   `:db` is guaranteed to be executed first.
 */
re_frame.fx.do_fx = re_frame.interceptor.__GT_interceptor.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"do-fx","do-fx",1194163050),new cljs.core.Keyword(null,"after","after",594996914),(function re_frame$fx$do_fx_after(context){
if(re_frame.trace.is_trace_enabled_QMARK_()){
var _STAR_current_trace_STAR__orig_val__24499 = re_frame.trace._STAR_current_trace_STAR_;
var _STAR_current_trace_STAR__temp_val__24500 = re_frame.trace.start_trace(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"op-type","op-type",-1636141668),new cljs.core.Keyword("event","do-fx","event/do-fx",1357330452)], null));
(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__temp_val__24500);

try{try{var effects = new cljs.core.Keyword(null,"effects","effects",-282369292).cljs$core$IFn$_invoke$arity$1(context);
var effects_without_db = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(effects,new cljs.core.Keyword(null,"db","db",993250759));
var temp__5825__auto___24679 = new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(effects);
if(cljs.core.truth_(temp__5825__auto___24679)){
var new_db_24680 = temp__5825__auto___24679;
var fexpr__24503_24681 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,new cljs.core.Keyword(null,"db","db",993250759),false);
(fexpr__24503_24681.cljs$core$IFn$_invoke$arity$1 ? fexpr__24503_24681.cljs$core$IFn$_invoke$arity$1(new_db_24680) : fexpr__24503_24681.call(null,new_db_24680));
} else {
}

var seq__24504 = cljs.core.seq(effects_without_db);
var chunk__24505 = null;
var count__24506 = (0);
var i__24507 = (0);
while(true){
if((i__24507 < count__24506)){
var vec__24528 = chunk__24505.cljs$core$IIndexed$_nth$arity$2(null,i__24507);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24528,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24528,(1),null);
var temp__5823__auto___24694 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5823__auto___24694)){
var effect_fn_24700 = temp__5823__auto___24694;
(effect_fn_24700.cljs$core$IFn$_invoke$arity$1 ? effect_fn_24700.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_24700.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring.",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"event","event",301435442),effect_key))?(""+"You may be trying to return a coeffect map from an event-fx handler. "+"See https://day8.github.io/re-frame/use-cofx-as-fx/"):null)], 0));
}


var G__24703 = seq__24504;
var G__24704 = chunk__24505;
var G__24705 = count__24506;
var G__24706 = (i__24507 + (1));
seq__24504 = G__24703;
chunk__24505 = G__24704;
count__24506 = G__24705;
i__24507 = G__24706;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__24504);
if(temp__5825__auto__){
var seq__24504__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__24504__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__24504__$1);
var G__24707 = cljs.core.chunk_rest(seq__24504__$1);
var G__24708 = c__5673__auto__;
var G__24709 = cljs.core.count(c__5673__auto__);
var G__24710 = (0);
seq__24504 = G__24707;
chunk__24505 = G__24708;
count__24506 = G__24709;
i__24507 = G__24710;
continue;
} else {
var vec__24540 = cljs.core.first(seq__24504__$1);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24540,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24540,(1),null);
var temp__5823__auto___24738 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5823__auto___24738)){
var effect_fn_24740 = temp__5823__auto___24738;
(effect_fn_24740.cljs$core$IFn$_invoke$arity$1 ? effect_fn_24740.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_24740.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring.",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"event","event",301435442),effect_key))?(""+"You may be trying to return a coeffect map from an event-fx handler. "+"See https://day8.github.io/re-frame/use-cofx-as-fx/"):null)], 0));
}


var G__24752 = cljs.core.next(seq__24504__$1);
var G__24753 = null;
var G__24754 = (0);
var G__24755 = (0);
seq__24504 = G__24752;
chunk__24505 = G__24753;
count__24506 = G__24754;
i__24507 = G__24755;
continue;
}
} else {
return null;
}
}
break;
}
}finally {if(re_frame.trace.is_trace_enabled_QMARK_()){
var end__23692__auto___24763 = re_frame.interop.now();
var duration__23693__auto___24764 = (end__23692__auto___24763 - new cljs.core.Keyword(null,"start","start",-355208981).cljs$core$IFn$_invoke$arity$1(re_frame.trace._STAR_current_trace_STAR_));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(re_frame.trace.traces,cljs.core.conj,cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(re_frame.trace._STAR_current_trace_STAR_,new cljs.core.Keyword(null,"duration","duration",1444101068),duration__23693__auto___24764,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"end","end",-268185958),re_frame.interop.now()], 0)));

re_frame.trace.run_tracing_callbacks_BANG_(end__23692__auto___24763);
} else {
}
}}finally {(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__orig_val__24499);
}} else {
var effects = new cljs.core.Keyword(null,"effects","effects",-282369292).cljs$core$IFn$_invoke$arity$1(context);
var effects_without_db = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(effects,new cljs.core.Keyword(null,"db","db",993250759));
var temp__5825__auto___24775 = new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(effects);
if(cljs.core.truth_(temp__5825__auto___24775)){
var new_db_24776 = temp__5825__auto___24775;
var fexpr__24545_24777 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,new cljs.core.Keyword(null,"db","db",993250759),false);
(fexpr__24545_24777.cljs$core$IFn$_invoke$arity$1 ? fexpr__24545_24777.cljs$core$IFn$_invoke$arity$1(new_db_24776) : fexpr__24545_24777.call(null,new_db_24776));
} else {
}

var seq__24548 = cljs.core.seq(effects_without_db);
var chunk__24549 = null;
var count__24550 = (0);
var i__24551 = (0);
while(true){
if((i__24551 < count__24550)){
var vec__24570 = chunk__24549.cljs$core$IIndexed$_nth$arity$2(null,i__24551);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24570,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24570,(1),null);
var temp__5823__auto___24781 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5823__auto___24781)){
var effect_fn_24782 = temp__5823__auto___24781;
(effect_fn_24782.cljs$core$IFn$_invoke$arity$1 ? effect_fn_24782.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_24782.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring.",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"event","event",301435442),effect_key))?(""+"You may be trying to return a coeffect map from an event-fx handler. "+"See https://day8.github.io/re-frame/use-cofx-as-fx/"):null)], 0));
}


var G__24783 = seq__24548;
var G__24784 = chunk__24549;
var G__24785 = count__24550;
var G__24786 = (i__24551 + (1));
seq__24548 = G__24783;
chunk__24549 = G__24784;
count__24550 = G__24785;
i__24551 = G__24786;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__24548);
if(temp__5825__auto__){
var seq__24548__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__24548__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__24548__$1);
var G__24794 = cljs.core.chunk_rest(seq__24548__$1);
var G__24795 = c__5673__auto__;
var G__24796 = cljs.core.count(c__5673__auto__);
var G__24797 = (0);
seq__24548 = G__24794;
chunk__24549 = G__24795;
count__24550 = G__24796;
i__24551 = G__24797;
continue;
} else {
var vec__24575 = cljs.core.first(seq__24548__$1);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24575,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24575,(1),null);
var temp__5823__auto___24803 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5823__auto___24803)){
var effect_fn_24804 = temp__5823__auto___24803;
(effect_fn_24804.cljs$core$IFn$_invoke$arity$1 ? effect_fn_24804.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_24804.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring.",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"event","event",301435442),effect_key))?(""+"You may be trying to return a coeffect map from an event-fx handler. "+"See https://day8.github.io/re-frame/use-cofx-as-fx/"):null)], 0));
}


var G__24817 = cljs.core.next(seq__24548__$1);
var G__24818 = null;
var G__24819 = (0);
var G__24820 = (0);
seq__24548 = G__24817;
chunk__24549 = G__24818;
count__24550 = G__24819;
i__24551 = G__24820;
continue;
}
} else {
return null;
}
}
break;
}
}
})], 0));
re_frame.fx.dispatch_later = (function re_frame$fx$dispatch_later(p__24581){
var map__24582 = p__24581;
var map__24582__$1 = cljs.core.__destructure_map(map__24582);
var effect = map__24582__$1;
var ms = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24582__$1,new cljs.core.Keyword(null,"ms","ms",-1152709733));
var dispatch = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__24582__$1,new cljs.core.Keyword(null,"dispatch","dispatch",1319337009));
if(((cljs.core.empty_QMARK_(dispatch)) || ((!(typeof ms === 'number'))))){
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: ignoring bad :dispatch-later value:",effect], 0));
} else {
return re_frame.interop.set_timeout_BANG_((function (){
return re_frame.router.dispatch(dispatch);
}),ms);
}
});
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"dispatch-later","dispatch-later",291951390),(function (value){
if(cljs.core.map_QMARK_(value)){
return re_frame.fx.dispatch_later(value);
} else {
var seq__24587 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,value));
var chunk__24588 = null;
var count__24589 = (0);
var i__24590 = (0);
while(true){
if((i__24590 < count__24589)){
var effect = chunk__24588.cljs$core$IIndexed$_nth$arity$2(null,i__24590);
re_frame.fx.dispatch_later(effect);


var G__24861 = seq__24587;
var G__24862 = chunk__24588;
var G__24863 = count__24589;
var G__24864 = (i__24590 + (1));
seq__24587 = G__24861;
chunk__24588 = G__24862;
count__24589 = G__24863;
i__24590 = G__24864;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__24587);
if(temp__5825__auto__){
var seq__24587__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__24587__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__24587__$1);
var G__24872 = cljs.core.chunk_rest(seq__24587__$1);
var G__24873 = c__5673__auto__;
var G__24874 = cljs.core.count(c__5673__auto__);
var G__24875 = (0);
seq__24587 = G__24872;
chunk__24588 = G__24873;
count__24589 = G__24874;
i__24590 = G__24875;
continue;
} else {
var effect = cljs.core.first(seq__24587__$1);
re_frame.fx.dispatch_later(effect);


var G__24884 = cljs.core.next(seq__24587__$1);
var G__24885 = null;
var G__24886 = (0);
var G__24887 = (0);
seq__24587 = G__24884;
chunk__24588 = G__24885;
count__24589 = G__24886;
i__24590 = G__24887;
continue;
}
} else {
return null;
}
}
break;
}
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"fx","fx",-1237829572),(function (seq_of_effects){
if((!(cljs.core.sequential_QMARK_(seq_of_effects)))){
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: \":fx\" effect expects a seq, but was given ",cljs.core.type(seq_of_effects)], 0));
} else {
var seq__24603 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,seq_of_effects));
var chunk__24604 = null;
var count__24605 = (0);
var i__24606 = (0);
while(true){
if((i__24606 < count__24605)){
var vec__24629 = chunk__24604.cljs$core$IIndexed$_nth$arity$2(null,i__24606);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24629,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24629,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"db","db",993250759),effect_key)){
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: \":fx\" effect should not contain a :db effect"], 0));
} else {
}

var temp__5823__auto___24912 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5823__auto___24912)){
var effect_fn_24917 = temp__5823__auto___24912;
(effect_fn_24917.cljs$core$IFn$_invoke$arity$1 ? effect_fn_24917.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_24917.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: in \":fx\" effect found ",effect_key," which has no associated handler. Ignoring."], 0));
}


var G__24922 = seq__24603;
var G__24923 = chunk__24604;
var G__24924 = count__24605;
var G__24925 = (i__24606 + (1));
seq__24603 = G__24922;
chunk__24604 = G__24923;
count__24605 = G__24924;
i__24606 = G__24925;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__24603);
if(temp__5825__auto__){
var seq__24603__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__24603__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__24603__$1);
var G__24944 = cljs.core.chunk_rest(seq__24603__$1);
var G__24945 = c__5673__auto__;
var G__24946 = cljs.core.count(c__5673__auto__);
var G__24947 = (0);
seq__24603 = G__24944;
chunk__24604 = G__24945;
count__24605 = G__24946;
i__24606 = G__24947;
continue;
} else {
var vec__24636 = cljs.core.first(seq__24603__$1);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24636,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__24636,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"db","db",993250759),effect_key)){
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: \":fx\" effect should not contain a :db effect"], 0));
} else {
}

var temp__5823__auto___24957 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5823__auto___24957)){
var effect_fn_24959 = temp__5823__auto___24957;
(effect_fn_24959.cljs$core$IFn$_invoke$arity$1 ? effect_fn_24959.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_24959.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: in \":fx\" effect found ",effect_key," which has no associated handler. Ignoring."], 0));
}


var G__24961 = cljs.core.next(seq__24603__$1);
var G__24962 = null;
var G__24963 = (0);
var G__24964 = (0);
seq__24603 = G__24961;
chunk__24604 = G__24962;
count__24605 = G__24963;
i__24606 = G__24964;
continue;
}
} else {
return null;
}
}
break;
}
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),(function (value){
if((!(cljs.core.vector_QMARK_(value)))){
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: ignoring bad :dispatch value. Expected a vector, but got:",value], 0));
} else {
return re_frame.router.dispatch(value);
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"dispatch-n","dispatch-n",-504469236),(function (value){
if((!(cljs.core.sequential_QMARK_(value)))){
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: ignoring bad :dispatch-n value. Expected a collection, but got:",value], 0));
} else {
var seq__24646 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,value));
var chunk__24647 = null;
var count__24648 = (0);
var i__24649 = (0);
while(true){
if((i__24649 < count__24648)){
var event = chunk__24647.cljs$core$IIndexed$_nth$arity$2(null,i__24649);
re_frame.router.dispatch(event);


var G__25000 = seq__24646;
var G__25001 = chunk__24647;
var G__25002 = count__24648;
var G__25003 = (i__24649 + (1));
seq__24646 = G__25000;
chunk__24647 = G__25001;
count__24648 = G__25002;
i__24649 = G__25003;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__24646);
if(temp__5825__auto__){
var seq__24646__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__24646__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__24646__$1);
var G__25018 = cljs.core.chunk_rest(seq__24646__$1);
var G__25019 = c__5673__auto__;
var G__25020 = cljs.core.count(c__5673__auto__);
var G__25021 = (0);
seq__24646 = G__25018;
chunk__24647 = G__25019;
count__24648 = G__25020;
i__24649 = G__25021;
continue;
} else {
var event = cljs.core.first(seq__24646__$1);
re_frame.router.dispatch(event);


var G__25030 = cljs.core.next(seq__24646__$1);
var G__25031 = null;
var G__25032 = (0);
var G__25033 = (0);
seq__24646 = G__25030;
chunk__24647 = G__25031;
count__24648 = G__25032;
i__24649 = G__25033;
continue;
}
} else {
return null;
}
}
break;
}
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"deregister-event-handler","deregister-event-handler",-1096518994),(function (value){
var clear_event = cljs.core.partial.cljs$core$IFn$_invoke$arity$2(re_frame.registrar.clear_handlers,re_frame.events.kind);
if(cljs.core.sequential_QMARK_(value)){
var seq__24656 = cljs.core.seq(value);
var chunk__24657 = null;
var count__24658 = (0);
var i__24659 = (0);
while(true){
if((i__24659 < count__24658)){
var event = chunk__24657.cljs$core$IIndexed$_nth$arity$2(null,i__24659);
clear_event(event);


var G__25044 = seq__24656;
var G__25045 = chunk__24657;
var G__25046 = count__24658;
var G__25047 = (i__24659 + (1));
seq__24656 = G__25044;
chunk__24657 = G__25045;
count__24658 = G__25046;
i__24659 = G__25047;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__24656);
if(temp__5825__auto__){
var seq__24656__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__24656__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__24656__$1);
var G__25056 = cljs.core.chunk_rest(seq__24656__$1);
var G__25057 = c__5673__auto__;
var G__25058 = cljs.core.count(c__5673__auto__);
var G__25059 = (0);
seq__24656 = G__25056;
chunk__24657 = G__25057;
count__24658 = G__25058;
i__24659 = G__25059;
continue;
} else {
var event = cljs.core.first(seq__24656__$1);
clear_event(event);


var G__25067 = cljs.core.next(seq__24656__$1);
var G__25068 = null;
var G__25069 = (0);
var G__25070 = (0);
seq__24656 = G__25067;
chunk__24657 = G__25068;
count__24658 = G__25069;
i__24659 = G__25070;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return clear_event(value);
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"db","db",993250759),(function (value){
if((!((cljs.core.deref(re_frame.db.app_db) === value)))){
return cljs.core.reset_BANG_(re_frame.db.app_db,value);
} else {
if(re_frame.trace.is_trace_enabled_QMARK_()){
var _STAR_current_trace_STAR__orig_val__24663 = re_frame.trace._STAR_current_trace_STAR_;
var _STAR_current_trace_STAR__temp_val__24664 = re_frame.trace.start_trace(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"op-type","op-type",-1636141668),new cljs.core.Keyword("reagent","quiescent","reagent/quiescent",-16138681)], null));
(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__temp_val__24664);

try{try{return null;
}finally {if(re_frame.trace.is_trace_enabled_QMARK_()){
var end__23692__auto___25091 = re_frame.interop.now();
var duration__23693__auto___25092 = (end__23692__auto___25091 - new cljs.core.Keyword(null,"start","start",-355208981).cljs$core$IFn$_invoke$arity$1(re_frame.trace._STAR_current_trace_STAR_));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(re_frame.trace.traces,cljs.core.conj,cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(re_frame.trace._STAR_current_trace_STAR_,new cljs.core.Keyword(null,"duration","duration",1444101068),duration__23693__auto___25092,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"end","end",-268185958),re_frame.interop.now()], 0)));

re_frame.trace.run_tracing_callbacks_BANG_(end__23692__auto___25091);
} else {
}
}}finally {(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__orig_val__24663);
}} else {
return null;
}
}
}));

//# sourceMappingURL=re_frame.fx.js.map
