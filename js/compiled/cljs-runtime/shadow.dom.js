goog.provide('shadow.dom');
shadow.dom.transition_supported_QMARK_ = (((typeof window !== 'undefined'))?goog.style.transition.isSupported():null);

/**
 * @interface
 */
shadow.dom.IElement = function(){};

var shadow$dom$IElement$_to_dom$dyn_13315 = (function (this$){
var x__5393__auto__ = (((this$ == null))?null:this$);
var m__5394__auto__ = (shadow.dom._to_dom[goog.typeOf(x__5393__auto__)]);
if((!((m__5394__auto__ == null)))){
return (m__5394__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5394__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5394__auto__.call(null,this$));
} else {
var m__5392__auto__ = (shadow.dom._to_dom["_"]);
if((!((m__5392__auto__ == null)))){
return (m__5392__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5392__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5392__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("IElement.-to-dom",this$);
}
}
});
shadow.dom._to_dom = (function shadow$dom$_to_dom(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$IElement$_to_dom$arity$1 == null)))))){
return this$.shadow$dom$IElement$_to_dom$arity$1(this$);
} else {
return shadow$dom$IElement$_to_dom$dyn_13315(this$);
}
});


/**
 * @interface
 */
shadow.dom.SVGElement = function(){};

var shadow$dom$SVGElement$_to_svg$dyn_13316 = (function (this$){
var x__5393__auto__ = (((this$ == null))?null:this$);
var m__5394__auto__ = (shadow.dom._to_svg[goog.typeOf(x__5393__auto__)]);
if((!((m__5394__auto__ == null)))){
return (m__5394__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5394__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5394__auto__.call(null,this$));
} else {
var m__5392__auto__ = (shadow.dom._to_svg["_"]);
if((!((m__5392__auto__ == null)))){
return (m__5392__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5392__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5392__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("SVGElement.-to-svg",this$);
}
}
});
shadow.dom._to_svg = (function shadow$dom$_to_svg(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$SVGElement$_to_svg$arity$1 == null)))))){
return this$.shadow$dom$SVGElement$_to_svg$arity$1(this$);
} else {
return shadow$dom$SVGElement$_to_svg$dyn_13316(this$);
}
});

shadow.dom.lazy_native_coll_seq = (function shadow$dom$lazy_native_coll_seq(coll,idx){
if((idx < coll.length)){
return (new cljs.core.LazySeq(null,(function (){
return cljs.core.cons((coll[idx]),(function (){var G__12035 = coll;
var G__12036 = (idx + (1));
return (shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2 ? shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2(G__12035,G__12036) : shadow.dom.lazy_native_coll_seq.call(null,G__12035,G__12036));
})());
}),null,null));
} else {
return null;
}
});

/**
* @constructor
 * @implements {cljs.core.IIndexed}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IDeref}
 * @implements {shadow.dom.IElement}
*/
shadow.dom.NativeColl = (function (coll){
this.coll = coll;
this.cljs$lang$protocol_mask$partition0$ = 8421394;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(shadow.dom.NativeColl.prototype.cljs$core$IDeref$_deref$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$2 = (function (this$,n){
var self__ = this;
var this$__$1 = this;
return (self__.coll[n]);
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$3 = (function (this$,n,not_found){
var self__ = this;
var this$__$1 = this;
var or__5045__auto__ = (self__.coll[n]);
if(cljs.core.truth_(or__5045__auto__)){
return or__5045__auto__;
} else {
return not_found;
}
}));

(shadow.dom.NativeColl.prototype.cljs$core$ICounted$_count$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll.length;
}));

(shadow.dom.NativeColl.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return shadow.dom.lazy_native_coll_seq(self__.coll,(0));
}));

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"coll","coll",-1006698606,null)], null);
}));

(shadow.dom.NativeColl.cljs$lang$type = true);

(shadow.dom.NativeColl.cljs$lang$ctorStr = "shadow.dom/NativeColl");

(shadow.dom.NativeColl.cljs$lang$ctorPrWriter = (function (this__5330__auto__,writer__5331__auto__,opt__5332__auto__){
return cljs.core._write(writer__5331__auto__,"shadow.dom/NativeColl");
}));

/**
 * Positional factory function for shadow.dom/NativeColl.
 */
shadow.dom.__GT_NativeColl = (function shadow$dom$__GT_NativeColl(coll){
return (new shadow.dom.NativeColl(coll));
});

shadow.dom.native_coll = (function shadow$dom$native_coll(coll){
return (new shadow.dom.NativeColl(coll));
});
shadow.dom.dom_node = (function shadow$dom$dom_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$IElement$))))?true:false):false)){
return el.shadow$dom$IElement$_to_dom$arity$1(null);
} else {
if(typeof el === 'string'){
return document.createTextNode(el);
} else {
if(typeof el === 'number'){
return document.createTextNode(cljs.core.str.cljs$core$IFn$_invoke$arity$1(el));
} else {
return el;

}
}
}
}
});
shadow.dom.query_one = (function shadow$dom$query_one(var_args){
var G__12073 = arguments.length;
switch (G__12073) {
case 1:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return document.querySelector(sel);
}));

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return shadow.dom.dom_node(root).querySelector(sel);
}));

(shadow.dom.query_one.cljs$lang$maxFixedArity = 2);

