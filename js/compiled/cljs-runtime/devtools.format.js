goog.provide('devtools.format');

/**
 * @interface
 */
devtools.format.IDevtoolsFormat = function(){};

var devtools$format$IDevtoolsFormat$_header$dyn_12578 = (function (value){
var x__5498__auto__ = (((value == null))?null:value);
var m__5499__auto__ = (devtools.format._header[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$1(value) : m__5499__auto__.call(null,value));
} else {
var m__5497__auto__ = (devtools.format._header["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$1(value) : m__5497__auto__.call(null,value));
} else {
throw cljs.core.missing_protocol("IDevtoolsFormat.-header",value);
}
}
});
devtools.format._header = (function devtools$format$_header(value){
if((((!((value == null)))) && ((!((value.devtools$format$IDevtoolsFormat$_header$arity$1 == null)))))){
return value.devtools$format$IDevtoolsFormat$_header$arity$1(value);
} else {
return devtools$format$IDevtoolsFormat$_header$dyn_12578(value);
}
});

var devtools$format$IDevtoolsFormat$_has_body$dyn_12586 = (function (value){
var x__5498__auto__ = (((value == null))?null:value);
var m__5499__auto__ = (devtools.format._has_body[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$1(value) : m__5499__auto__.call(null,value));
} else {
var m__5497__auto__ = (devtools.format._has_body["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$1(value) : m__5497__auto__.call(null,value));
} else {
throw cljs.core.missing_protocol("IDevtoolsFormat.-has-body",value);
}
}
});
devtools.format._has_body = (function devtools$format$_has_body(value){
if((((!((value == null)))) && ((!((value.devtools$format$IDevtoolsFormat$_has_body$arity$1 == null)))))){
return value.devtools$format$IDevtoolsFormat$_has_body$arity$1(value);
} else {
return devtools$format$IDevtoolsFormat$_has_body$dyn_12586(value);
}
});

var devtools$format$IDevtoolsFormat$_body$dyn_12591 = (function (value){
var x__5498__auto__ = (((value == null))?null:value);
var m__5499__auto__ = (devtools.format._body[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$1(value) : m__5499__auto__.call(null,value));
} else {
var m__5497__auto__ = (devtools.format._body["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$1(value) : m__5497__auto__.call(null,value));
} else {
throw cljs.core.missing_protocol("IDevtoolsFormat.-body",value);
}
}
});
devtools.format._body = (function devtools$format$_body(value){
if((((!((value == null)))) && ((!((value.devtools$format$IDevtoolsFormat$_body$arity$1 == null)))))){
return value.devtools$format$IDevtoolsFormat$_body$arity$1(value);
} else {
return devtools$format$IDevtoolsFormat$_body$dyn_12591(value);
}
});

devtools.format.setup_BANG_ = (function devtools$format$setup_BANG_(){
if(cljs.core.truth_(devtools.format._STAR_setup_done_STAR_)){
return null;
} else {
(devtools.format._STAR_setup_done_STAR_ = true);

devtools.format.make_template_fn = (function (){var temp__5823__auto__ = (devtools.context.get_root.call(null)["devtools"]);
if(cljs.core.truth_(temp__5823__auto__)){
var o12321 = temp__5823__auto__;
var temp__5823__auto____$1 = (o12321["formatters"]);
if(cljs.core.truth_(temp__5823__auto____$1)){
var o12322 = temp__5823__auto____$1;
var temp__5823__auto____$2 = (o12322["templating"]);
if(cljs.core.truth_(temp__5823__auto____$2)){
var o12324 = temp__5823__auto____$2;
return (o12324["make_template"]);
} else {
return null;
}
} else {
return null;
}
} else {
return null;
}
})();

devtools.format.make_group_fn = (function (){var temp__5823__auto__ = (devtools.context.get_root.call(null)["devtools"]);
if(cljs.core.truth_(temp__5823__auto__)){
var o12338 = temp__5823__auto__;
var temp__5823__auto____$1 = (o12338["formatters"]);
if(cljs.core.truth_(temp__5823__auto____$1)){
var o12339 = temp__5823__auto____$1;
var temp__5823__auto____$2 = (o12339["templating"]);
if(cljs.core.truth_(temp__5823__auto____$2)){
var o12340 = temp__5823__auto____$2;
return (o12340["make_group"]);
} else {
return null;
}
} else {
return null;
}
} else {
return null;
}
})();

devtools.format.make_reference_fn = (function (){var temp__5823__auto__ = (devtools.context.get_root.call(null)["devtools"]);
if(cljs.core.truth_(temp__5823__auto__)){
var o12349 = temp__5823__auto__;
var temp__5823__auto____$1 = (o12349["formatters"]);
if(cljs.core.truth_(temp__5823__auto____$1)){
var o12350 = temp__5823__auto____$1;
var temp__5823__auto____$2 = (o12350["templating"]);
if(cljs.core.truth_(temp__5823__auto____$2)){
var o12351 = temp__5823__auto____$2;
return (o12351["make_reference"]);
} else {
return null;
}
} else {
return null;
}
} else {
return null;
}
})();

devtools.format.make_surrogate_fn = (function (){var temp__5823__auto__ = (devtools.context.get_root.call(null)["devtools"]);
if(cljs.core.truth_(temp__5823__auto__)){
var o12358 = temp__5823__auto__;
var temp__5823__auto____$1 = (o12358["formatters"]);
if(cljs.core.truth_(temp__5823__auto____$1)){
var o12359 = temp__5823__auto____$1;
var temp__5823__auto____$2 = (o12359["templating"]);
if(cljs.core.truth_(temp__5823__auto____$2)){
var o12360 = temp__5823__auto____$2;
return (o12360["make_surrogate"]);
} else {
return null;
}
} else {
return null;
}
} else {
return null;
}
})();

devtools.format.render_markup_fn = (function (){var temp__5823__auto__ = (devtools.context.get_root.call(null)["devtools"]);
if(cljs.core.truth_(temp__5823__auto__)){
var o12367 = temp__5823__auto__;
var temp__5823__auto____$1 = (o12367["formatters"]);
if(cljs.core.truth_(temp__5823__auto____$1)){
var o12368 = temp__5823__auto____$1;
var temp__5823__auto____$2 = (o12368["templating"]);
if(cljs.core.truth_(temp__5823__auto____$2)){
var o12369 = temp__5823__auto____$2;
return (o12369["render_markup"]);
} else {
return null;
}
} else {
return null;
}
} else {
return null;
}
})();

devtools.format._LT_header_GT__fn = (function (){var temp__5823__auto__ = (devtools.context.get_root.call(null)["devtools"]);
if(cljs.core.truth_(temp__5823__auto__)){
var o12374 = temp__5823__auto__;
var temp__5823__auto____$1 = (o12374["formatters"]);
if(cljs.core.truth_(temp__5823__auto____$1)){
var o12375 = temp__5823__auto____$1;
var temp__5823__auto____$2 = (o12375["markup"]);
if(cljs.core.truth_(temp__5823__auto____$2)){
var o12376 = temp__5823__auto____$2;
return (o12376["_LT_header_GT_"]);
} else {
return null;
}
} else {
return null;
}
} else {
return null;
}
})();

devtools.format._LT_standard_body_GT__fn = (function (){var temp__5823__auto__ = (devtools.context.get_root.call(null)["devtools"]);
if(cljs.core.truth_(temp__5823__auto__)){
var o12381 = temp__5823__auto__;
var temp__5823__auto____$1 = (o12381["formatters"]);
if(cljs.core.truth_(temp__5823__auto____$1)){
var o12382 = temp__5823__auto____$1;
var temp__5823__auto____$2 = (o12382["markup"]);
if(cljs.core.truth_(temp__5823__auto____$2)){
var o12383 = temp__5823__auto____$2;
return (o12383["_LT_standard_body_GT_"]);
} else {
return null;
}
} else {
return null;
}
} else {
return null;
}
})();

if(cljs.core.truth_(devtools.format.make_template_fn)){
} else {
throw (new Error("Assert failed: make-template-fn"));
}

if(cljs.core.truth_(devtools.format.make_group_fn)){
} else {
throw (new Error("Assert failed: make-group-fn"));
}

if(cljs.core.truth_(devtools.format.make_reference_fn)){
} else {
throw (new Error("Assert failed: make-reference-fn"));
}

if(cljs.core.truth_(devtools.format.make_surrogate_fn)){
} else {
throw (new Error("Assert failed: make-surrogate-fn"));
}

if(cljs.core.truth_(devtools.format.render_markup_fn)){
} else {
throw (new Error("Assert failed: render-markup-fn"));
}

if(cljs.core.truth_(devtools.format._LT_header_GT__fn)){
} else {
throw (new Error("Assert failed: <header>-fn"));
}

if(cljs.core.truth_(devtools.format._LT_standard_body_GT__fn)){
return null;
} else {
throw (new Error("Assert failed: <standard-body>-fn"));
}
}
});
devtools.format.render_markup = (function devtools$format$render_markup(var_args){
var args__5882__auto__ = [];
var len__5876__auto___12650 = arguments.length;
var i__5877__auto___12651 = (0);
while(true){
if((i__5877__auto___12651 < len__5876__auto___12650)){
args__5882__auto__.push((arguments[i__5877__auto___12651]));

var G__12652 = (i__5877__auto___12651 + (1));
i__5877__auto___12651 = G__12652;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((0) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((0)),(0),null)):null);
return devtools.format.render_markup.cljs$core$IFn$_invoke$arity$variadic(argseq__5883__auto__);
});

(devtools.format.render_markup.cljs$core$IFn$_invoke$arity$variadic = (function (args){
devtools.format.setup_BANG_();

return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(devtools.format.render_markup_fn,args);
}));

(devtools.format.render_markup.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(devtools.format.render_markup.cljs$lang$applyTo = (function (seq12390){
var self__5862__auto__ = this;
return self__5862__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq12390));
}));

devtools.format.make_template = (function devtools$format$make_template(var_args){
var args__5882__auto__ = [];
var len__5876__auto___12659 = arguments.length;
var i__5877__auto___12661 = (0);
while(true){
if((i__5877__auto___12661 < len__5876__auto___12659)){
args__5882__auto__.push((arguments[i__5877__auto___12661]));

var G__12663 = (i__5877__auto___12661 + (1));
i__5877__auto___12661 = G__12663;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((0) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((0)),(0),null)):null);
return devtools.format.make_template.cljs$core$IFn$_invoke$arity$variadic(argseq__5883__auto__);
});

(devtools.format.make_template.cljs$core$IFn$_invoke$arity$variadic = (function (args){
devtools.format.setup_BANG_();

return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(devtools.format.make_template_fn,args);
}));

(devtools.format.make_template.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(devtools.format.make_template.cljs$lang$applyTo = (function (seq12413){
var self__5862__auto__ = this;
return self__5862__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq12413));
}));

devtools.format.make_group = (function devtools$format$make_group(var_args){
var args__5882__auto__ = [];
var len__5876__auto___12675 = arguments.length;
var i__5877__auto___12676 = (0);
while(true){
if((i__5877__auto___12676 < len__5876__auto___12675)){
args__5882__auto__.push((arguments[i__5877__auto___12676]));

var G__12683 = (i__5877__auto___12676 + (1));
i__5877__auto___12676 = G__12683;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((0) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((0)),(0),null)):null);
return devtools.format.make_group.cljs$core$IFn$_invoke$arity$variadic(argseq__5883__auto__);
});

(devtools.format.make_group.cljs$core$IFn$_invoke$arity$variadic = (function (args){
devtools.format.setup_BANG_();

return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(devtools.format.make_group_fn,args);
}));

(devtools.format.make_group.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(devtools.format.make_group.cljs$lang$applyTo = (function (seq12425){
var self__5862__auto__ = this;
return self__5862__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq12425));
}));

