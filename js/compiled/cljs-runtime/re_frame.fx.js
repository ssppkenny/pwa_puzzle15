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
var _STAR_current_trace_STAR__orig_val__13005 = re_frame.trace._STAR_current_trace_STAR_;
var _STAR_current_trace_STAR__temp_val__13006 = re_frame.trace.start_trace(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"op-type","op-type",-1636141668),new cljs.core.Keyword("event","do-fx","event/do-fx",1357330452)], null));
(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__temp_val__13006);

try{try{var effects = new cljs.core.Keyword(null,"effects","effects",-282369292).cljs$core$IFn$_invoke$arity$1(context);
var effects_without_db = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(effects,new cljs.core.Keyword(null,"db","db",993250759));
var temp__5804__auto___13118 = new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(effects);
if(cljs.core.truth_(temp__5804__auto___13118)){
var new_db_13119 = temp__5804__auto___13118;
var fexpr__13009_13120 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,new cljs.core.Keyword(null,"db","db",993250759),false);
(fexpr__13009_13120.cljs$core$IFn$_invoke$arity$1 ? fexpr__13009_13120.cljs$core$IFn$_invoke$arity$1(new_db_13119) : fexpr__13009_13120.call(null,new_db_13119));
} else {
}

var seq__13010 = cljs.core.seq(effects_without_db);
var chunk__13011 = null;
var count__13012 = (0);
var i__13013 = (0);
while(true){
if((i__13013 < count__13012)){
var vec__13025 = chunk__13011.cljs$core$IIndexed$_nth$arity$2(null,i__13013);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13025,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13025,(1),null);
var temp__5802__auto___13121 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5802__auto___13121)){
var effect_fn_13122 = temp__5802__auto___13121;
(effect_fn_13122.cljs$core$IFn$_invoke$arity$1 ? effect_fn_13122.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_13122.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring.",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"event","event",301435442),effect_key))?["You may be trying to return a coeffect map from an event-fx handler. ","See https://day8.github.io/re-frame/use-cofx-as-fx/"].join(''):null)], 0));
}


var G__13123 = seq__13010;
var G__13124 = chunk__13011;
var G__13125 = count__13012;
var G__13126 = (i__13013 + (1));
seq__13010 = G__13123;
chunk__13011 = G__13124;
count__13012 = G__13125;
i__13013 = G__13126;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__13010);
if(temp__5804__auto__){
var seq__13010__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__13010__$1)){
var c__5568__auto__ = cljs.core.chunk_first(seq__13010__$1);
var G__13127 = cljs.core.chunk_rest(seq__13010__$1);
var G__13128 = c__5568__auto__;
var G__13129 = cljs.core.count(c__5568__auto__);
var G__13130 = (0);
seq__13010 = G__13127;
chunk__13011 = G__13128;
count__13012 = G__13129;
i__13013 = G__13130;
continue;
} else {
var vec__13033 = cljs.core.first(seq__13010__$1);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13033,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13033,(1),null);
var temp__5802__auto___13135 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5802__auto___13135)){
var effect_fn_13136 = temp__5802__auto___13135;
(effect_fn_13136.cljs$core$IFn$_invoke$arity$1 ? effect_fn_13136.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_13136.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring.",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"event","event",301435442),effect_key))?["You may be trying to return a coeffect map from an event-fx handler. ","See https://day8.github.io/re-frame/use-cofx-as-fx/"].join(''):null)], 0));
}


var G__13137 = cljs.core.next(seq__13010__$1);
var G__13138 = null;
var G__13139 = (0);
var G__13140 = (0);
seq__13010 = G__13137;
chunk__13011 = G__13138;
count__13012 = G__13139;
i__13013 = G__13140;
continue;
}
} else {
return null;
}
}
break;
}
}finally {if(re_frame.trace.is_trace_enabled_QMARK_()){
var end__12411__auto___13141 = re_frame.interop.now();
var duration__12412__auto___13142 = (end__12411__auto___13141 - new cljs.core.Keyword(null,"start","start",-355208981).cljs$core$IFn$_invoke$arity$1(re_frame.trace._STAR_current_trace_STAR_));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(re_frame.trace.traces,cljs.core.conj,cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(re_frame.trace._STAR_current_trace_STAR_,new cljs.core.Keyword(null,"duration","duration",1444101068),duration__12412__auto___13142,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"end","end",-268185958),re_frame.interop.now()], 0)));