shadow.dom.query = (function shadow$dom$query(var_args){
var G__12082 = arguments.length;
switch (G__12082) {
case 1:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.query.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return (new shadow.dom.NativeColl(document.querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(root).querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$lang$maxFixedArity = 2);

shadow.dom.by_id = (function shadow$dom$by_id(var_args){
var G__12090 = arguments.length;
switch (G__12090) {
case 2:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2 = (function (id,el){
return shadow.dom.dom_node(el).getElementById(id);
}));

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1 = (function (id){
return document.getElementById(id);
}));

(shadow.dom.by_id.cljs$lang$maxFixedArity = 2);

shadow.dom.build = shadow.dom.dom_node;
shadow.dom.ev_stop = (function shadow$dom$ev_stop(var_args){
var G__12123 = arguments.length;
switch (G__12123) {
case 1:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1 = (function (e){
if(cljs.core.truth_(e.stopPropagation)){
e.stopPropagation();

e.preventDefault();
} else {
(e.cancelBubble = true);

(e.returnValue = false);
}

return e;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2 = (function (e,el){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4 = (function (e,el,scope,owner){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$lang$maxFixedArity = 4);

/**
 * check wether a parent node (or the document) contains the child
 */
shadow.dom.contains_QMARK_ = (function shadow$dom$contains_QMARK_(var_args){
var G__12161 = arguments.length;
switch (G__12161) {
case 1:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1 = (function (el){
return goog.dom.contains(document,shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2 = (function (parent,el){
return goog.dom.contains(shadow.dom.dom_node(parent),shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$lang$maxFixedArity = 2);

shadow.dom.add_class = (function shadow$dom$add_class(el,cls){
return goog.dom.classlist.add(shadow.dom.dom_node(el),cls);
});
shadow.dom.remove_class = (function shadow$dom$remove_class(el,cls){
return goog.dom.classlist.remove(shadow.dom.dom_node(el),cls);
});
shadow.dom.toggle_class = (function shadow$dom$toggle_class(var_args){
var G__12205 = arguments.length;
switch (G__12205) {
case 2:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2 = (function (el,cls){
return goog.dom.classlist.toggle(shadow.dom.dom_node(el),cls);
}));

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3 = (function (el,cls,v){
if(cljs.core.truth_(v)){
return shadow.dom.add_class(el,cls);
} else {
return shadow.dom.remove_class(el,cls);
}
}));

(shadow.dom.toggle_class.cljs$lang$maxFixedArity = 3);

shadow.dom.dom_listen = (cljs.core.truth_((function (){var or__5045__auto__ = (!((typeof document !== 'undefined')));
if(or__5045__auto__){
return or__5045__auto__;
} else {
return document.addEventListener;
}
})())?(function shadow$dom$dom_listen_good(el,ev,handler){
return el.addEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_ie(el,ev,handler){
try{return el.attachEvent(["on",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)].join(''),(function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
}));
}catch (e12262){if((e12262 instanceof Object)){
var e = e12262;
return console.log("didnt support attachEvent",el,e);
} else {
throw e12262;

}
}}));
shadow.dom.dom_listen_remove = (cljs.core.truth_((function (){var or__5045__auto__ = (!((typeof document !== 'undefined')));
if(or__5045__auto__){
return or__5045__auto__;
} else {
return document.removeEventListener;
}
})())?(function shadow$dom$dom_listen_remove_good(el,ev,handler){
return el.removeEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_remove_ie(el,ev,handler){
return el.detachEvent(["on",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)].join(''),handler);
}));
shadow.dom.on_query = (function shadow$dom$on_query(root_el,ev,selector,handler){
var seq__12289 = cljs.core.seq(shadow.dom.query.cljs$core$IFn$_invoke$arity$2(selector,root_el));
var chunk__12290 = null;
var count__12291 = (0);
var i__12292 = (0);
while(true){
if((i__12292 < count__12291)){
var el = chunk__12290.cljs$core$IIndexed$_nth$arity$2(null,i__12292);
var handler_13323__$1 = ((function (seq__12289,chunk__12290,count__12291,i__12292,el){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});})(seq__12289,chunk__12290,count__12291,i__12292,el))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_13323__$1);


var G__13324 = seq__12289;
var G__13325 = chunk__12290;
var G__13326 = count__12291;
var G__13327 = (i__12292 + (1));
seq__12289 = G__13324;
chunk__12290 = G__13325;
count__12291 = G__13326;
i__12292 = G__13327;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__12289);
if(temp__5804__auto__){
var seq__12289__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__12289__$1)){
var c__5568__auto__ = cljs.core.chunk_first(seq__12289__$1);
var G__13328 = cljs.core.chunk_rest(seq__12289__$1);
var G__13329 = c__5568__auto__;
var G__13330 = cljs.core.count(c__5568__auto__);
var G__13331 = (0);
seq__12289 = G__13328;
chunk__12290 = G__13329;
count__12291 = G__13330;
i__12292 = G__13331;
continue;
} else {
var el = cljs.core.first(seq__12289__$1);
var handler_13332__$1 = ((function (seq__12289,chunk__12290,count__12291,i__12292,el,seq__12289__$1,temp__5804__auto__){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});})(seq__12289,chunk__12290,count__12291,i__12292,el,seq__12289__$1,temp__5804__auto__))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_13332__$1);


var G__13333 = cljs.core.next(seq__12289__$1);
var G__13334 = null;
var G__13335 = (0);
var G__13336 = (0);
seq__12289 = G__13333;
chunk__12290 = G__13334;
count__12291 = G__13335;
i__12292 = G__13336;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.on = (function shadow$dom$on(var_args){
var G__12306 = arguments.length;
switch (G__12306) {
case 3:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.on.cljs$core$IFn$_invoke$arity$3 = (function (el,ev,handler){
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4(el,ev,handler,false);
}));

(shadow.dom.on.cljs$core$IFn$_invoke$arity$4 = (function (el,ev,handler,capture){
if(cljs.core.vector_QMARK_(ev)){
return shadow.dom.on_query(el,cljs.core.first(ev),cljs.core.second(ev),handler);
} else {
var handler__$1 = (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});
return shadow.dom.dom_listen(shadow.dom.dom_node(el),cljs.core.name(ev),handler__$1);
}
}));

(shadow.dom.on.cljs$lang$maxFixedArity = 4);

shadow.dom.remove_event_handler = (function shadow$dom$remove_event_handler(el,ev,handler){
return shadow.dom.dom_listen_remove(shadow.dom.dom_node(el),cljs.core.name(ev),handler);
});
shadow.dom.add_event_listeners = (function shadow$dom$add_event_listeners(el,events){
var seq__12316 = cljs.core.seq(events);
var chunk__12317 = null;
var count__12318 = (0);
var i__12319 = (0);
while(true){
if((i__12319 < count__12318)){
var vec__12335 = chunk__12317.cljs$core$IIndexed$_nth$arity$2(null,i__12319);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12335,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12335,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__13338 = seq__12316;
var G__13339 = chunk__12317;
var G__13340 = count__12318;
var G__13341 = (i__12319 + (1));
seq__12316 = G__13338;
chunk__12317 = G__13339;
count__12318 = G__13340;
i__12319 = G__13341;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__12316);
if(temp__5804__auto__){
var seq__12316__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__12316__$1)){
var c__5568__auto__ = cljs.core.chunk_first(seq__12316__$1);
var G__13342 = cljs.core.chunk_rest(seq__12316__$1);
var G__13343 = c__5568__auto__;
var G__13344 = cljs.core.count(c__5568__auto__);
var G__13345 = (0);
seq__12316 = G__13342;
chunk__12317 = G__13343;
count__12318 = G__13344;
i__12319 = G__13345;
continue;
} else {
var vec__12344 = cljs.core.first(seq__12316__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12344,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12344,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__13346 = cljs.core.next(seq__12316__$1);
var G__13347 = null;
var G__13348 = (0);
var G__13349 = (0);
seq__12316 = G__13346;
chunk__12317 = G__13347;
count__12318 = G__13348;
i__12319 = G__13349;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_style = (function shadow$dom$set_style(el,styles){
var dom = shadow.dom.dom_node(el);
var seq__12352 = cljs.core.seq(styles);
var chunk__12353 = null;
var count__12354 = (0);
var i__12355 = (0);
while(true){
if((i__12355 < count__12354)){
var vec__12373 = chunk__12353.cljs$core$IIndexed$_nth$arity$2(null,i__12355);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12373,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12373,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__13350 = seq__12352;
var G__13351 = chunk__12353;
var G__13352 = count__12354;
var G__13353 = (i__12355 + (1));
seq__12352 = G__13350;
chunk__12353 = G__13351;
count__12354 = G__13352;
i__12355 = G__13353;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__12352);
if(temp__5804__auto__){
var seq__12352__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__12352__$1)){
var c__5568__auto__ = cljs.core.chunk_first(seq__12352__$1);
var G__13354 = cljs.core.chunk_rest(seq__12352__$1);
var G__13355 = c__5568__auto__;
var G__13356 = cljs.core.count(c__5568__auto__);
var G__13357 = (0);
seq__12352 = G__13354;
chunk__12353 = G__13355;
count__12354 = G__13356;
i__12355 = G__13357;
continue;
} else {
var vec__12382 = cljs.core.first(seq__12352__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12382,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12382,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__13358 = cljs.core.next(seq__12352__$1);
var G__13359 = null;
var G__13360 = (0);
var G__13361 = (0);
seq__12352 = G__13358;
chunk__12353 = G__13359;
count__12354 = G__13360;
i__12355 = G__13361;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_attr_STAR_ = (function shadow$dom$set_attr_STAR_(el,key,value){
var G__12395_13362 = key;
var G__12395_13363__$1 = (((G__12395_13362 instanceof cljs.core.Keyword))?G__12395_13362.fqn:null);
switch (G__12395_13363__$1) {
case "id":
(el.id = cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));

break;
case "class":
(el.className = cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));

break;
case "for":
(el.htmlFor = value);

break;
case "cellpadding":
el.setAttribute("cellPadding",value);

break;
case "cellspacing":
el.setAttribute("cellSpacing",value);

break;
case "colspan":
el.setAttribute("colSpan",value);

break;
case "frameborder":
el.setAttribute("frameBorder",value);

break;
case "height":
el.setAttribute("height",value);

break;
case "maxlength":
el.setAttribute("maxLength",value);

break;
case "role":
el.setAttribute("role",value);

break;
case "rowspan":
el.setAttribute("rowSpan",value);

break;
case "type":
el.setAttribute("type",value);

break;
case "usemap":
el.setAttribute("useMap",value);

break;
case "valign":
el.setAttribute("vAlign",value);

break;
case "width":
el.setAttribute("width",value);

break;
case "on":
shadow.dom.add_event_listeners(el,value);

break;
case "style":
if((value == null)){
} else {
if(typeof value === 'string'){
el.setAttribute("style",value);
} else {
if(cljs.core.map_QMARK_(value)){
shadow.dom.set_style(el,value);
} else {
goog.style.setStyle(el,value);

}
}
}

break;
default:
var ks_13365 = cljs.core.name(key);
if(cljs.core.truth_((function (){var or__5045__auto__ = goog.string.startsWith(ks_13365,"data-");
if(cljs.core.truth_(or__5045__auto__)){
return or__5045__auto__;
} else {
return goog.string.startsWith(ks_13365,"aria-");
}
})())){
el.setAttribute(ks_13365,value);
} else {
(el[ks_13365] = value);
}

}

return el;
});
shadow.dom.set_attrs = (function shadow$dom$set_attrs(el,attrs){
return cljs.core.reduce_kv((function (el__$1,key,value){
shadow.dom.set_attr_STAR_(el__$1,key,value);

return el__$1;
}),shadow.dom.dom_node(el),attrs);
});
shadow.dom.set_attr = (function shadow$dom$set_attr(el,key,value){
return shadow.dom.set_attr_STAR_(shadow.dom.dom_node(el),key,value);
});
shadow.dom.has_class_QMARK_ = (function shadow$dom$has_class_QMARK_(el,cls){
return goog.dom.classlist.contains(shadow.dom.dom_node(el),cls);
});
shadow.dom.merge_class_string = (function shadow$dom$merge_class_string(current,extra_class){
if(cljs.core.seq(current)){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(current)," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(extra_class)].join('');
} else {
return extra_class;
}
});
shadow.dom.parse_tag = (function shadow$dom$parse_tag(spec){
var spec__$1 = cljs.core.name(spec);
var fdot = spec__$1.indexOf(".");
var fhash = spec__$1.indexOf("#");
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1,null,null], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fdot),null,clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1))),null], null);
} else {
if((fhash > fdot)){
throw ["cant have id after class?",spec__$1].join('');
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1)),fdot),clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);

}
}
}
}
});
shadow.dom.create_dom_node = (function shadow$dom$create_dom_node(tag_def,p__12404){
var map__12405 = p__12404;
var map__12405__$1 = cljs.core.__destructure_map(map__12405);
var props = map__12405__$1;
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__12405__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var tag_props = ({});
var vec__12406 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12406,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12406,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12406,(2),null);
if(cljs.core.truth_(tag_id)){
(tag_props["id"] = tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
(tag_props["class"] = shadow.dom.merge_class_string(class$,tag_classes));
} else {
}

var G__12410 = goog.dom.createDom(tag_name,tag_props);
shadow.dom.set_attrs(G__12410,cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996)));

return G__12410;
});
shadow.dom.append = (function shadow$dom$append(var_args){
var G__12412 = arguments.length;
switch (G__12412) {
case 1:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.append.cljs$core$IFn$_invoke$arity$1 = (function (node){
if(cljs.core.truth_(node)){
var temp__5804__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5804__auto__)){
var n = temp__5804__auto__;
document.body.appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$core$IFn$_invoke$arity$2 = (function (el,node){
if(cljs.core.truth_(node)){
var temp__5804__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5804__auto__)){
var n = temp__5804__auto__;
shadow.dom.dom_node(el).appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$lang$maxFixedArity = 2);

shadow.dom.destructure_node = (function shadow$dom$destructure_node(create_fn,p__12415){
var vec__12416 = p__12415;
var seq__12417 = cljs.core.seq(vec__12416);
var first__12418 = cljs.core.first(seq__12417);
var seq__12417__$1 = cljs.core.next(seq__12417);
var nn = first__12418;
var first__12418__$1 = cljs.core.first(seq__12417__$1);
var seq__12417__$2 = cljs.core.next(seq__12417__$1);
var np = first__12418__$1;
var nc = seq__12417__$2;
var node = vec__12416;
if((nn instanceof cljs.core.Keyword)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("invalid dom node",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"node","node",581201198),node], null));
}

if((((np == null)) && ((nc == null)))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__12419 = nn;
var G__12420 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__12419,G__12420) : create_fn.call(null,G__12419,G__12420));
})(),cljs.core.List.EMPTY], null);
} else {
if(cljs.core.map_QMARK_(np)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(nn,np) : create_fn.call(null,nn,np)),nc], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__12422 = nn;
var G__12423 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__12422,G__12423) : create_fn.call(null,G__12422,G__12423));
})(),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(nc,np)], null);

}
}
});
shadow.dom.make_dom_node = (function shadow$dom$make_dom_node(structure){
var vec__12424 = shadow.dom.destructure_node(shadow.dom.create_dom_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12424,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12424,(1),null);
var seq__12427_13367 = cljs.core.seq(node_children);
var chunk__12428_13368 = null;
var count__12429_13369 = (0);
var i__12430_13370 = (0);
while(true){
if((i__12430_13370 < count__12429_13369)){
var child_struct_13371 = chunk__12428_13368.cljs$core$IIndexed$_nth$arity$2(null,i__12430_13370);
var children_13372 = shadow.dom.dom_node(child_struct_13371);
if(cljs.core.seq_QMARK_(children_13372)){
var seq__12468_13373 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_13372));
var chunk__12470_13374 = null;
var count__12471_13375 = (0);
var i__12472_13376 = (0);
while(true){
if((i__12472_13376 < count__12471_13375)){
var child_13378 = chunk__12470_13374.cljs$core$IIndexed$_nth$arity$2(null,i__12472_13376);
if(cljs.core.truth_(child_13378)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_13378);


var G__13379 = seq__12468_13373;
var G__13380 = chunk__12470_13374;
var G__13381 = count__12471_13375;
var G__13382 = (i__12472_13376 + (1));
seq__12468_13373 = G__13379;
chunk__12470_13374 = G__13380;
count__12471_13375 = G__13381;
i__12472_13376 = G__13382;
continue;
} else {
var G__13383 = seq__12468_13373;
var G__13384 = chunk__12470_13374;
var G__13385 = count__12471_13375;
var G__13386 = (i__12472_13376 + (1));
seq__12468_13373 = G__13383;
chunk__12470_13374 = G__13384;
count__12471_13375 = G__13385;
i__12472_13376 = G__13386;
continue;
}
} else {
var temp__5804__auto___13387 = cljs.core.seq(seq__12468_13373);
if(temp__5804__auto___13387){
var seq__12468_13388__$1 = temp__5804__auto___13387;
if(cljs.core.chunked_seq_QMARK_(seq__12468_13388__$1)){
var c__5568__auto___13389 = cljs.core.chunk_first(seq__12468_13388__$1);
var G__13390 = cljs.core.chunk_rest(seq__12468_13388__$1);
var G__13391 = c__5568__auto___13389;
var G__13392 = cljs.core.count(c__5568__auto___13389);
var G__13393 = (0);
seq__12468_13373 = G__13390;
chunk__12470_13374 = G__13391;
count__12471_13375 = G__13392;
i__12472_13376 = G__13393;
continue;
} else {
var child_13394 = cljs.core.first(seq__12468_13388__$1);
if(cljs.core.truth_(child_13394)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_13394);


var G__13395 = cljs.core.next(seq__12468_13388__$1);
var G__13396 = null;
var G__13397 = (0);
var G__13398 = (0);
seq__12468_13373 = G__13395;
chunk__12470_13374 = G__13396;
count__12471_13375 = G__13397;
i__12472_13376 = G__13398;
continue;
} else {
var G__13399 = cljs.core.next(seq__12468_13388__$1);
var G__13400 = null;
var G__13401 = (0);
var G__13402 = (0);
seq__12468_13373 = G__13399;
chunk__12470_13374 = G__13400;
count__12471_13375 = G__13401;
i__12472_13376 = G__13402;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_13372);
}


var G__13403 = seq__12427_13367;
var G__13404 = chunk__12428_13368;
var G__13405 = count__12429_13369;
var G__13406 = (i__12430_13370 + (1));
seq__12427_13367 = G__13403;
chunk__12428_13368 = G__13404;
count__12429_13369 = G__13405;
i__12430_13370 = G__13406;
continue;
} else {
var temp__5804__auto___13407 = cljs.core.seq(seq__12427_13367);
if(temp__5804__auto___13407){
var seq__12427_13408__$1 = temp__5804__auto___13407;
if(cljs.core.chunked_seq_QMARK_(seq__12427_13408__$1)){
var c__5568__auto___13409 = cljs.core.chunk_first(seq__12427_13408__$1);
var G__13410 = cljs.core.chunk_rest(seq__12427_13408__$1);
var G__13411 = c__5568__auto___13409;
var G__13412 = cljs.core.count(c__5568__auto___13409);
var G__13413 = (0);
seq__12427_13367 = G__13410;
chunk__12428_13368 = G__13411;
count__12429_13369 = G__13412;
i__12430_13370 = G__13413;
continue;
} else {
var child_struct_13414 = cljs.core.first(seq__12427_13408__$1);
var children_13415 = shadow.dom.dom_node(child_struct_13414);
if(cljs.core.seq_QMARK_(children_13415)){
var seq__12476_13416 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_13415));
var chunk__12478_13417 = null;
var count__12479_13418 = (0);
var i__12480_13419 = (0);
while(true){
if((i__12480_13419 < count__12479_13418)){
var child_13420 = chunk__12478_13417.cljs$core$IIndexed$_nth$arity$2(null,i__12480_13419);
if(cljs.core.truth_(child_13420)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_13420);


var G__13421 = seq__12476_13416;
var G__13422 = chunk__12478_13417;
var G__13423 = count__12479_13418;
var G__13424 = (i__12480_13419 + (1));
seq__12476_13416 = G__13421;
chunk__12478_13417 = G__13422;
count__12479_13418 = G__13423;
i__12480_13419 = G__13424;
continue;
} else {
var G__13425 = seq__12476_13416;
var G__13426 = chunk__12478_13417;
var G__13427 = count__12479_13418;
var G__13428 = (i__12480_13419 + (1));
seq__12476_13416 = G__13425;
chunk__12478_13417 = G__13426;
count__12479_13418 = G__13427;
i__12480_13419 = G__13428;
continue;
}
} else {
var temp__5804__auto___13429__$1 = cljs.core.seq(seq__12476_13416);
if(temp__5804__auto___13429__$1){
var seq__12476_13430__$1 = temp__5804__auto___13429__$1;
if(cljs.core.chunked_seq_QMARK_(seq__12476_13430__$1)){
var c__5568__auto___13431 = cljs.core.chunk_first(seq__12476_13430__$1);
var G__13432 = cljs.core.chunk_rest(seq__12476_13430__$1);
var G__13433 = c__5568__auto___13431;
var G__13434 = cljs.core.count(c__5568__auto___13431);
var G__13435 = (0);
seq__12476_13416 = G__13432;
chunk__12478_13417 = G__13433;
count__12479_13418 = G__13434;
i__12480_13419 = G__13435;
continue;
} else {
var child_13436 = cljs.core.first(seq__12476_13430__$1);
if(cljs.core.truth_(child_13436)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_13436);


var G__13437 = cljs.core.next(seq__12476_13430__$1);
var G__13438 = null;
var G__13439 = (0);
var G__13440 = (0);
seq__12476_13416 = G__13437;
chunk__12478_13417 = G__13438;
count__12479_13418 = G__13439;
i__12480_13419 = G__13440;
continue;
} else {
var G__13441 = cljs.core.next(seq__12476_13430__$1);
var G__13442 = null;
var G__13443 = (0);
var G__13444 = (0);
seq__12476_13416 = G__13441;
chunk__12478_13417 = G__13442;
count__12479_13418 = G__13443;
i__12480_13419 = G__13444;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_13415);
}


var G__13445 = cljs.core.next(seq__12427_13408__$1);
var G__13446 = null;
var G__13447 = (0);
var G__13448 = (0);
seq__12427_13367 = G__13445;
chunk__12428_13368 = G__13446;
count__12429_13369 = G__13447;
i__12430_13370 = G__13448;
continue;
}
} else {
}
}
break;
}

return node;
});
(cljs.core.Keyword.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.Keyword.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$__$1], null));
}));

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_dom,this$__$1);
}));
if(cljs.core.truth_(((typeof HTMLElement) != 'undefined'))){
(HTMLElement.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(HTMLElement.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
if(cljs.core.truth_(((typeof DocumentFragment) != 'undefined'))){
(DocumentFragment.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(DocumentFragment.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
/**
 * clear node children
 */
shadow.dom.reset = (function shadow$dom$reset(node){
return goog.dom.removeChildren(shadow.dom.dom_node(node));
});
shadow.dom.remove = (function shadow$dom$remove(node){
if((((!((node == null))))?(((((node.cljs$lang$protocol_mask$partition0$ & (8388608))) || ((cljs.core.PROTOCOL_SENTINEL === node.cljs$core$ISeqable$))))?true:false):false)){
var seq__12494 = cljs.core.seq(node);
var chunk__12495 = null;
var count__12496 = (0);
var i__12497 = (0);
while(true){
if((i__12497 < count__12496)){
var n = chunk__12495.cljs$core$IIndexed$_nth$arity$2(null,i__12497);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null,n));


var G__13450 = seq__12494;
var G__13451 = chunk__12495;
var G__13452 = count__12496;
var G__13453 = (i__12497 + (1));
seq__12494 = G__13450;
chunk__12495 = G__13451;
count__12496 = G__13452;
i__12497 = G__13453;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__12494);
if(temp__5804__auto__){
var seq__12494__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__12494__$1)){
var c__5568__auto__ = cljs.core.chunk_first(seq__12494__$1);
var G__13454 = cljs.core.chunk_rest(seq__12494__$1);
var G__13455 = c__5568__auto__;
var G__13456 = cljs.core.count(c__5568__auto__);
var G__13457 = (0);
seq__12494 = G__13454;
chunk__12495 = G__13455;
count__12496 = G__13456;
i__12497 = G__13457;
continue;
} else {
var n = cljs.core.first(seq__12494__$1);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null,n));


var G__13458 = cljs.core.next(seq__12494__$1);
var G__13459 = null;
var G__13460 = (0);
var G__13461 = (0);
seq__12494 = G__13458;
chunk__12495 = G__13459;
count__12496 = G__13460;
i__12497 = G__13461;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return goog.dom.removeNode(node);
}
});
shadow.dom.replace_node = (function shadow$dom$replace_node(old,new$){
return goog.dom.replaceNode(shadow.dom.dom_node(new$),shadow.dom.dom_node(old));
});
shadow.dom.text = (function shadow$dom$text(var_args){
var G__12515 = arguments.length;
switch (G__12515) {
case 2:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.text.cljs$core$IFn$_invoke$arity$2 = (function (el,new_text){
return (shadow.dom.dom_node(el).innerText = new_text);
}));

(shadow.dom.text.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.dom_node(el).innerText;
}));

(shadow.dom.text.cljs$lang$maxFixedArity = 2);

shadow.dom.check = (function shadow$dom$check(var_args){
var G__12526 = arguments.length;
switch (G__12526) {
case 1:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.check.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2(el,true);
}));

(shadow.dom.check.cljs$core$IFn$_invoke$arity$2 = (function (el,checked){
return (shadow.dom.dom_node(el).checked = checked);
}));

(shadow.dom.check.cljs$lang$maxFixedArity = 2);

shadow.dom.checked_QMARK_ = (function shadow$dom$checked_QMARK_(el){
return shadow.dom.dom_node(el).checked;
});
shadow.dom.form_elements = (function shadow$dom$form_elements(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).elements));
});
shadow.dom.children = (function shadow$dom$children(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).children));
});
shadow.dom.child_nodes = (function shadow$dom$child_nodes(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).childNodes));
});
shadow.dom.attr = (function shadow$dom$attr(var_args){
var G__12549 = arguments.length;
switch (G__12549) {
case 2:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$2 = (function (el,key){
return shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
}));

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$3 = (function (el,key,default$){
var or__5045__auto__ = shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
if(cljs.core.truth_(or__5045__auto__)){
return or__5045__auto__;
} else {
return default$;
}
}));

(shadow.dom.attr.cljs$lang$maxFixedArity = 3);

shadow.dom.del_attr = (function shadow$dom$del_attr(el,key){
return shadow.dom.dom_node(el).removeAttribute(cljs.core.name(key));
});
shadow.dom.data = (function shadow$dom$data(el,key){
return shadow.dom.dom_node(el).getAttribute(["data-",cljs.core.name(key)].join(''));
});
shadow.dom.set_data = (function shadow$dom$set_data(el,key,value){
return shadow.dom.dom_node(el).setAttribute(["data-",cljs.core.name(key)].join(''),cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));
});
shadow.dom.set_html = (function shadow$dom$set_html(node,text){
return (shadow.dom.dom_node(node).innerHTML = text);
});
shadow.dom.get_html = (function shadow$dom$get_html(node){
return shadow.dom.dom_node(node).innerHTML;
});
shadow.dom.fragment = (function shadow$dom$fragment(var_args){
var args__5775__auto__ = [];
var len__5769__auto___13468 = arguments.length;
var i__5770__auto___13469 = (0);
while(true){
if((i__5770__auto___13469 < len__5769__auto___13468)){
args__5775__auto__.push((arguments[i__5770__auto___13469]));

var G__13470 = (i__5770__auto___13469 + (1));
i__5770__auto___13469 = G__13470;
continue;
} else {
}
break;
}

var argseq__5776__auto__ = ((((0) < args__5775__auto__.length))?(new cljs.core.IndexedSeq(args__5775__auto__.slice((0)),(0),null)):null);
return shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic(argseq__5776__auto__);
});

(shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic = (function (nodes){
var fragment = document.createDocumentFragment();
var seq__12581_13471 = cljs.core.seq(nodes);
var chunk__12582_13472 = null;
var count__12583_13473 = (0);
var i__12584_13474 = (0);
while(true){
if((i__12584_13474 < count__12583_13473)){
var node_13475 = chunk__12582_13472.cljs$core$IIndexed$_nth$arity$2(null,i__12584_13474);
fragment.appendChild(shadow.dom._to_dom(node_13475));


var G__13476 = seq__12581_13471;
var G__13477 = chunk__12582_13472;
var G__13478 = count__12583_13473;
var G__13479 = (i__12584_13474 + (1));
seq__12581_13471 = G__13476;
chunk__12582_13472 = G__13477;
count__12583_13473 = G__13478;
i__12584_13474 = G__13479;
continue;
} else {
var temp__5804__auto___13480 = cljs.core.seq(seq__12581_13471);
if(temp__5804__auto___13480){
var seq__12581_13481__$1 = temp__5804__auto___13480;
if(cljs.core.chunked_seq_QMARK_(seq__12581_13481__$1)){
var c__5568__auto___13482 = cljs.core.chunk_first(seq__12581_13481__$1);
var G__13483 = cljs.core.chunk_rest(seq__12581_13481__$1);
var G__13484 = c__5568__auto___13482;
var G__13485 = cljs.core.count(c__5568__auto___13482);
var G__13486 = (0);
seq__12581_13471 = G__13483;
chunk__12582_13472 = G__13484;
count__12583_13473 = G__13485;
i__12584_13474 = G__13486;
continue;
} else {
var node_13487 = cljs.core.first(seq__12581_13481__$1);
fragment.appendChild(shadow.dom._to_dom(node_13487));


var G__13488 = cljs.core.next(seq__12581_13481__$1);
var G__13489 = null;
var G__13490 = (0);
var G__13491 = (0);
seq__12581_13471 = G__13488;
chunk__12582_13472 = G__13489;
count__12583_13473 = G__13490;
i__12584_13474 = G__13491;
continue;
}
} else {
}
}
break;
}

return (new shadow.dom.NativeColl(fragment));
}));