devtools.format.make_surrogate = (function devtools$format$make_surrogate(var_args){
var args__5882__auto__ = [];
var len__5876__auto___12686 = arguments.length;
var i__5877__auto___12688 = (0);
while(true){
if((i__5877__auto___12688 < len__5876__auto___12686)){
args__5882__auto__.push((arguments[i__5877__auto___12688]));

var G__12691 = (i__5877__auto___12688 + (1));
i__5877__auto___12688 = G__12691;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((0) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((0)),(0),null)):null);
return devtools.format.make_surrogate.cljs$core$IFn$_invoke$arity$variadic(argseq__5883__auto__);
});

(devtools.format.make_surrogate.cljs$core$IFn$_invoke$arity$variadic = (function (args){
devtools.format.setup_BANG_();

return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(devtools.format.make_surrogate_fn,args);
}));

(devtools.format.make_surrogate.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(devtools.format.make_surrogate.cljs$lang$applyTo = (function (seq12451){
var self__5862__auto__ = this;
return self__5862__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq12451));
}));

devtools.format.template = (function devtools$format$template(var_args){
var args__5882__auto__ = [];
var len__5876__auto___12696 = arguments.length;
var i__5877__auto___12697 = (0);
while(true){
if((i__5877__auto___12697 < len__5876__auto___12696)){
args__5882__auto__.push((arguments[i__5877__auto___12697]));

var G__12699 = (i__5877__auto___12697 + (1));
i__5877__auto___12697 = G__12699;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((0) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((0)),(0),null)):null);
return devtools.format.template.cljs$core$IFn$_invoke$arity$variadic(argseq__5883__auto__);
});