re_frame.trace.run_tracing_callbacks_BANG_(end__12411__auto___13141);
} else {
}
}}finally {(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__orig_val__13005);
}} else {
var effects = new cljs.core.Keyword(null,"effects","effects",-282369292).cljs$core$IFn$_invoke$arity$1(context);
var effects_without_db = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(effects,new cljs.core.Keyword(null,"db","db",993250759));
var temp__5804__auto___13143 = new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(effects);
if(cljs.core.truth_(temp__5804__auto___13143)){
var new_db_13144 = temp__5804__auto___13143;
var fexpr__13047_13145 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,new cljs.core.Keyword(null,"db","db",993250759),false);
(fexpr__13047_13145.cljs$core$IFn$_invoke$arity$1 ? fexpr__13047_13145.cljs$core$IFn$_invoke$arity$1(new_db_13144) : fexpr__13047_13145.call(null,new_db_13144));
} else {
}

var seq__13050 = cljs.core.seq(effects_without_db);
var chunk__13054 = null;
var count__13055 = (0);
var i__13056 = (0);
while(true){
if((i__13056 < count__13055)){
var vec__13064 = chunk__13054.cljs$core$IIndexed$_nth$arity$2(null,i__13056);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13064,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13064,(1),null);
var temp__5802__auto___13146 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5802__auto___13146)){
var effect_fn_13148 = temp__5802__auto___13146;
(effect_fn_13148.cljs$core$IFn$_invoke$arity$1 ? effect_fn_13148.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_13148.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring.",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"event","event",301435442),effect_key))?["You may be trying to return a coeffect map from an event-fx handler. ","See https://day8.github.io/re-frame/use-cofx-as-fx/"].join(''):null)], 0));
}


var G__13149 = seq__13050;
var G__13150 = chunk__13054;
var G__13151 = count__13055;
var G__13152 = (i__13056 + (1));
seq__13050 = G__13149;
chunk__13054 = G__13150;
count__13055 = G__13151;
i__13056 = G__13152;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__13050);
if(temp__5804__auto__){
var seq__13050__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__13050__$1)){
var c__5568__auto__ = cljs.core.chunk_first(seq__13050__$1);
var G__13153 = cljs.core.chunk_rest(seq__13050__$1);
var G__13154 = c__5568__auto__;
var G__13155 = cljs.core.count(c__5568__auto__);
var G__13156 = (0);
seq__13050 = G__13153;
chunk__13054 = G__13154;
count__13055 = G__13155;
i__13056 = G__13156;
continue;
} else {
var vec__13067 = cljs.core.first(seq__13050__$1);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13067,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13067,(1),null);
var temp__5802__auto___13157 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5802__auto___13157)){
var effect_fn_13161 = temp__5802__auto___13157;
(effect_fn_13161.cljs$core$IFn$_invoke$arity$1 ? effect_fn_13161.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_13161.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring.",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"event","event",301435442),effect_key))?["You may be trying to return a coeffect map from an event-fx handler. ","See https://day8.github.io/re-frame/use-cofx-as-fx/"].join(''):null)], 0));
}


var G__13162 = cljs.core.next(seq__13050__$1);
var G__13163 = null;
var G__13164 = (0);
var G__13165 = (0);
seq__13050 = G__13162;
chunk__13054 = G__13163;
count__13055 = G__13164;
i__13056 = G__13165;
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
re_frame.fx.dispatch_later = (function re_frame$fx$dispatch_later(p__13071){
var map__13072 = p__13071;
var map__13072__$1 = cljs.core.__destructure_map(map__13072);
var effect = map__13072__$1;
var ms = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__13072__$1,new cljs.core.Keyword(null,"ms","ms",-1152709733));
var dispatch = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__13072__$1,new cljs.core.Keyword(null,"dispatch","dispatch",1319337009));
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
var seq__13073 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,value));
var chunk__13074 = null;
var count__13075 = (0);
var i__13076 = (0);
while(true){
if((i__13076 < count__13075)){
var effect = chunk__13074.cljs$core$IIndexed$_nth$arity$2(null,i__13076);
re_frame.fx.dispatch_later(effect);


var G__13168 = seq__13073;
var G__13169 = chunk__13074;
var G__13170 = count__13075;
var G__13171 = (i__13076 + (1));
seq__13073 = G__13168;
chunk__13074 = G__13169;
count__13075 = G__13170;
i__13076 = G__13171;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__13073);
if(temp__5804__auto__){
var seq__13073__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__13073__$1)){
var c__5568__auto__ = cljs.core.chunk_first(seq__13073__$1);
var G__13172 = cljs.core.chunk_rest(seq__13073__$1);
var G__13173 = c__5568__auto__;
var G__13174 = cljs.core.count(c__5568__auto__);
var G__13175 = (0);
seq__13073 = G__13172;
chunk__13074 = G__13173;
count__13075 = G__13174;
i__13076 = G__13175;
continue;
} else {
var effect = cljs.core.first(seq__13073__$1);
re_frame.fx.dispatch_later(effect);


var G__13176 = cljs.core.next(seq__13073__$1);
var G__13177 = null;
var G__13178 = (0);
var G__13179 = (0);
seq__13073 = G__13176;
chunk__13074 = G__13177;
count__13075 = G__13178;
i__13076 = G__13179;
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
var seq__13079 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,seq_of_effects));
var chunk__13080 = null;
var count__13081 = (0);
var i__13082 = (0);
while(true){
if((i__13082 < count__13081)){
var vec__13090 = chunk__13080.cljs$core$IIndexed$_nth$arity$2(null,i__13082);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13090,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13090,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"db","db",993250759),effect_key)){
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: \":fx\" effect should not contain a :db effect"], 0));
} else {
}