(shadow.dom.fragment.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(shadow.dom.fragment.cljs$lang$applyTo = (function (seq12573){
var self__5755__auto__ = this;
return self__5755__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq12573));
}));

/**
 * given a html string, eval all <script> tags and return the html without the scripts
 * don't do this for everything, only content you trust.
 */
shadow.dom.eval_scripts = (function shadow$dom$eval_scripts(s){
var scripts = cljs.core.re_seq(/<script[^>]*?>(.+?)<\/script>/,s);
var seq__12633_13492 = cljs.core.seq(scripts);
var chunk__12634_13493 = null;
var count__12635_13494 = (0);
var i__12636_13495 = (0);
while(true){
if((i__12636_13495 < count__12635_13494)){
var vec__12662_13496 = chunk__12634_13493.cljs$core$IIndexed$_nth$arity$2(null,i__12636_13495);
var script_tag_13497 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12662_13496,(0),null);
var script_body_13498 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12662_13496,(1),null);
eval(script_body_13498);


var G__13499 = seq__12633_13492;
var G__13500 = chunk__12634_13493;
var G__13501 = count__12635_13494;
var G__13502 = (i__12636_13495 + (1));
seq__12633_13492 = G__13499;
chunk__12634_13493 = G__13500;
count__12635_13494 = G__13501;
i__12636_13495 = G__13502;
continue;
} else {
var temp__5804__auto___13503 = cljs.core.seq(seq__12633_13492);
if(temp__5804__auto___13503){
var seq__12633_13504__$1 = temp__5804__auto___13503;
if(cljs.core.chunked_seq_QMARK_(seq__12633_13504__$1)){
var c__5568__auto___13505 = cljs.core.chunk_first(seq__12633_13504__$1);
var G__13506 = cljs.core.chunk_rest(seq__12633_13504__$1);
var G__13507 = c__5568__auto___13505;
var G__13508 = cljs.core.count(c__5568__auto___13505);
var G__13509 = (0);
seq__12633_13492 = G__13506;
chunk__12634_13493 = G__13507;
count__12635_13494 = G__13508;
i__12636_13495 = G__13509;
continue;
} else {
var vec__12676_13510 = cljs.core.first(seq__12633_13504__$1);
var script_tag_13511 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12676_13510,(0),null);
var script_body_13512 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12676_13510,(1),null);
eval(script_body_13512);


var G__13513 = cljs.core.next(seq__12633_13504__$1);
var G__13514 = null;
var G__13515 = (0);
var G__13516 = (0);
seq__12633_13492 = G__13513;
chunk__12634_13493 = G__13514;
count__12635_13494 = G__13515;
i__12636_13495 = G__13516;
continue;
}
} else {
}
}
break;
}