(devtools.format.template.cljs$core$IFn$_invoke$arity$variadic = (function (args){
devtools.format.setup_BANG_();

return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(devtools.format.make_template_fn,args);
}));

(devtools.format.template.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(devtools.format.template.cljs$lang$applyTo = (function (seq12462){
var self__5862__auto__ = this;
return self__5862__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq12462));
}));

devtools.format.group = (function devtools$format$group(var_args){
var args__5882__auto__ = [];
var len__5876__auto___12704 = arguments.length;
var i__5877__auto___12705 = (0);
while(true){
if((i__5877__auto___12705 < len__5876__auto___12704)){
args__5882__auto__.push((arguments[i__5877__auto___12705]));

var G__12707 = (i__5877__auto___12705 + (1));
i__5877__auto___12705 = G__12707;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((0) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((0)),(0),null)):null);
return devtools.format.group.cljs$core$IFn$_invoke$arity$variadic(argseq__5883__auto__);
});

(devtools.format.group.cljs$core$IFn$_invoke$arity$variadic = (function (args){
devtools.format.setup_BANG_();

return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(devtools.format.make_group_fn,args);
}));

(devtools.format.group.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(devtools.format.group.cljs$lang$applyTo = (function (seq12476){
var self__5862__auto__ = this;
return self__5862__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq12476));
}));