var temp__5802__auto___13180 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5802__auto___13180)){
var effect_fn_13181 = temp__5802__auto___13180;
(effect_fn_13181.cljs$core$IFn$_invoke$arity$1 ? effect_fn_13181.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_13181.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: in \":fx\" effect found ",effect_key," which has no associated handler. Ignoring."], 0));
}


var G__13182 = seq__13079;
var G__13183 = chunk__13080;
var G__13184 = count__13081;
var G__13185 = (i__13082 + (1));
seq__13079 = G__13182;
chunk__13080 = G__13183;
count__13081 = G__13184;
i__13082 = G__13185;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__13079);
if(temp__5804__auto__){
var seq__13079__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__13079__$1)){
var c__5568__auto__ = cljs.core.chunk_first(seq__13079__$1);
var G__13187 = cljs.core.chunk_rest(seq__13079__$1);
var G__13188 = c__5568__auto__;
var G__13189 = cljs.core.count(c__5568__auto__);
var G__13190 = (0);
seq__13079 = G__13187;
chunk__13080 = G__13188;
count__13081 = G__13189;
i__13082 = G__13190;
continue;
} else {
var vec__13097 = cljs.core.first(seq__13079__$1);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13097,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13097,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"db","db",993250759),effect_key)){
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: \":fx\" effect should not contain a :db effect"], 0));
} else {
}

var temp__5802__auto___13191 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5802__auto___13191)){
var effect_fn_13192 = temp__5802__auto___13191;
(effect_fn_13192.cljs$core$IFn$_invoke$arity$1 ? effect_fn_13192.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_13192.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: in \":fx\" effect found ",effect_key," which has no associated handler. Ignoring."], 0));
}