return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (s__$1,p__12683){
var vec__12685 = p__12683;
var script_tag = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12685,(0),null);
var script_body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12685,(1),null);
return clojure.string.replace(s__$1,script_tag,"");
}),s,scripts);
});
shadow.dom.str__GT_fragment = (function shadow$dom$str__GT_fragment(s){
var el = document.createElement("div");
(el.innerHTML = s);

return (new shadow.dom.NativeColl(goog.dom.childrenToNode_(document,el)));
});
shadow.dom.node_name = (function shadow$dom$node_name(el){
return shadow.dom.dom_node(el).nodeName;
});
shadow.dom.ancestor_by_class = (function shadow$dom$ancestor_by_class(el,cls){
return goog.dom.getAncestorByClass(shadow.dom.dom_node(el),cls);
});
shadow.dom.ancestor_by_tag = (function shadow$dom$ancestor_by_tag(var_args){
var G__12738 = arguments.length;
switch (G__12738) {
case 2:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2 = (function (el,tag){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag));
}));

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3 = (function (el,tag,cls){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag),cljs.core.name(cls));
}));

(shadow.dom.ancestor_by_tag.cljs$lang$maxFixedArity = 3);

shadow.dom.get_value = (function shadow$dom$get_value(dom){
return goog.dom.forms.getValue(shadow.dom.dom_node(dom));
});
shadow.dom.set_value = (function shadow$dom$set_value(dom,value){
return goog.dom.forms.setValue(shadow.dom.dom_node(dom),value);
});
shadow.dom.px = (function shadow$dom$px(value){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1((value | (0))),"px"].join('');
});
shadow.dom.pct = (function shadow$dom$pct(value){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(value),"%"].join('');
});
shadow.dom.remove_style_STAR_ = (function shadow$dom$remove_style_STAR_(el,style){
return el.style.removeProperty(cljs.core.name(style));
});
shadow.dom.remove_style = (function shadow$dom$remove_style(el,style){
var el__$1 = shadow.dom.dom_node(el);
return shadow.dom.remove_style_STAR_(el__$1,style);
});
shadow.dom.remove_styles = (function shadow$dom$remove_styles(el,style_keys){
var el__$1 = shadow.dom.dom_node(el);
var seq__12822 = cljs.core.seq(style_keys);
var chunk__12823 = null;
var count__12824 = (0);
var i__12825 = (0);
while(true){
if((i__12825 < count__12824)){
var it = chunk__12823.cljs$core$IIndexed$_nth$arity$2(null,i__12825);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__13519 = seq__12822;
var G__13520 = chunk__12823;
var G__13521 = count__12824;
var G__13522 = (i__12825 + (1));
seq__12822 = G__13519;
chunk__12823 = G__13520;
count__12824 = G__13521;
i__12825 = G__13522;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__12822);
if(temp__5804__auto__){
var seq__12822__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__12822__$1)){
var c__5568__auto__ = cljs.core.chunk_first(seq__12822__$1);
var G__13523 = cljs.core.chunk_rest(seq__12822__$1);
var G__13524 = c__5568__auto__;
var G__13525 = cljs.core.count(c__5568__auto__);
var G__13526 = (0);
seq__12822 = G__13523;
chunk__12823 = G__13524;
count__12824 = G__13525;
i__12825 = G__13526;
continue;
} else {
var it = cljs.core.first(seq__12822__$1);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__13527 = cljs.core.next(seq__12822__$1);
var G__13528 = null;
var G__13529 = (0);
var G__13530 = (0);
seq__12822 = G__13527;
chunk__12823 = G__13528;
count__12824 = G__13529;
i__12825 = G__13530;
continue;
}
} else {
return null;
}
}
break;
}
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Coordinate = (function (x,y,__meta,__extmap,__hash){
this.x = x;
this.y = y;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5343__auto__,k__5344__auto__){
var self__ = this;
var this__5343__auto____$1 = this;
return this__5343__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5344__auto__,null);
}));

(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5345__auto__,k12873,else__5346__auto__){
var self__ = this;
var this__5345__auto____$1 = this;
var G__12920 = k12873;
var G__12920__$1 = (((G__12920 instanceof cljs.core.Keyword))?G__12920.fqn:null);
switch (G__12920__$1) {
case "x":
return self__.x;

break;
case "y":
return self__.y;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k12873,else__5346__auto__);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5363__auto__,f__5364__auto__,init__5365__auto__){
var self__ = this;
var this__5363__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5366__auto__,p__12921){
var vec__12928 = p__12921;
var k__5367__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12928,(0),null);
var v__5368__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12928,(1),null);
return (f__5364__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5364__auto__.cljs$core$IFn$_invoke$arity$3(ret__5366__auto__,k__5367__auto__,v__5368__auto__) : f__5364__auto__.call(null,ret__5366__auto__,k__5367__auto__,v__5368__auto__));
}),init__5365__auto__,this__5363__auto____$1);
}));

(shadow.dom.Coordinate.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5358__auto__,writer__5359__auto__,opts__5360__auto__){
var self__ = this;
var this__5358__auto____$1 = this;
var pr_pair__5361__auto__ = (function (keyval__5362__auto__){
return cljs.core.pr_sequential_writer(writer__5359__auto__,cljs.core.pr_writer,""," ","",opts__5360__auto__,keyval__5362__auto__);
});
return cljs.core.pr_sequential_writer(writer__5359__auto__,pr_pair__5361__auto__,"#shadow.dom.Coordinate{",", ","}",opts__5360__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"x","x",2099068185),self__.x],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"y","y",-1757859776),self__.y],null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__12872){
var self__ = this;
var G__12872__$1 = this;
return (new cljs.core.RecordIter((0),G__12872__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"x","x",2099068185),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5341__auto__){
var self__ = this;
var this__5341__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5338__auto__){
var self__ = this;
var this__5338__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5347__auto__){
var self__ = this;
var this__5347__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5339__auto__){
var self__ = this;
var this__5339__auto____$1 = this;
var h__5154__auto__ = self__.__hash;
if((!((h__5154__auto__ == null)))){
return h__5154__auto__;
} else {
var h__5154__auto____$1 = (function (coll__5340__auto__){
return (145542109 ^ cljs.core.hash_unordered_coll(coll__5340__auto__));
})(this__5339__auto____$1);
(self__.__hash = h__5154__auto____$1);

return h__5154__auto____$1;
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this12874,other12875){
var self__ = this;
var this12874__$1 = this;
return (((!((other12875 == null)))) && ((((this12874__$1.constructor === other12875.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this12874__$1.x,other12875.x)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this12874__$1.y,other12875.y)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this12874__$1.__extmap,other12875.__extmap)))))))));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5353__auto__,k__5354__auto__){
var self__ = this;
var this__5353__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"y","y",-1757859776),null,new cljs.core.Keyword(null,"x","x",2099068185),null], null), null),k__5354__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5353__auto____$1),self__.__meta),k__5354__auto__);
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5354__auto__)),null));
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5350__auto__,k12873){
var self__ = this;
var this__5350__auto____$1 = this;
var G__12950 = k12873;
var G__12950__$1 = (((G__12950 instanceof cljs.core.Keyword))?G__12950.fqn:null);
switch (G__12950__$1) {
case "x":
case "y":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k12873);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5351__auto__,k__5352__auto__,G__12872){
var self__ = this;
var this__5351__auto____$1 = this;
var pred__12957 = cljs.core.keyword_identical_QMARK_;
var expr__12958 = k__5352__auto__;
if(cljs.core.truth_((pred__12957.cljs$core$IFn$_invoke$arity$2 ? pred__12957.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"x","x",2099068185),expr__12958) : pred__12957.call(null,new cljs.core.Keyword(null,"x","x",2099068185),expr__12958)))){
return (new shadow.dom.Coordinate(G__12872,self__.y,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__12957.cljs$core$IFn$_invoke$arity$2 ? pred__12957.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"y","y",-1757859776),expr__12958) : pred__12957.call(null,new cljs.core.Keyword(null,"y","y",-1757859776),expr__12958)))){
return (new shadow.dom.Coordinate(self__.x,G__12872,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5352__auto__,G__12872),null));
}
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5356__auto__){
var self__ = this;
var this__5356__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"x","x",2099068185),self__.x,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"y","y",-1757859776),self__.y,null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5342__auto__,G__12872){
var self__ = this;
var this__5342__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,G__12872,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5348__auto__,entry__5349__auto__){
var self__ = this;
var this__5348__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5349__auto__)){
return this__5348__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5349__auto__,(0)),cljs.core._nth(entry__5349__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5348__auto____$1,entry__5349__auto__);
}
}));

(shadow.dom.Coordinate.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"x","x",-555367584,null),new cljs.core.Symbol(null,"y","y",-117328249,null)], null);
}));

(shadow.dom.Coordinate.cljs$lang$type = true);

(shadow.dom.Coordinate.cljs$lang$ctorPrSeq = (function (this__5389__auto__){
return (new cljs.core.List(null,"shadow.dom/Coordinate",null,(1),null));
}));

(shadow.dom.Coordinate.cljs$lang$ctorPrWriter = (function (this__5389__auto__,writer__5390__auto__){
return cljs.core._write(writer__5390__auto__,"shadow.dom/Coordinate");
}));

/**
 * Positional factory function for shadow.dom/Coordinate.
 */
shadow.dom.__GT_Coordinate = (function shadow$dom$__GT_Coordinate(x,y){
return (new shadow.dom.Coordinate(x,y,null,null,null));
});