devtools.format.surrogate = (function devtools$format$surrogate(var_args){
var args__5882__auto__ = [];
var len__5876__auto___12714 = arguments.length;
var i__5877__auto___12715 = (0);
while(true){
if((i__5877__auto___12715 < len__5876__auto___12714)){
args__5882__auto__.push((arguments[i__5877__auto___12715]));

var G__12721 = (i__5877__auto___12715 + (1));
i__5877__auto___12715 = G__12721;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((0) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((0)),(0),null)):null);
return devtools.format.surrogate.cljs$core$IFn$_invoke$arity$variadic(argseq__5883__auto__);
});

(devtools.format.surrogate.cljs$core$IFn$_invoke$arity$variadic = (function (args){
devtools.format.setup_BANG_();

return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(devtools.format.make_surrogate_fn,args);
}));

(devtools.format.surrogate.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(devtools.format.surrogate.cljs$lang$applyTo = (function (seq12488){
var self__5862__auto__ = this;
return self__5862__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq12488));
}));

devtools.format.reference = (function devtools$format$reference(var_args){
var args__5882__auto__ = [];
var len__5876__auto___12724 = arguments.length;
var i__5877__auto___12725 = (0);
while(true){
if((i__5877__auto___12725 < len__5876__auto___12724)){
args__5882__auto__.push((arguments[i__5877__auto___12725]));

var G__12726 = (i__5877__auto___12725 + (1));
i__5877__auto___12725 = G__12726;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((1) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((1)),(0),null)):null);
return devtools.format.reference.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5883__auto__);
});

(devtools.format.reference.cljs$core$IFn$_invoke$arity$variadic = (function (object,p__12506){
var vec__12508 = p__12506;
var state_override = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12508,(0),null);
devtools.format.setup_BANG_();

return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(devtools.format.make_reference_fn,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [object,(function (p1__12498_SHARP_){
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([p1__12498_SHARP_,state_override], 0));
})], null));
}));