var G__13193 = cljs.core.next(seq__13079__$1);
var G__13194 = null;
var G__13195 = (0);
var G__13196 = (0);
seq__13079 = G__13193;
chunk__13080 = G__13194;
count__13081 = G__13195;
i__13082 = G__13196;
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
var seq__13101 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,value));
var chunk__13102 = null;
var count__13103 = (0);
var i__13104 = (0);
while(true){
if((i__13104 < count__13103)){
var event = chunk__13102.cljs$core$IIndexed$_nth$arity$2(null,i__13104);
re_frame.router.dispatch(event);


var G__13198 = seq__13101;
var G__13199 = chunk__13102;
var G__13200 = count__13103;
var G__13201 = (i__13104 + (1));
seq__13101 = G__13198;
chunk__13102 = G__13199;
count__13103 = G__13200;
i__13104 = G__13201;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__13101);
if(temp__5804__auto__){
var seq__13101__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__13101__$1)){
var c__5568__auto__ = cljs.core.chunk_first(seq__13101__$1);
var G__13203 = cljs.core.chunk_rest(seq__13101__$1);
var G__13204 = c__5568__auto__;
var G__13205 = cljs.core.count(c__5568__auto__);
var G__13206 = (0);
seq__13101 = G__13203;
chunk__13102 = G__13204;
count__13103 = G__13205;
i__13104 = G__13206;
continue;
} else {
var event = cljs.core.first(seq__13101__$1);
re_frame.router.dispatch(event);


var G__13207 = cljs.core.next(seq__13101__$1);
var G__13208 = null;
var G__13209 = (0);
var G__13210 = (0);
seq__13101 = G__13207;
chunk__13102 = G__13208;
count__13103 = G__13209;
i__13104 = G__13210;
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
var seq__13110 = cljs.core.seq(value);
var chunk__13111 = null;
var count__13112 = (0);
var i__13113 = (0);
while(true){
if((i__13113 < count__13112)){
var event = chunk__13111.cljs$core$IIndexed$_nth$arity$2(null,i__13113);
clear_event(event);


var G__13211 = seq__13110;
var G__13212 = chunk__13111;
var G__13213 = count__13112;
var G__13214 = (i__13113 + (1));
seq__13110 = G__13211;
chunk__13111 = G__13212;
count__13112 = G__13213;
i__13113 = G__13214;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__13110);
if(temp__5804__auto__){
var seq__13110__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__13110__$1)){
var c__5568__auto__ = cljs.core.chunk_first(seq__13110__$1);
var G__13215 = cljs.core.chunk_rest(seq__13110__$1);
var G__13216 = c__5568__auto__;
var G__13217 = cljs.core.count(c__5568__auto__);
var G__13218 = (0);
seq__13110 = G__13215;
chunk__13111 = G__13216;
count__13112 = G__13217;
i__13113 = G__13218;
continue;
} else {
var event = cljs.core.first(seq__13110__$1);
clear_event(event);


var G__13219 = cljs.core.next(seq__13110__$1);
var G__13220 = null;
var G__13221 = (0);
var G__13222 = (0);
seq__13110 = G__13219;
chunk__13111 = G__13220;
count__13112 = G__13221;
i__13113 = G__13222;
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
var _STAR_current_trace_STAR__orig_val__13114 = re_frame.trace._STAR_current_trace_STAR_;
var _STAR_current_trace_STAR__temp_val__13115 = re_frame.trace.start_trace(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"op-type","op-type",-1636141668),new cljs.core.Keyword("reagent","quiescent","reagent/quiescent",-16138681)], null));
(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__temp_val__13115);

try{try{return null;
}finally {if(re_frame.trace.is_trace_enabled_QMARK_()){
var end__12411__auto___13223 = re_frame.interop.now();
var duration__12412__auto___13224 = (end__12411__auto___13223 - new cljs.core.Keyword(null,"start","start",-355208981).cljs$core$IFn$_invoke$arity$1(re_frame.trace._STAR_current_trace_STAR_));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(re_frame.trace.traces,cljs.core.conj,cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(re_frame.trace._STAR_current_trace_STAR_,new cljs.core.Keyword(null,"duration","duration",1444101068),duration__12412__auto___13224,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"end","end",-268185958),re_frame.interop.now()], 0)));

re_frame.trace.run_tracing_callbacks_BANG_(end__12411__auto___13223);
} else {
}
}}finally {(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__orig_val__13114);
}} else {
return null;
}
}
}));

//# sourceMappingURL=re_frame.fx.js.map