/**
 * Factory function for shadow.dom/Coordinate, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Coordinate = (function shadow$dom$map__GT_Coordinate(G__12897){
var extmap__5385__auto__ = (function (){var G__12969 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__12897,new cljs.core.Keyword(null,"x","x",2099068185),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"y","y",-1757859776)], 0));
if(cljs.core.record_QMARK_(G__12897)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__12969);
} else {
return G__12969;
}
})();
return (new shadow.dom.Coordinate(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(G__12897),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(G__12897),null,cljs.core.not_empty(extmap__5385__auto__),null));
});

shadow.dom.get_position = (function shadow$dom$get_position(el){
var pos = goog.style.getPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_client_position = (function shadow$dom$get_client_position(el){
var pos = goog.style.getClientPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_page_offset = (function shadow$dom$get_page_offset(el){
var pos = goog.style.getPageOffset(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Size = (function (w,h,__meta,__extmap,__hash){
this.w = w;
this.h = h;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5343__auto__,k__5344__auto__){
var self__ = this;
var this__5343__auto____$1 = this;
return this__5343__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5344__auto__,null);
}));

(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5345__auto__,k12986,else__5346__auto__){
var self__ = this;
var this__5345__auto____$1 = this;
var G__12990 = k12986;
var G__12990__$1 = (((G__12990 instanceof cljs.core.Keyword))?G__12990.fqn:null);
switch (G__12990__$1) {
case "w":
return self__.w;

break;
case "h":
return self__.h;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k12986,else__5346__auto__);

}
}));

(shadow.dom.Size.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5363__auto__,f__5364__auto__,init__5365__auto__){
var self__ = this;
var this__5363__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5366__auto__,p__12991){
var vec__12992 = p__12991;
var k__5367__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12992,(0),null);
var v__5368__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12992,(1),null);
return (f__5364__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5364__auto__.cljs$core$IFn$_invoke$arity$3(ret__5366__auto__,k__5367__auto__,v__5368__auto__) : f__5364__auto__.call(null,ret__5366__auto__,k__5367__auto__,v__5368__auto__));
}),init__5365__auto__,this__5363__auto____$1);
}));

(shadow.dom.Size.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5358__auto__,writer__5359__auto__,opts__5360__auto__){
var self__ = this;
var this__5358__auto____$1 = this;
var pr_pair__5361__auto__ = (function (keyval__5362__auto__){
return cljs.core.pr_sequential_writer(writer__5359__auto__,cljs.core.pr_writer,""," ","",opts__5360__auto__,keyval__5362__auto__);
});
return cljs.core.pr_sequential_writer(writer__5359__auto__,pr_pair__5361__auto__,"#shadow.dom.Size{",", ","}",opts__5360__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"w","w",354169001),self__.w],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"h","h",1109658740),self__.h],null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__12985){
var self__ = this;
var G__12985__$1 = this;
return (new cljs.core.RecordIter((0),G__12985__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"w","w",354169001),new cljs.core.Keyword(null,"h","h",1109658740)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Size.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5341__auto__){
var self__ = this;
var this__5341__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Size.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5338__auto__){
var self__ = this;
var this__5338__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5347__auto__){
var self__ = this;
var this__5347__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5339__auto__){
var self__ = this;
var this__5339__auto____$1 = this;
var h__5154__auto__ = self__.__hash;
if((!((h__5154__auto__ == null)))){
return h__5154__auto__;
} else {
var h__5154__auto____$1 = (function (coll__5340__auto__){
return (-1228019642 ^ cljs.core.hash_unordered_coll(coll__5340__auto__));
})(this__5339__auto____$1);
(self__.__hash = h__5154__auto____$1);

return h__5154__auto____$1;
}
}));

(shadow.dom.Size.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this12987,other12988){
var self__ = this;
var this12987__$1 = this;
return (((!((other12988 == null)))) && ((((this12987__$1.constructor === other12988.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this12987__$1.w,other12988.w)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this12987__$1.h,other12988.h)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this12987__$1.__extmap,other12988.__extmap)))))))));
}));

(shadow.dom.Size.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5353__auto__,k__5354__auto__){
var self__ = this;
var this__5353__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),null,new cljs.core.Keyword(null,"h","h",1109658740),null], null), null),k__5354__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5353__auto____$1),self__.__meta),k__5354__auto__);
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5354__auto__)),null));
}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5350__auto__,k12986){
var self__ = this;
var this__5350__auto____$1 = this;
var G__13031 = k12986;
var G__13031__$1 = (((G__13031 instanceof cljs.core.Keyword))?G__13031.fqn:null);
switch (G__13031__$1) {
case "w":
case "h":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k12986);

}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5351__auto__,k__5352__auto__,G__12985){
var self__ = this;
var this__5351__auto____$1 = this;
var pred__13037 = cljs.core.keyword_identical_QMARK_;
var expr__13038 = k__5352__auto__;
if(cljs.core.truth_((pred__13037.cljs$core$IFn$_invoke$arity$2 ? pred__13037.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"w","w",354169001),expr__13038) : pred__13037.call(null,new cljs.core.Keyword(null,"w","w",354169001),expr__13038)))){
return (new shadow.dom.Size(G__12985,self__.h,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__13037.cljs$core$IFn$_invoke$arity$2 ? pred__13037.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"h","h",1109658740),expr__13038) : pred__13037.call(null,new cljs.core.Keyword(null,"h","h",1109658740),expr__13038)))){
return (new shadow.dom.Size(self__.w,G__12985,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5352__auto__,G__12985),null));
}
}
}));

(shadow.dom.Size.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5356__auto__){
var self__ = this;
var this__5356__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"w","w",354169001),self__.w,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"h","h",1109658740),self__.h,null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5342__auto__,G__12985){
var self__ = this;
var this__5342__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,G__12985,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5348__auto__,entry__5349__auto__){
var self__ = this;
var this__5348__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5349__auto__)){
return this__5348__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5349__auto__,(0)),cljs.core._nth(entry__5349__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5348__auto____$1,entry__5349__auto__);
}
}));

(shadow.dom.Size.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"w","w",1994700528,null),new cljs.core.Symbol(null,"h","h",-1544777029,null)], null);
}));

(shadow.dom.Size.cljs$lang$type = true);

(shadow.dom.Size.cljs$lang$ctorPrSeq = (function (this__5389__auto__){
return (new cljs.core.List(null,"shadow.dom/Size",null,(1),null));
}));

(shadow.dom.Size.cljs$lang$ctorPrWriter = (function (this__5389__auto__,writer__5390__auto__){
return cljs.core._write(writer__5390__auto__,"shadow.dom/Size");
}));

/**
 * Positional factory function for shadow.dom/Size.
 */
shadow.dom.__GT_Size = (function shadow$dom$__GT_Size(w,h){
return (new shadow.dom.Size(w,h,null,null,null));
});