(devtools.format.reference.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(devtools.format.reference.cljs$lang$applyTo = (function (seq12499){
var G__12500 = cljs.core.first(seq12499);
var seq12499__$1 = cljs.core.next(seq12499);
var self__5861__auto__ = this;
return self__5861__auto__.cljs$core$IFn$_invoke$arity$variadic(G__12500,seq12499__$1);
}));

devtools.format.standard_reference = (function devtools$format$standard_reference(target){
devtools.format.setup_BANG_();

var G__12521 = new cljs.core.Keyword(null,"ol","ol",932524051);
var G__12522 = new cljs.core.Keyword(null,"standard-ol-style","standard-ol-style",2143825615);
var G__12523 = (function (){var G__12525 = new cljs.core.Keyword(null,"li","li",723558921);
var G__12526 = new cljs.core.Keyword(null,"standard-li-style","standard-li-style",413442955);
var G__12527 = (devtools.format.make_reference_fn.cljs$core$IFn$_invoke$arity$1 ? devtools.format.make_reference_fn.cljs$core$IFn$_invoke$arity$1(target) : devtools.format.make_reference_fn.call(null,target));
return (devtools.format.make_template_fn.cljs$core$IFn$_invoke$arity$3 ? devtools.format.make_template_fn.cljs$core$IFn$_invoke$arity$3(G__12525,G__12526,G__12527) : devtools.format.make_template_fn.call(null,G__12525,G__12526,G__12527));
})();
return (devtools.format.make_template_fn.cljs$core$IFn$_invoke$arity$3 ? devtools.format.make_template_fn.cljs$core$IFn$_invoke$arity$3(G__12521,G__12522,G__12523) : devtools.format.make_template_fn.call(null,G__12521,G__12522,G__12523));
});
devtools.format.build_header = (function devtools$format$build_header(var_args){
var args__5882__auto__ = [];
var len__5876__auto___12733 = arguments.length;
var i__5877__auto___12734 = (0);
while(true){
if((i__5877__auto___12734 < len__5876__auto___12733)){
args__5882__auto__.push((arguments[i__5877__auto___12734]));

var G__12735 = (i__5877__auto___12734 + (1));
i__5877__auto___12734 = G__12735;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((0) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((0)),(0),null)):null);
return devtools.format.build_header.cljs$core$IFn$_invoke$arity$variadic(argseq__5883__auto__);
});

(devtools.format.build_header.cljs$core$IFn$_invoke$arity$variadic = (function (args){
devtools.format.setup_BANG_();

return devtools.format.render_markup.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.apply.cljs$core$IFn$_invoke$arity$2(devtools.format._LT_header_GT__fn,args)], 0));
}));

(devtools.format.build_header.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(devtools.format.build_header.cljs$lang$applyTo = (function (seq12533){
var self__5862__auto__ = this;
return self__5862__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq12533));
}));

devtools.format.standard_body_template = (function devtools$format$standard_body_template(var_args){
var args__5882__auto__ = [];
var len__5876__auto___12738 = arguments.length;
var i__5877__auto___12740 = (0);
while(true){
if((i__5877__auto___12740 < len__5876__auto___12738)){
args__5882__auto__.push((arguments[i__5877__auto___12740]));

var G__12742 = (i__5877__auto___12740 + (1));
i__5877__auto___12740 = G__12742;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((1) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((1)),(0),null)):null);
return devtools.format.standard_body_template.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5883__auto__);
});

(devtools.format.standard_body_template.cljs$core$IFn$_invoke$arity$variadic = (function (lines,rest){
devtools.format.setup_BANG_();

var args = cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (x){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [x], null);
}),lines)], null),rest);
return devtools.format.render_markup.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.apply.cljs$core$IFn$_invoke$arity$2(devtools.format._LT_standard_body_GT__fn,args)], 0));
}));

(devtools.format.standard_body_template.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(devtools.format.standard_body_template.cljs$lang$applyTo = (function (seq12550){
var G__12551 = cljs.core.first(seq12550);
var seq12550__$1 = cljs.core.next(seq12550);
var self__5861__auto__ = this;
return self__5861__auto__.cljs$core$IFn$_invoke$arity$variadic(G__12551,seq12550__$1);
}));


//# sourceMappingURL=devtools.format.js.map