/**
 * Factory function for shadow.dom/Size, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Size = (function shadow$dom$map__GT_Size(G__12989){
var extmap__5385__auto__ = (function (){var G__13055 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__12989,new cljs.core.Keyword(null,"w","w",354169001),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"h","h",1109658740)], 0));
if(cljs.core.record_QMARK_(G__12989)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__13055);
} else {
return G__13055;
}
})();
return (new shadow.dom.Size(new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(G__12989),new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(G__12989),null,cljs.core.not_empty(extmap__5385__auto__),null));
});

shadow.dom.size__GT_clj = (function shadow$dom$size__GT_clj(size){
return (new shadow.dom.Size(size.width,size.height,null,null,null));
});
shadow.dom.get_size = (function shadow$dom$get_size(el){
return shadow.dom.size__GT_clj(goog.style.getSize(shadow.dom.dom_node(el)));
});
shadow.dom.get_height = (function shadow$dom$get_height(el){
return shadow.dom.get_size(el).h;
});
shadow.dom.get_viewport_size = (function shadow$dom$get_viewport_size(){
return shadow.dom.size__GT_clj(goog.dom.getViewportSize());
});
shadow.dom.first_child = (function shadow$dom$first_child(el){
return (shadow.dom.dom_node(el).children[(0)]);
});
shadow.dom.select_option_values = (function shadow$dom$select_option_values(el){
var native$ = shadow.dom.dom_node(el);
var opts = (native$["options"]);
var a__5633__auto__ = opts;
var l__5634__auto__ = a__5633__auto__.length;
var i = (0);
var ret = cljs.core.PersistentVector.EMPTY;
while(true){
if((i < l__5634__auto__)){
var G__13554 = (i + (1));
var G__13555 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,(opts[i]["value"]));
i = G__13554;
ret = G__13555;
continue;
} else {
return ret;
}
break;
}
});
shadow.dom.build_url = (function shadow$dom$build_url(path,query_params){
if(cljs.core.empty_QMARK_(query_params)){
return path;
} else {
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path),"?",clojure.string.join.cljs$core$IFn$_invoke$arity$2("&",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__13105){
var vec__13106 = p__13105;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13106,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13106,(1),null);
return [cljs.core.name(k),"=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(encodeURIComponent(cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)))].join('');
}),query_params))].join('');
}
});
shadow.dom.redirect = (function shadow$dom$redirect(var_args){
var G__13119 = arguments.length;
switch (G__13119) {
case 1:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1 = (function (path){
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2(path,cljs.core.PersistentArrayMap.EMPTY);
}));

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2 = (function (path,query_params){
return (document["location"]["href"] = shadow.dom.build_url(path,query_params));
}));

(shadow.dom.redirect.cljs$lang$maxFixedArity = 2);

shadow.dom.reload_BANG_ = (function shadow$dom$reload_BANG_(){
return (document.location.href = document.location.href);
});
shadow.dom.tag_name = (function shadow$dom$tag_name(el){
var dom = shadow.dom.dom_node(el);
return dom.tagName;
});
shadow.dom.insert_after = (function shadow$dom$insert_after(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingAfter(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_before = (function shadow$dom$insert_before(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingBefore(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_first = (function shadow$dom$insert_first(ref,new$){
var temp__5802__auto__ = shadow.dom.dom_node(ref).firstChild;
if(cljs.core.truth_(temp__5802__auto__)){
var child = temp__5802__auto__;
return shadow.dom.insert_before(child,new$);
} else {
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2(ref,new$);
}
});
shadow.dom.index_of = (function shadow$dom$index_of(el){
var el__$1 = shadow.dom.dom_node(el);
var i = (0);
while(true){
var ps = el__$1.previousSibling;
if((ps == null)){
return i;
} else {
var G__13560 = ps;
var G__13561 = (i + (1));
el__$1 = G__13560;
i = G__13561;
continue;
}
break;
}
});
shadow.dom.get_parent = (function shadow$dom$get_parent(el){
return goog.dom.getParentElement(shadow.dom.dom_node(el));
});
shadow.dom.parents = (function shadow$dom$parents(el){
var parent = shadow.dom.get_parent(el);
if(cljs.core.truth_(parent)){
return cljs.core.cons(parent,(new cljs.core.LazySeq(null,(function (){
return (shadow.dom.parents.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.parents.cljs$core$IFn$_invoke$arity$1(parent) : shadow.dom.parents.call(null,parent));
}),null,null)));
} else {
return null;
}
});
shadow.dom.matches = (function shadow$dom$matches(el,sel){
return shadow.dom.dom_node(el).matches(sel);
});
shadow.dom.get_next_sibling = (function shadow$dom$get_next_sibling(el){
return goog.dom.getNextElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.get_previous_sibling = (function shadow$dom$get_previous_sibling(el){
return goog.dom.getPreviousElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.xmlns = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, ["svg","http://www.w3.org/2000/svg","xlink","http://www.w3.org/1999/xlink"], null));
shadow.dom.create_svg_node = (function shadow$dom$create_svg_node(tag_def,props){
var vec__13139 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13139,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13139,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13139,(2),null);
var el = document.createElementNS("http://www.w3.org/2000/svg",tag_name);
if(cljs.core.truth_(tag_id)){
el.setAttribute("id",tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
el.setAttribute("class",shadow.dom.merge_class_string(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props),tag_classes));
} else {
}

var seq__13142_13568 = cljs.core.seq(props);
var chunk__13143_13569 = null;
var count__13144_13570 = (0);
var i__13145_13571 = (0);
while(true){
if((i__13145_13571 < count__13144_13570)){
var vec__13156_13572 = chunk__13143_13569.cljs$core$IIndexed$_nth$arity$2(null,i__13145_13571);
var k_13573 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13156_13572,(0),null);
var v_13574 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13156_13572,(1),null);
el.setAttributeNS((function (){var temp__5804__auto__ = cljs.core.namespace(k_13573);
if(cljs.core.truth_(temp__5804__auto__)){
var ns = temp__5804__auto__;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_13573),v_13574);


var G__13579 = seq__13142_13568;
var G__13580 = chunk__13143_13569;
var G__13581 = count__13144_13570;
var G__13582 = (i__13145_13571 + (1));
seq__13142_13568 = G__13579;
chunk__13143_13569 = G__13580;
count__13144_13570 = G__13581;
i__13145_13571 = G__13582;
continue;
} else {
var temp__5804__auto___13583 = cljs.core.seq(seq__13142_13568);
if(temp__5804__auto___13583){
var seq__13142_13584__$1 = temp__5804__auto___13583;
if(cljs.core.chunked_seq_QMARK_(seq__13142_13584__$1)){
var c__5568__auto___13585 = cljs.core.chunk_first(seq__13142_13584__$1);
var G__13586 = cljs.core.chunk_rest(seq__13142_13584__$1);
var G__13587 = c__5568__auto___13585;
var G__13588 = cljs.core.count(c__5568__auto___13585);
var G__13589 = (0);
seq__13142_13568 = G__13586;
chunk__13143_13569 = G__13587;
count__13144_13570 = G__13588;
i__13145_13571 = G__13589;
continue;
} else {
var vec__13162_13594 = cljs.core.first(seq__13142_13584__$1);
var k_13595 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13162_13594,(0),null);
var v_13596 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13162_13594,(1),null);
el.setAttributeNS((function (){var temp__5804__auto____$1 = cljs.core.namespace(k_13595);
if(cljs.core.truth_(temp__5804__auto____$1)){
var ns = temp__5804__auto____$1;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_13595),v_13596);


var G__13598 = cljs.core.next(seq__13142_13584__$1);
var G__13599 = null;
var G__13600 = (0);
var G__13601 = (0);
seq__13142_13568 = G__13598;
chunk__13143_13569 = G__13599;
count__13144_13570 = G__13600;
i__13145_13571 = G__13601;
continue;
}
} else {
}
}
break;
}

return el;
});
shadow.dom.svg_node = (function shadow$dom$svg_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$SVGElement$))))?true:false):false)){
return el.shadow$dom$SVGElement$_to_svg$arity$1(null);
} else {
return el;

}
}
});
shadow.dom.make_svg_node = (function shadow$dom$make_svg_node(structure){
var vec__13178 = shadow.dom.destructure_node(shadow.dom.create_svg_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13178,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13178,(1),null);
var seq__13183_13614 = cljs.core.seq(node_children);
var chunk__13185_13615 = null;
var count__13186_13616 = (0);
var i__13187_13617 = (0);
while(true){
if((i__13187_13617 < count__13186_13616)){
var child_struct_13618 = chunk__13185_13615.cljs$core$IIndexed$_nth$arity$2(null,i__13187_13617);
if((!((child_struct_13618 == null)))){
if(typeof child_struct_13618 === 'string'){
var text_13619 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_13619),child_struct_13618].join(''));
} else {
var children_13623 = shadow.dom.svg_node(child_struct_13618);
if(cljs.core.seq_QMARK_(children_13623)){
var seq__13232_13625 = cljs.core.seq(children_13623);
var chunk__13234_13626 = null;
var count__13235_13627 = (0);
var i__13236_13628 = (0);
while(true){
if((i__13236_13628 < count__13235_13627)){
var child_13629 = chunk__13234_13626.cljs$core$IIndexed$_nth$arity$2(null,i__13236_13628);
if(cljs.core.truth_(child_13629)){
node.appendChild(child_13629);


var G__13630 = seq__13232_13625;
var G__13631 = chunk__13234_13626;
var G__13632 = count__13235_13627;
var G__13633 = (i__13236_13628 + (1));
seq__13232_13625 = G__13630;
chunk__13234_13626 = G__13631;
count__13235_13627 = G__13632;
i__13236_13628 = G__13633;
continue;
} else {
var G__13637 = seq__13232_13625;
var G__13638 = chunk__13234_13626;
var G__13639 = count__13235_13627;
var G__13640 = (i__13236_13628 + (1));
seq__13232_13625 = G__13637;
chunk__13234_13626 = G__13638;
count__13235_13627 = G__13639;
i__13236_13628 = G__13640;
continue;
}
} else {
var temp__5804__auto___13642 = cljs.core.seq(seq__13232_13625);
if(temp__5804__auto___13642){
var seq__13232_13643__$1 = temp__5804__auto___13642;
if(cljs.core.chunked_seq_QMARK_(seq__13232_13643__$1)){
var c__5568__auto___13644 = cljs.core.chunk_first(seq__13232_13643__$1);
var G__13645 = cljs.core.chunk_rest(seq__13232_13643__$1);
var G__13646 = c__5568__auto___13644;
var G__13647 = cljs.core.count(c__5568__auto___13644);
var G__13648 = (0);
seq__13232_13625 = G__13645;
chunk__13234_13626 = G__13646;
count__13235_13627 = G__13647;
i__13236_13628 = G__13648;
continue;
} else {
var child_13652 = cljs.core.first(seq__13232_13643__$1);
if(cljs.core.truth_(child_13652)){
node.appendChild(child_13652);


var G__13657 = cljs.core.next(seq__13232_13643__$1);
var G__13658 = null;
var G__13659 = (0);
var G__13660 = (0);
seq__13232_13625 = G__13657;
chunk__13234_13626 = G__13658;
count__13235_13627 = G__13659;
i__13236_13628 = G__13660;
continue;
} else {
var G__13661 = cljs.core.next(seq__13232_13643__$1);
var G__13662 = null;
var G__13663 = (0);
var G__13664 = (0);
seq__13232_13625 = G__13661;
chunk__13234_13626 = G__13662;
count__13235_13627 = G__13663;
i__13236_13628 = G__13664;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_13623);
}
}


var G__13665 = seq__13183_13614;
var G__13666 = chunk__13185_13615;
var G__13667 = count__13186_13616;
var G__13668 = (i__13187_13617 + (1));
seq__13183_13614 = G__13665;
chunk__13185_13615 = G__13666;
count__13186_13616 = G__13667;
i__13187_13617 = G__13668;
continue;
} else {
var G__13669 = seq__13183_13614;
var G__13670 = chunk__13185_13615;
var G__13671 = count__13186_13616;
var G__13672 = (i__13187_13617 + (1));
seq__13183_13614 = G__13669;
chunk__13185_13615 = G__13670;
count__13186_13616 = G__13671;
i__13187_13617 = G__13672;
continue;
}
} else {
var temp__5804__auto___13673 = cljs.core.seq(seq__13183_13614);
if(temp__5804__auto___13673){
var seq__13183_13674__$1 = temp__5804__auto___13673;
if(cljs.core.chunked_seq_QMARK_(seq__13183_13674__$1)){
var c__5568__auto___13676 = cljs.core.chunk_first(seq__13183_13674__$1);
var G__13677 = cljs.core.chunk_rest(seq__13183_13674__$1);
var G__13678 = c__5568__auto___13676;
var G__13679 = cljs.core.count(c__5568__auto___13676);
var G__13680 = (0);
seq__13183_13614 = G__13677;
chunk__13185_13615 = G__13678;
count__13186_13616 = G__13679;
i__13187_13617 = G__13680;
continue;
} else {
var child_struct_13681 = cljs.core.first(seq__13183_13674__$1);
if((!((child_struct_13681 == null)))){
if(typeof child_struct_13681 === 'string'){
var text_13682 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_13682),child_struct_13681].join(''));
} else {
var children_13683 = shadow.dom.svg_node(child_struct_13681);
if(cljs.core.seq_QMARK_(children_13683)){
var seq__13248_13684 = cljs.core.seq(children_13683);
var chunk__13250_13685 = null;
var count__13251_13686 = (0);
var i__13252_13687 = (0);
while(true){
if((i__13252_13687 < count__13251_13686)){
var child_13692 = chunk__13250_13685.cljs$core$IIndexed$_nth$arity$2(null,i__13252_13687);
if(cljs.core.truth_(child_13692)){
node.appendChild(child_13692);


var G__13696 = seq__13248_13684;
var G__13697 = chunk__13250_13685;
var G__13698 = count__13251_13686;
var G__13699 = (i__13252_13687 + (1));
seq__13248_13684 = G__13696;
chunk__13250_13685 = G__13697;
count__13251_13686 = G__13698;
i__13252_13687 = G__13699;
continue;
} else {
var G__13701 = seq__13248_13684;
var G__13702 = chunk__13250_13685;
var G__13703 = count__13251_13686;
var G__13704 = (i__13252_13687 + (1));
seq__13248_13684 = G__13701;
chunk__13250_13685 = G__13702;
count__13251_13686 = G__13703;
i__13252_13687 = G__13704;
continue;
}
} else {
var temp__5804__auto___13705__$1 = cljs.core.seq(seq__13248_13684);
if(temp__5804__auto___13705__$1){
var seq__13248_13706__$1 = temp__5804__auto___13705__$1;
if(cljs.core.chunked_seq_QMARK_(seq__13248_13706__$1)){
var c__5568__auto___13707 = cljs.core.chunk_first(seq__13248_13706__$1);
var G__13711 = cljs.core.chunk_rest(seq__13248_13706__$1);
var G__13712 = c__5568__auto___13707;
var G__13713 = cljs.core.count(c__5568__auto___13707);
var G__13714 = (0);
seq__13248_13684 = G__13711;
chunk__13250_13685 = G__13712;
count__13251_13686 = G__13713;
i__13252_13687 = G__13714;
continue;
} else {
var child_13716 = cljs.core.first(seq__13248_13706__$1);
if(cljs.core.truth_(child_13716)){
node.appendChild(child_13716);


var G__13717 = cljs.core.next(seq__13248_13706__$1);
var G__13718 = null;
var G__13719 = (0);
var G__13720 = (0);
seq__13248_13684 = G__13717;
chunk__13250_13685 = G__13718;
count__13251_13686 = G__13719;
i__13252_13687 = G__13720;
continue;
} else {
var G__13723 = cljs.core.next(seq__13248_13706__$1);
var G__13724 = null;
var G__13725 = (0);
var G__13726 = (0);
seq__13248_13684 = G__13723;
chunk__13250_13685 = G__13724;
count__13251_13686 = G__13725;
i__13252_13687 = G__13726;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_13683);
}
}


var G__13733 = cljs.core.next(seq__13183_13674__$1);
var G__13734 = null;
var G__13735 = (0);
var G__13736 = (0);
seq__13183_13614 = G__13733;
chunk__13185_13615 = G__13734;
count__13186_13616 = G__13735;
i__13187_13617 = G__13736;
continue;
} else {
var G__13738 = cljs.core.next(seq__13183_13674__$1);
var G__13739 = null;
var G__13740 = (0);
var G__13741 = (0);
seq__13183_13614 = G__13738;
chunk__13185_13615 = G__13739;
count__13186_13616 = G__13740;
i__13187_13617 = G__13741;
continue;
}
}
} else {
}
}
break;
}

return node;
});
(shadow.dom.SVGElement["string"] = true);

(shadow.dom._to_svg["string"] = (function (this$){
if((this$ instanceof cljs.core.Keyword)){
return shadow.dom.make_svg_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$], null));
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("strings cannot be in svgs",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"this","this",-611633625),this$], null));
}
}));

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_svg_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_svg,this$__$1);
}));

(shadow.dom.SVGElement["null"] = true);

(shadow.dom._to_svg["null"] = (function (_){
return null;
}));
shadow.dom.svg = (function shadow$dom$svg(var_args){
var args__5775__auto__ = [];
var len__5769__auto___13751 = arguments.length;
var i__5770__auto___13752 = (0);
while(true){
if((i__5770__auto___13752 < len__5769__auto___13751)){
args__5775__auto__.push((arguments[i__5770__auto___13752]));

var G__13754 = (i__5770__auto___13752 + (1));
i__5770__auto___13752 = G__13754;
continue;
} else {
}
break;
}

var argseq__5776__auto__ = ((((1) < args__5775__auto__.length))?(new cljs.core.IndexedSeq(args__5775__auto__.slice((1)),(0),null)):null);
return shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5776__auto__);
});

(shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic = (function (attrs,children){
return shadow.dom._to_svg(cljs.core.vec(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"svg","svg",856789142),attrs], null),children)));
}));

(shadow.dom.svg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.dom.svg.cljs$lang$applyTo = (function (seq13279){
var G__13280 = cljs.core.first(seq13279);
var seq13279__$1 = cljs.core.next(seq13279);
var self__5754__auto__ = this;
return self__5754__auto__.cljs$core$IFn$_invoke$arity$variadic(G__13280,seq13279__$1);
}));

/**
 * returns a channel for events on el
 * transform-fn should be a (fn [e el] some-val) where some-val will be put on the chan
 * once-or-cleanup handles the removal of the event handler
 * - true: remove after one event
 * - false: never removed
 * - chan: remove on msg/close
 */
shadow.dom.event_chan = (function shadow$dom$event_chan(var_args){
var G__13290 = arguments.length;
switch (G__13290) {
case 2:
return shadow.dom.event_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.event_chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return shadow.dom.event_chan.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.event_chan.cljs$core$IFn$_invoke$arity$2 = (function (el,event){
return shadow.dom.event_chan.cljs$core$IFn$_invoke$arity$4(el,event,null,false);
}));

(shadow.dom.event_chan.cljs$core$IFn$_invoke$arity$3 = (function (el,event,xf){
return shadow.dom.event_chan.cljs$core$IFn$_invoke$arity$4(el,event,xf,false);
}));

(shadow.dom.event_chan.cljs$core$IFn$_invoke$arity$4 = (function (el,event,xf,once_or_cleanup){
var buf = cljs.core.async.sliding_buffer((1));
var chan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2(buf,xf);
var event_fn = (function shadow$dom$event_fn(e){
cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(chan,e);

if(once_or_cleanup === true){
shadow.dom.remove_event_handler(el,event,shadow$dom$event_fn);

return cljs.core.async.close_BANG_(chan);
} else {
return null;
}
});
shadow.dom.dom_listen(shadow.dom.dom_node(el),cljs.core.name(event),event_fn);

if(cljs.core.truth_((function (){var and__5043__auto__ = once_or_cleanup;
if(cljs.core.truth_(and__5043__auto__)){
return (!(once_or_cleanup === true));
} else {
return and__5043__auto__;
}
})())){
var c__11859__auto___13787 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__11860__auto__ = (function (){var switch__11696__auto__ = (function (state_13307){
var state_val_13308 = (state_13307[(1)]);
if((state_val_13308 === (1))){
var state_13307__$1 = state_13307;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13307__$1,(2),once_or_cleanup);
} else {
if((state_val_13308 === (2))){
var inst_13302 = (state_13307[(2)]);
var inst_13305 = shadow.dom.remove_event_handler(el,event,event_fn);
var state_13307__$1 = (function (){var statearr_13309 = state_13307;
(statearr_13309[(7)] = inst_13302);

return statearr_13309;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_13307__$1,inst_13305);
} else {
return null;
}
}
});
return (function() {
var shadow$dom$state_machine__11697__auto__ = null;
var shadow$dom$state_machine__11697__auto____0 = (function (){
var statearr_13310 = [null,null,null,null,null,null,null,null];
(statearr_13310[(0)] = shadow$dom$state_machine__11697__auto__);

(statearr_13310[(1)] = (1));

return statearr_13310;
});
var shadow$dom$state_machine__11697__auto____1 = (function (state_13307){
while(true){
var ret_value__11698__auto__ = (function (){try{while(true){
var result__11699__auto__ = switch__11696__auto__(state_13307);
if(cljs.core.keyword_identical_QMARK_(result__11699__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11699__auto__;
}
break;
}
}catch (e13311){var ex__11700__auto__ = e13311;
var statearr_13312_13812 = state_13307;
(statearr_13312_13812[(2)] = ex__11700__auto__);


if(cljs.core.seq((state_13307[(4)]))){
var statearr_13313_13814 = state_13307;
(statearr_13313_13814[(1)] = cljs.core.first((state_13307[(4)])));

} else {
throw ex__11700__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11698__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__13815 = state_13307;
state_13307 = G__13815;
continue;
} else {
return ret_value__11698__auto__;
}
break;
}
});
shadow$dom$state_machine__11697__auto__ = function(state_13307){
switch(arguments.length){
case 0:
return shadow$dom$state_machine__11697__auto____0.call(this);
case 1:
return shadow$dom$state_machine__11697__auto____1.call(this,state_13307);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
shadow$dom$state_machine__11697__auto__.cljs$core$IFn$_invoke$arity$0 = shadow$dom$state_machine__11697__auto____0;
shadow$dom$state_machine__11697__auto__.cljs$core$IFn$_invoke$arity$1 = shadow$dom$state_machine__11697__auto____1;
return shadow$dom$state_machine__11697__auto__;
})()
})();
var state__11861__auto__ = (function (){var statearr_13314 = f__11860__auto__();
(statearr_13314[(6)] = c__11859__auto___13787);

return statearr_13314;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__11861__auto__);
}));

} else {
}

return chan;
}));

(shadow.dom.event_chan.cljs$lang$maxFixedArity = 4);


//# sourceMappingURL=shadow.dom.js.map
