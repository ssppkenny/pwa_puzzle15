goog.provide('shadow.dom');
shadow.dom.transition_supported_QMARK_ = true;

/**
 * @interface
 */
shadow.dom.IElement = function(){};

var shadow$dom$IElement$_to_dom$dyn_14762 = (function (this$){
var x__5498__auto__ = (((this$ == null))?null:this$);
var m__5499__auto__ = (shadow.dom._to_dom[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5499__auto__.call(null,this$));
} else {
var m__5497__auto__ = (shadow.dom._to_dom["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5497__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("IElement.-to-dom",this$);
}
}
});
shadow.dom._to_dom = (function shadow$dom$_to_dom(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$IElement$_to_dom$arity$1 == null)))))){
return this$.shadow$dom$IElement$_to_dom$arity$1(this$);
} else {
return shadow$dom$IElement$_to_dom$dyn_14762(this$);
}
});


/**
 * @interface
 */
shadow.dom.SVGElement = function(){};

var shadow$dom$SVGElement$_to_svg$dyn_14766 = (function (this$){
var x__5498__auto__ = (((this$ == null))?null:this$);
var m__5499__auto__ = (shadow.dom._to_svg[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5499__auto__.call(null,this$));
} else {
var m__5497__auto__ = (shadow.dom._to_svg["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5497__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("SVGElement.-to-svg",this$);
}
}
});
shadow.dom._to_svg = (function shadow$dom$_to_svg(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$SVGElement$_to_svg$arity$1 == null)))))){
return this$.shadow$dom$SVGElement$_to_svg$arity$1(this$);
} else {
return shadow$dom$SVGElement$_to_svg$dyn_14766(this$);
}
});

shadow.dom.lazy_native_coll_seq = (function shadow$dom$lazy_native_coll_seq(coll,idx){
if((idx < coll.length)){
return (new cljs.core.LazySeq(null,(function (){
return cljs.core.cons((coll[idx]),(function (){var G__13666 = coll;
var G__13667 = (idx + (1));
return (shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2 ? shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2(G__13666,G__13667) : shadow.dom.lazy_native_coll_seq.call(null,G__13666,G__13667));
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
var or__5142__auto__ = (self__.coll[n]);
if(cljs.core.truth_(or__5142__auto__)){
return or__5142__auto__;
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

(shadow.dom.NativeColl.cljs$lang$ctorPrWriter = (function (this__5434__auto__,writer__5435__auto__,opt__5436__auto__){
return cljs.core._write(writer__5435__auto__,"shadow.dom/NativeColl");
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
return document.createTextNode((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(el)));
} else {
return el;

}
}
}
}
});
shadow.dom.query_one = (function shadow$dom$query_one(var_args){
var G__13708 = arguments.length;
switch (G__13708) {
case 1:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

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
var G__13711 = arguments.length;
switch (G__13711) {
case 1:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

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
var G__13720 = arguments.length;
switch (G__13720) {
case 2:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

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
var G__13722 = arguments.length;
switch (G__13722) {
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
throw (new Error(["Invalid arity: ",arguments.length].join("")));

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
var G__13725 = arguments.length;
switch (G__13725) {
case 1:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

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
var G__13729 = arguments.length;
switch (G__13729) {
case 2:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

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

shadow.dom.dom_listen = (cljs.core.truth_((function (){var or__5142__auto__ = (!((typeof document !== 'undefined')));
if(or__5142__auto__){
return or__5142__auto__;
} else {
return document.addEventListener;
}
})())?(function shadow$dom$dom_listen_good(el,ev,handler){
return el.addEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_ie(el,ev,handler){
try{return el.attachEvent((""+"on"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)),(function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
}));
}catch (e13735){if((e13735 instanceof Object)){
var e = e13735;
return console.log("didnt support attachEvent",el,e);
} else {
throw e13735;

}
}}));
shadow.dom.dom_listen_remove = (cljs.core.truth_((function (){var or__5142__auto__ = (!((typeof document !== 'undefined')));
if(or__5142__auto__){
return or__5142__auto__;
} else {
return document.removeEventListener;
}
})())?(function shadow$dom$dom_listen_remove_good(el,ev,handler){
return el.removeEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_remove_ie(el,ev,handler){
return el.detachEvent((""+"on"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)),handler);
}));
shadow.dom.on_query = (function shadow$dom$on_query(root_el,ev,selector,handler){
var seq__13736 = cljs.core.seq(shadow.dom.query.cljs$core$IFn$_invoke$arity$2(selector,root_el));
var chunk__13737 = null;
var count__13738 = (0);
var i__13739 = (0);
while(true){
if((i__13739 < count__13738)){
var el = chunk__13737.cljs$core$IIndexed$_nth$arity$2(null,i__13739);
var handler_14819__$1 = ((function (seq__13736,chunk__13737,count__13738,i__13739,el){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});})(seq__13736,chunk__13737,count__13738,i__13739,el))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_14819__$1);


var G__14823 = seq__13736;
var G__14824 = chunk__13737;
var G__14825 = count__13738;
var G__14826 = (i__13739 + (1));
seq__13736 = G__14823;
chunk__13737 = G__14824;
count__13738 = G__14825;
i__13739 = G__14826;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__13736);
if(temp__5825__auto__){
var seq__13736__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__13736__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__13736__$1);
var G__14831 = cljs.core.chunk_rest(seq__13736__$1);
var G__14832 = c__5673__auto__;
var G__14833 = cljs.core.count(c__5673__auto__);
var G__14834 = (0);
seq__13736 = G__14831;
chunk__13737 = G__14832;
count__13738 = G__14833;
i__13739 = G__14834;
continue;
} else {
var el = cljs.core.first(seq__13736__$1);
var handler_14837__$1 = ((function (seq__13736,chunk__13737,count__13738,i__13739,el,seq__13736__$1,temp__5825__auto__){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});})(seq__13736,chunk__13737,count__13738,i__13739,el,seq__13736__$1,temp__5825__auto__))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_14837__$1);


var G__14841 = cljs.core.next(seq__13736__$1);
var G__14842 = null;
var G__14843 = (0);
var G__14844 = (0);
seq__13736 = G__14841;
chunk__13737 = G__14842;
count__13738 = G__14843;
i__13739 = G__14844;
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
var G__13753 = arguments.length;
switch (G__13753) {
case 3:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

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
var seq__13764 = cljs.core.seq(events);
var chunk__13765 = null;
var count__13766 = (0);
var i__13767 = (0);
while(true){
if((i__13767 < count__13766)){
var vec__13781 = chunk__13765.cljs$core$IIndexed$_nth$arity$2(null,i__13767);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13781,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13781,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__14848 = seq__13764;
var G__14849 = chunk__13765;
var G__14850 = count__13766;
var G__14851 = (i__13767 + (1));
seq__13764 = G__14848;
chunk__13765 = G__14849;
count__13766 = G__14850;
i__13767 = G__14851;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__13764);
if(temp__5825__auto__){
var seq__13764__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__13764__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__13764__$1);
var G__14854 = cljs.core.chunk_rest(seq__13764__$1);
var G__14855 = c__5673__auto__;
var G__14856 = cljs.core.count(c__5673__auto__);
var G__14857 = (0);
seq__13764 = G__14854;
chunk__13765 = G__14855;
count__13766 = G__14856;
i__13767 = G__14857;
continue;
} else {
var vec__13787 = cljs.core.first(seq__13764__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13787,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13787,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__14859 = cljs.core.next(seq__13764__$1);
var G__14860 = null;
var G__14861 = (0);
var G__14862 = (0);
seq__13764 = G__14859;
chunk__13765 = G__14860;
count__13766 = G__14861;
i__13767 = G__14862;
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
var seq__13794 = cljs.core.seq(styles);
var chunk__13795 = null;
var count__13796 = (0);
var i__13797 = (0);
while(true){
if((i__13797 < count__13796)){
var vec__13824 = chunk__13795.cljs$core$IIndexed$_nth$arity$2(null,i__13797);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13824,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13824,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__14865 = seq__13794;
var G__14866 = chunk__13795;
var G__14867 = count__13796;
var G__14868 = (i__13797 + (1));
seq__13794 = G__14865;
chunk__13795 = G__14866;
count__13796 = G__14867;
i__13797 = G__14868;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__13794);
if(temp__5825__auto__){
var seq__13794__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__13794__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__13794__$1);
var G__14869 = cljs.core.chunk_rest(seq__13794__$1);
var G__14870 = c__5673__auto__;
var G__14871 = cljs.core.count(c__5673__auto__);
var G__14872 = (0);
seq__13794 = G__14869;
chunk__13795 = G__14870;
count__13796 = G__14871;
i__13797 = G__14872;
continue;
} else {
var vec__13833 = cljs.core.first(seq__13794__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13833,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13833,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__14873 = cljs.core.next(seq__13794__$1);
var G__14874 = null;
var G__14875 = (0);
var G__14876 = (0);
seq__13794 = G__14873;
chunk__13795 = G__14874;
count__13796 = G__14875;
i__13797 = G__14876;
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
var G__13844_14879 = key;
var G__13844_14880__$1 = (((G__13844_14879 instanceof cljs.core.Keyword))?G__13844_14879.fqn:null);
switch (G__13844_14880__$1) {
case "id":
(el.id = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(value)));

break;
case "class":
(el.className = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(value)));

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
var ks_14890 = cljs.core.name(key);
if(cljs.core.truth_((function (){var or__5142__auto__ = goog.string.startsWith(ks_14890,"data-");
if(cljs.core.truth_(or__5142__auto__)){
return or__5142__auto__;
} else {
return goog.string.startsWith(ks_14890,"aria-");
}
})())){
el.setAttribute(ks_14890,value);
} else {
(el[ks_14890] = value);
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
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(current)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(extra_class));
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
throw (""+"cant have id after class?"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(spec__$1));
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1)),fdot),clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);

}
}
}
}
});
shadow.dom.create_dom_node = (function shadow$dom$create_dom_node(tag_def,p__13859){
var map__13861 = p__13859;
var map__13861__$1 = cljs.core.__destructure_map(map__13861);
var props = map__13861__$1;
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__13861__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var tag_props = ({});
var vec__13864 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13864,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13864,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13864,(2),null);
if(cljs.core.truth_(tag_id)){
(tag_props["id"] = tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
(tag_props["class"] = shadow.dom.merge_class_string(class$,tag_classes));
} else {
}

var G__13868 = goog.dom.createDom(tag_name,tag_props);
shadow.dom.set_attrs(G__13868,cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996)));

return G__13868;
});
shadow.dom.append = (function shadow$dom$append(var_args){
var G__13874 = arguments.length;
switch (G__13874) {
case 1:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.append.cljs$core$IFn$_invoke$arity$1 = (function (node){
if(cljs.core.truth_(node)){
var temp__5825__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5825__auto__)){
var n = temp__5825__auto__;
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
var temp__5825__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5825__auto__)){
var n = temp__5825__auto__;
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

shadow.dom.destructure_node = (function shadow$dom$destructure_node(create_fn,p__13885){
var vec__13887 = p__13885;
var seq__13888 = cljs.core.seq(vec__13887);
var first__13889 = cljs.core.first(seq__13888);
var seq__13888__$1 = cljs.core.next(seq__13888);
var nn = first__13889;
var first__13889__$1 = cljs.core.first(seq__13888__$1);
var seq__13888__$2 = cljs.core.next(seq__13888__$1);
var np = first__13889__$1;
var nc = seq__13888__$2;
var node = vec__13887;
if((nn instanceof cljs.core.Keyword)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("invalid dom node",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"node","node",581201198),node], null));
}

if((((np == null)) && ((nc == null)))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__13893 = nn;
var G__13894 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__13893,G__13894) : create_fn.call(null,G__13893,G__13894));
})(),cljs.core.List.EMPTY], null);
} else {
if(cljs.core.map_QMARK_(np)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(nn,np) : create_fn.call(null,nn,np)),nc], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__13895 = nn;
var G__13896 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__13895,G__13896) : create_fn.call(null,G__13895,G__13896));
})(),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(nc,np)], null);

}
}
});
shadow.dom.make_dom_node = (function shadow$dom$make_dom_node(structure){
var vec__13904 = shadow.dom.destructure_node(shadow.dom.create_dom_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13904,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13904,(1),null);
var seq__13907_14925 = cljs.core.seq(node_children);
var chunk__13908_14926 = null;
var count__13909_14927 = (0);
var i__13910_14928 = (0);
while(true){
if((i__13910_14928 < count__13909_14927)){
var child_struct_14929 = chunk__13908_14926.cljs$core$IIndexed$_nth$arity$2(null,i__13910_14928);
var children_14930 = shadow.dom.dom_node(child_struct_14929);
if(cljs.core.seq_QMARK_(children_14930)){
var seq__13926_14931 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_14930));
var chunk__13928_14932 = null;
var count__13929_14933 = (0);
var i__13930_14934 = (0);
while(true){
if((i__13930_14934 < count__13929_14933)){
var child_14936 = chunk__13928_14932.cljs$core$IIndexed$_nth$arity$2(null,i__13930_14934);
if(cljs.core.truth_(child_14936)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_14936);


var G__14937 = seq__13926_14931;
var G__14938 = chunk__13928_14932;
var G__14939 = count__13929_14933;
var G__14940 = (i__13930_14934 + (1));
seq__13926_14931 = G__14937;
chunk__13928_14932 = G__14938;
count__13929_14933 = G__14939;
i__13930_14934 = G__14940;
continue;
} else {
var G__14941 = seq__13926_14931;
var G__14942 = chunk__13928_14932;
var G__14943 = count__13929_14933;
var G__14944 = (i__13930_14934 + (1));
seq__13926_14931 = G__14941;
chunk__13928_14932 = G__14942;
count__13929_14933 = G__14943;
i__13930_14934 = G__14944;
continue;
}
} else {
var temp__5825__auto___14947 = cljs.core.seq(seq__13926_14931);
if(temp__5825__auto___14947){
var seq__13926_14948__$1 = temp__5825__auto___14947;
if(cljs.core.chunked_seq_QMARK_(seq__13926_14948__$1)){
var c__5673__auto___14949 = cljs.core.chunk_first(seq__13926_14948__$1);
var G__14951 = cljs.core.chunk_rest(seq__13926_14948__$1);
var G__14952 = c__5673__auto___14949;
var G__14953 = cljs.core.count(c__5673__auto___14949);
var G__14954 = (0);
seq__13926_14931 = G__14951;
chunk__13928_14932 = G__14952;
count__13929_14933 = G__14953;
i__13930_14934 = G__14954;
continue;
} else {
var child_14957 = cljs.core.first(seq__13926_14948__$1);
if(cljs.core.truth_(child_14957)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_14957);


var G__14959 = cljs.core.next(seq__13926_14948__$1);
var G__14960 = null;
var G__14961 = (0);
var G__14962 = (0);
seq__13926_14931 = G__14959;
chunk__13928_14932 = G__14960;
count__13929_14933 = G__14961;
i__13930_14934 = G__14962;
continue;
} else {
var G__14963 = cljs.core.next(seq__13926_14948__$1);
var G__14964 = null;
var G__14965 = (0);
var G__14966 = (0);
seq__13926_14931 = G__14963;
chunk__13928_14932 = G__14964;
count__13929_14933 = G__14965;
i__13930_14934 = G__14966;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_14930);
}


var G__14968 = seq__13907_14925;
var G__14969 = chunk__13908_14926;
var G__14970 = count__13909_14927;
var G__14971 = (i__13910_14928 + (1));
seq__13907_14925 = G__14968;
chunk__13908_14926 = G__14969;
count__13909_14927 = G__14970;
i__13910_14928 = G__14971;
continue;
} else {
var temp__5825__auto___14972 = cljs.core.seq(seq__13907_14925);
if(temp__5825__auto___14972){
var seq__13907_14973__$1 = temp__5825__auto___14972;
if(cljs.core.chunked_seq_QMARK_(seq__13907_14973__$1)){
var c__5673__auto___14974 = cljs.core.chunk_first(seq__13907_14973__$1);
var G__14975 = cljs.core.chunk_rest(seq__13907_14973__$1);
var G__14976 = c__5673__auto___14974;
var G__14977 = cljs.core.count(c__5673__auto___14974);
var G__14978 = (0);
seq__13907_14925 = G__14975;
chunk__13908_14926 = G__14976;
count__13909_14927 = G__14977;
i__13910_14928 = G__14978;
continue;
} else {
var child_struct_14979 = cljs.core.first(seq__13907_14973__$1);
var children_14980 = shadow.dom.dom_node(child_struct_14979);
if(cljs.core.seq_QMARK_(children_14980)){
var seq__13933_14981 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_14980));
var chunk__13935_14982 = null;
var count__13936_14983 = (0);
var i__13937_14984 = (0);
while(true){
if((i__13937_14984 < count__13936_14983)){
var child_14989 = chunk__13935_14982.cljs$core$IIndexed$_nth$arity$2(null,i__13937_14984);
if(cljs.core.truth_(child_14989)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_14989);


var G__14990 = seq__13933_14981;
var G__14991 = chunk__13935_14982;
var G__14992 = count__13936_14983;
var G__14993 = (i__13937_14984 + (1));
seq__13933_14981 = G__14990;
chunk__13935_14982 = G__14991;
count__13936_14983 = G__14992;
i__13937_14984 = G__14993;
continue;
} else {
var G__14995 = seq__13933_14981;
var G__14996 = chunk__13935_14982;
var G__14997 = count__13936_14983;
var G__14998 = (i__13937_14984 + (1));
seq__13933_14981 = G__14995;
chunk__13935_14982 = G__14996;
count__13936_14983 = G__14997;
i__13937_14984 = G__14998;
continue;
}
} else {
var temp__5825__auto___14999__$1 = cljs.core.seq(seq__13933_14981);
if(temp__5825__auto___14999__$1){
var seq__13933_15000__$1 = temp__5825__auto___14999__$1;
if(cljs.core.chunked_seq_QMARK_(seq__13933_15000__$1)){
var c__5673__auto___15001 = cljs.core.chunk_first(seq__13933_15000__$1);
var G__15002 = cljs.core.chunk_rest(seq__13933_15000__$1);
var G__15003 = c__5673__auto___15001;
var G__15004 = cljs.core.count(c__5673__auto___15001);
var G__15005 = (0);
seq__13933_14981 = G__15002;
chunk__13935_14982 = G__15003;
count__13936_14983 = G__15004;
i__13937_14984 = G__15005;
continue;
} else {
var child_15006 = cljs.core.first(seq__13933_15000__$1);
if(cljs.core.truth_(child_15006)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_15006);


var G__15007 = cljs.core.next(seq__13933_15000__$1);
var G__15008 = null;
var G__15009 = (0);
var G__15010 = (0);
seq__13933_14981 = G__15007;
chunk__13935_14982 = G__15008;
count__13936_14983 = G__15009;
i__13937_14984 = G__15010;
continue;
} else {
var G__15011 = cljs.core.next(seq__13933_15000__$1);
var G__15012 = null;
var G__15013 = (0);
var G__15014 = (0);
seq__13933_14981 = G__15011;
chunk__13935_14982 = G__15012;
count__13936_14983 = G__15013;
i__13937_14984 = G__15014;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_14980);
}


var G__15015 = cljs.core.next(seq__13907_14973__$1);
var G__15016 = null;
var G__15017 = (0);
var G__15018 = (0);
seq__13907_14925 = G__15015;
chunk__13908_14926 = G__15016;
count__13909_14927 = G__15017;
i__13910_14928 = G__15018;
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
var seq__13945 = cljs.core.seq(node);
var chunk__13946 = null;
var count__13947 = (0);
var i__13948 = (0);
while(true){
if((i__13948 < count__13947)){
var n = chunk__13946.cljs$core$IIndexed$_nth$arity$2(null,i__13948);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null,n));


var G__15026 = seq__13945;
var G__15027 = chunk__13946;
var G__15028 = count__13947;
var G__15029 = (i__13948 + (1));
seq__13945 = G__15026;
chunk__13946 = G__15027;
count__13947 = G__15028;
i__13948 = G__15029;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__13945);
if(temp__5825__auto__){
var seq__13945__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__13945__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__13945__$1);
var G__15033 = cljs.core.chunk_rest(seq__13945__$1);
var G__15034 = c__5673__auto__;
var G__15035 = cljs.core.count(c__5673__auto__);
var G__15036 = (0);
seq__13945 = G__15033;
chunk__13946 = G__15034;
count__13947 = G__15035;
i__13948 = G__15036;
continue;
} else {
var n = cljs.core.first(seq__13945__$1);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null,n));


var G__15037 = cljs.core.next(seq__13945__$1);
var G__15038 = null;
var G__15039 = (0);
var G__15040 = (0);
seq__13945 = G__15037;
chunk__13946 = G__15038;
count__13947 = G__15039;
i__13948 = G__15040;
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
var G__13950 = arguments.length;
switch (G__13950) {
case 2:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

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
var G__13957 = arguments.length;
switch (G__13957) {
case 1:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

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
var G__13989 = arguments.length;
switch (G__13989) {
case 2:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$2 = (function (el,key){
return shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
}));

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$3 = (function (el,key,default$){
var or__5142__auto__ = shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
if(cljs.core.truth_(or__5142__auto__)){
return or__5142__auto__;
} else {
return default$;
}
}));

(shadow.dom.attr.cljs$lang$maxFixedArity = 3);

shadow.dom.del_attr = (function shadow$dom$del_attr(el,key){
return shadow.dom.dom_node(el).removeAttribute(cljs.core.name(key));
});
shadow.dom.data = (function shadow$dom$data(el,key){
return shadow.dom.dom_node(el).getAttribute((""+"data-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(key))));
});
shadow.dom.set_data = (function shadow$dom$set_data(el,key,value){
return shadow.dom.dom_node(el).setAttribute((""+"data-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(key))),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(value)));
});
shadow.dom.set_html = (function shadow$dom$set_html(node,text){
return (shadow.dom.dom_node(node).innerHTML = text);
});
shadow.dom.get_html = (function shadow$dom$get_html(node){
return shadow.dom.dom_node(node).innerHTML;
});
shadow.dom.fragment = (function shadow$dom$fragment(var_args){
var args__5882__auto__ = [];
var len__5876__auto___15070 = arguments.length;
var i__5877__auto___15071 = (0);
while(true){
if((i__5877__auto___15071 < len__5876__auto___15070)){
args__5882__auto__.push((arguments[i__5877__auto___15071]));

var G__15074 = (i__5877__auto___15071 + (1));
i__5877__auto___15071 = G__15074;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((0) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((0)),(0),null)):null);
return shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic(argseq__5883__auto__);
});

(shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic = (function (nodes){
var fragment = document.createDocumentFragment();
var seq__13999_15076 = cljs.core.seq(nodes);
var chunk__14000_15077 = null;
var count__14001_15078 = (0);
var i__14002_15079 = (0);
while(true){
if((i__14002_15079 < count__14001_15078)){
var node_15081 = chunk__14000_15077.cljs$core$IIndexed$_nth$arity$2(null,i__14002_15079);
fragment.appendChild(shadow.dom._to_dom(node_15081));


var G__15082 = seq__13999_15076;
var G__15083 = chunk__14000_15077;
var G__15084 = count__14001_15078;
var G__15085 = (i__14002_15079 + (1));
seq__13999_15076 = G__15082;
chunk__14000_15077 = G__15083;
count__14001_15078 = G__15084;
i__14002_15079 = G__15085;
continue;
} else {
var temp__5825__auto___15086 = cljs.core.seq(seq__13999_15076);
if(temp__5825__auto___15086){
var seq__13999_15090__$1 = temp__5825__auto___15086;
if(cljs.core.chunked_seq_QMARK_(seq__13999_15090__$1)){
var c__5673__auto___15091 = cljs.core.chunk_first(seq__13999_15090__$1);
var G__15092 = cljs.core.chunk_rest(seq__13999_15090__$1);
var G__15093 = c__5673__auto___15091;
var G__15094 = cljs.core.count(c__5673__auto___15091);
var G__15095 = (0);
seq__13999_15076 = G__15092;
chunk__14000_15077 = G__15093;
count__14001_15078 = G__15094;
i__14002_15079 = G__15095;
continue;
} else {
var node_15096 = cljs.core.first(seq__13999_15090__$1);
fragment.appendChild(shadow.dom._to_dom(node_15096));


var G__15097 = cljs.core.next(seq__13999_15090__$1);
var G__15098 = null;
var G__15099 = (0);
var G__15100 = (0);
seq__13999_15076 = G__15097;
chunk__14000_15077 = G__15098;
count__14001_15078 = G__15099;
i__14002_15079 = G__15100;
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
(shadow.dom.fragment.cljs$lang$applyTo = (function (seq13992){
var self__5862__auto__ = this;
return self__5862__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq13992));
}));

/**
 * given a html string, eval all <script> tags and return the html without the scripts
 * don't do this for everything, only content you trust.
 */
shadow.dom.eval_scripts = (function shadow$dom$eval_scripts(s){
var scripts = cljs.core.re_seq(/<script[^>]*?>(.+?)<\/script>/,s);
var seq__14004_15103 = cljs.core.seq(scripts);
var chunk__14005_15104 = null;
var count__14006_15105 = (0);
var i__14007_15106 = (0);
while(true){
if((i__14007_15106 < count__14006_15105)){
var vec__14018_15107 = chunk__14005_15104.cljs$core$IIndexed$_nth$arity$2(null,i__14007_15106);
var script_tag_15108 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14018_15107,(0),null);
var script_body_15109 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14018_15107,(1),null);
eval(script_body_15109);


var G__15110 = seq__14004_15103;
var G__15111 = chunk__14005_15104;
var G__15112 = count__14006_15105;
var G__15113 = (i__14007_15106 + (1));
seq__14004_15103 = G__15110;
chunk__14005_15104 = G__15111;
count__14006_15105 = G__15112;
i__14007_15106 = G__15113;
continue;
} else {
var temp__5825__auto___15114 = cljs.core.seq(seq__14004_15103);
if(temp__5825__auto___15114){
var seq__14004_15121__$1 = temp__5825__auto___15114;
if(cljs.core.chunked_seq_QMARK_(seq__14004_15121__$1)){
var c__5673__auto___15122 = cljs.core.chunk_first(seq__14004_15121__$1);
var G__15123 = cljs.core.chunk_rest(seq__14004_15121__$1);
var G__15124 = c__5673__auto___15122;
var G__15125 = cljs.core.count(c__5673__auto___15122);
var G__15126 = (0);
seq__14004_15103 = G__15123;
chunk__14005_15104 = G__15124;
count__14006_15105 = G__15125;
i__14007_15106 = G__15126;
continue;
} else {
var vec__14022_15128 = cljs.core.first(seq__14004_15121__$1);
var script_tag_15129 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14022_15128,(0),null);
var script_body_15130 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14022_15128,(1),null);
eval(script_body_15130);


var G__15132 = cljs.core.next(seq__14004_15121__$1);
var G__15133 = null;
var G__15134 = (0);
var G__15135 = (0);
seq__14004_15103 = G__15132;
chunk__14005_15104 = G__15133;
count__14006_15105 = G__15134;
i__14007_15106 = G__15135;
continue;
}
} else {
}
}
break;
}

return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (s__$1,p__14025){
var vec__14026 = p__14025;
var script_tag = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14026,(0),null);
var script_body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14026,(1),null);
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
var G__14039 = arguments.length;
switch (G__14039) {
case 2:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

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
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((value | 0))+"px");
});
shadow.dom.pct = (function shadow$dom$pct(value){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(value)+"%");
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
var seq__14040 = cljs.core.seq(style_keys);
var chunk__14041 = null;
var count__14042 = (0);
var i__14043 = (0);
while(true){
if((i__14043 < count__14042)){
var it = chunk__14041.cljs$core$IIndexed$_nth$arity$2(null,i__14043);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__15155 = seq__14040;
var G__15158 = chunk__14041;
var G__15159 = count__14042;
var G__15160 = (i__14043 + (1));
seq__14040 = G__15155;
chunk__14041 = G__15158;
count__14042 = G__15159;
i__14043 = G__15160;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__14040);
if(temp__5825__auto__){
var seq__14040__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__14040__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__14040__$1);
var G__15162 = cljs.core.chunk_rest(seq__14040__$1);
var G__15163 = c__5673__auto__;
var G__15164 = cljs.core.count(c__5673__auto__);
var G__15165 = (0);
seq__14040 = G__15162;
chunk__14041 = G__15163;
count__14042 = G__15164;
i__14043 = G__15165;
continue;
} else {
var it = cljs.core.first(seq__14040__$1);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__15166 = cljs.core.next(seq__14040__$1);
var G__15167 = null;
var G__15168 = (0);
var G__15169 = (0);
seq__14040 = G__15166;
chunk__14041 = G__15167;
count__14042 = G__15168;
i__14043 = G__15169;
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
(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5448__auto__,k__5449__auto__){
var self__ = this;
var this__5448__auto____$1 = this;
return this__5448__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5449__auto__,null);
}));

(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5450__auto__,k14050,else__5451__auto__){
var self__ = this;
var this__5450__auto____$1 = this;
var G__14056 = k14050;
var G__14056__$1 = (((G__14056 instanceof cljs.core.Keyword))?G__14056.fqn:null);
switch (G__14056__$1) {
case "x":
return self__.x;

break;
case "y":
return self__.y;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k14050,else__5451__auto__);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5468__auto__,f__5469__auto__,init__5470__auto__){
var self__ = this;
var this__5468__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5471__auto__,p__14061){
var vec__14064 = p__14061;
var k__5472__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14064,(0),null);
var v__5473__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14064,(1),null);
return (f__5469__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5469__auto__.cljs$core$IFn$_invoke$arity$3(ret__5471__auto__,k__5472__auto__,v__5473__auto__) : f__5469__auto__.call(null,ret__5471__auto__,k__5472__auto__,v__5473__auto__));
}),init__5470__auto__,this__5468__auto____$1);
}));

(shadow.dom.Coordinate.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5463__auto__,writer__5464__auto__,opts__5465__auto__){
var self__ = this;
var this__5463__auto____$1 = this;
var pr_pair__5466__auto__ = (function (keyval__5467__auto__){
return cljs.core.pr_sequential_writer(writer__5464__auto__,cljs.core.pr_writer,""," ","",opts__5465__auto__,keyval__5467__auto__);
});
return cljs.core.pr_sequential_writer(writer__5464__auto__,pr_pair__5466__auto__,"#shadow.dom.Coordinate{",", ","}",opts__5465__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"x","x",2099068185),self__.x],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"y","y",-1757859776),self__.y],null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__14049){
var self__ = this;
var G__14049__$1 = this;
return (new cljs.core.RecordIter((0),G__14049__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"x","x",2099068185),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5446__auto__){
var self__ = this;
var this__5446__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5443__auto__){
var self__ = this;
var this__5443__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5452__auto__){
var self__ = this;
var this__5452__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5444__auto__){
var self__ = this;
var this__5444__auto____$1 = this;
var h__5251__auto__ = self__.__hash;
if((!((h__5251__auto__ == null)))){
return h__5251__auto__;
} else {
var h__5251__auto____$1 = (function (coll__5445__auto__){
return (145542109 ^ cljs.core.hash_unordered_coll(coll__5445__auto__));
})(this__5444__auto____$1);
(self__.__hash = h__5251__auto____$1);

return h__5251__auto____$1;
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this14051,other14052){
var self__ = this;
var this14051__$1 = this;
return (((!((other14052 == null)))) && ((((this14051__$1.constructor === other14052.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this14051__$1.x,other14052.x)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this14051__$1.y,other14052.y)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this14051__$1.__extmap,other14052.__extmap)))))))));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5458__auto__,k__5459__auto__){
var self__ = this;
var this__5458__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"y","y",-1757859776),null,new cljs.core.Keyword(null,"x","x",2099068185),null], null), null),k__5459__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5458__auto____$1),self__.__meta),k__5459__auto__);
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5459__auto__)),null));
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5455__auto__,k14050){
var self__ = this;
var this__5455__auto____$1 = this;
var G__14097 = k14050;
var G__14097__$1 = (((G__14097 instanceof cljs.core.Keyword))?G__14097.fqn:null);
switch (G__14097__$1) {
case "x":
case "y":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k14050);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5456__auto__,k__5457__auto__,G__14049){
var self__ = this;
var this__5456__auto____$1 = this;
var pred__14107 = cljs.core.keyword_identical_QMARK_;
var expr__14108 = k__5457__auto__;
if(cljs.core.truth_((pred__14107.cljs$core$IFn$_invoke$arity$2 ? pred__14107.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"x","x",2099068185),expr__14108) : pred__14107.call(null,new cljs.core.Keyword(null,"x","x",2099068185),expr__14108)))){
return (new shadow.dom.Coordinate(G__14049,self__.y,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__14107.cljs$core$IFn$_invoke$arity$2 ? pred__14107.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"y","y",-1757859776),expr__14108) : pred__14107.call(null,new cljs.core.Keyword(null,"y","y",-1757859776),expr__14108)))){
return (new shadow.dom.Coordinate(self__.x,G__14049,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5457__auto__,G__14049),null));
}
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5461__auto__){
var self__ = this;
var this__5461__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"x","x",2099068185),self__.x,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"y","y",-1757859776),self__.y,null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5447__auto__,G__14049){
var self__ = this;
var this__5447__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,G__14049,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5453__auto__,entry__5454__auto__){
var self__ = this;
var this__5453__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5454__auto__)){
return this__5453__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5454__auto__,(0)),cljs.core._nth(entry__5454__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5453__auto____$1,entry__5454__auto__);
}
}));

(shadow.dom.Coordinate.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"x","x",-555367584,null),new cljs.core.Symbol(null,"y","y",-117328249,null)], null);
}));

(shadow.dom.Coordinate.cljs$lang$type = true);

(shadow.dom.Coordinate.cljs$lang$ctorPrSeq = (function (this__5494__auto__){
return (new cljs.core.List(null,"shadow.dom/Coordinate",null,(1),null));
}));

(shadow.dom.Coordinate.cljs$lang$ctorPrWriter = (function (this__5494__auto__,writer__5495__auto__){
return cljs.core._write(writer__5495__auto__,"shadow.dom/Coordinate");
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
shadow.dom.map__GT_Coordinate = (function shadow$dom$map__GT_Coordinate(G__14053){
var extmap__5490__auto__ = (function (){var G__14148 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__14053,new cljs.core.Keyword(null,"x","x",2099068185),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"y","y",-1757859776)], 0));
if(cljs.core.record_QMARK_(G__14053)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__14148);
} else {
return G__14148;
}
})();
return (new shadow.dom.Coordinate(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(G__14053),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(G__14053),null,cljs.core.not_empty(extmap__5490__auto__),null));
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
(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5448__auto__,k__5449__auto__){
var self__ = this;
var this__5448__auto____$1 = this;
return this__5448__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5449__auto__,null);
}));

(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5450__auto__,k14186,else__5451__auto__){
var self__ = this;
var this__5450__auto____$1 = this;
var G__14224 = k14186;
var G__14224__$1 = (((G__14224 instanceof cljs.core.Keyword))?G__14224.fqn:null);
switch (G__14224__$1) {
case "w":
return self__.w;

break;
case "h":
return self__.h;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k14186,else__5451__auto__);

}
}));

(shadow.dom.Size.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5468__auto__,f__5469__auto__,init__5470__auto__){
var self__ = this;
var this__5468__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5471__auto__,p__14236){
var vec__14237 = p__14236;
var k__5472__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14237,(0),null);
var v__5473__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14237,(1),null);
return (f__5469__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5469__auto__.cljs$core$IFn$_invoke$arity$3(ret__5471__auto__,k__5472__auto__,v__5473__auto__) : f__5469__auto__.call(null,ret__5471__auto__,k__5472__auto__,v__5473__auto__));
}),init__5470__auto__,this__5468__auto____$1);
}));

(shadow.dom.Size.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5463__auto__,writer__5464__auto__,opts__5465__auto__){
var self__ = this;
var this__5463__auto____$1 = this;
var pr_pair__5466__auto__ = (function (keyval__5467__auto__){
return cljs.core.pr_sequential_writer(writer__5464__auto__,cljs.core.pr_writer,""," ","",opts__5465__auto__,keyval__5467__auto__);
});
return cljs.core.pr_sequential_writer(writer__5464__auto__,pr_pair__5466__auto__,"#shadow.dom.Size{",", ","}",opts__5465__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"w","w",354169001),self__.w],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"h","h",1109658740),self__.h],null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__14185){
var self__ = this;
var G__14185__$1 = this;
return (new cljs.core.RecordIter((0),G__14185__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"w","w",354169001),new cljs.core.Keyword(null,"h","h",1109658740)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Size.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5446__auto__){
var self__ = this;
var this__5446__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Size.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5443__auto__){
var self__ = this;
var this__5443__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5452__auto__){
var self__ = this;
var this__5452__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5444__auto__){
var self__ = this;
var this__5444__auto____$1 = this;
var h__5251__auto__ = self__.__hash;
if((!((h__5251__auto__ == null)))){
return h__5251__auto__;
} else {
var h__5251__auto____$1 = (function (coll__5445__auto__){
return (-1228019642 ^ cljs.core.hash_unordered_coll(coll__5445__auto__));
})(this__5444__auto____$1);
(self__.__hash = h__5251__auto____$1);

return h__5251__auto____$1;
}
}));

(shadow.dom.Size.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this14187,other14188){
var self__ = this;
var this14187__$1 = this;
return (((!((other14188 == null)))) && ((((this14187__$1.constructor === other14188.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this14187__$1.w,other14188.w)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this14187__$1.h,other14188.h)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this14187__$1.__extmap,other14188.__extmap)))))))));
}));

(shadow.dom.Size.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5458__auto__,k__5459__auto__){
var self__ = this;
var this__5458__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),null,new cljs.core.Keyword(null,"h","h",1109658740),null], null), null),k__5459__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5458__auto____$1),self__.__meta),k__5459__auto__);
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5459__auto__)),null));
}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5455__auto__,k14186){
var self__ = this;
var this__5455__auto____$1 = this;
var G__14307 = k14186;
var G__14307__$1 = (((G__14307 instanceof cljs.core.Keyword))?G__14307.fqn:null);
switch (G__14307__$1) {
case "w":
case "h":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k14186);

}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5456__auto__,k__5457__auto__,G__14185){
var self__ = this;
var this__5456__auto____$1 = this;
var pred__14310 = cljs.core.keyword_identical_QMARK_;
var expr__14311 = k__5457__auto__;
if(cljs.core.truth_((pred__14310.cljs$core$IFn$_invoke$arity$2 ? pred__14310.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"w","w",354169001),expr__14311) : pred__14310.call(null,new cljs.core.Keyword(null,"w","w",354169001),expr__14311)))){
return (new shadow.dom.Size(G__14185,self__.h,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__14310.cljs$core$IFn$_invoke$arity$2 ? pred__14310.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"h","h",1109658740),expr__14311) : pred__14310.call(null,new cljs.core.Keyword(null,"h","h",1109658740),expr__14311)))){
return (new shadow.dom.Size(self__.w,G__14185,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5457__auto__,G__14185),null));
}
}
}));

(shadow.dom.Size.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5461__auto__){
var self__ = this;
var this__5461__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"w","w",354169001),self__.w,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"h","h",1109658740),self__.h,null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5447__auto__,G__14185){
var self__ = this;
var this__5447__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,G__14185,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5453__auto__,entry__5454__auto__){
var self__ = this;
var this__5453__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5454__auto__)){
return this__5453__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5454__auto__,(0)),cljs.core._nth(entry__5454__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5453__auto____$1,entry__5454__auto__);
}
}));

(shadow.dom.Size.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"w","w",1994700528,null),new cljs.core.Symbol(null,"h","h",-1544777029,null)], null);
}));

(shadow.dom.Size.cljs$lang$type = true);

(shadow.dom.Size.cljs$lang$ctorPrSeq = (function (this__5494__auto__){
return (new cljs.core.List(null,"shadow.dom/Size",null,(1),null));
}));

(shadow.dom.Size.cljs$lang$ctorPrWriter = (function (this__5494__auto__,writer__5495__auto__){
return cljs.core._write(writer__5495__auto__,"shadow.dom/Size");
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
shadow.dom.map__GT_Size = (function shadow$dom$map__GT_Size(G__14196){
var extmap__5490__auto__ = (function (){var G__14354 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__14196,new cljs.core.Keyword(null,"w","w",354169001),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"h","h",1109658740)], 0));
if(cljs.core.record_QMARK_(G__14196)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__14354);
} else {
return G__14354;
}
})();
return (new shadow.dom.Size(new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(G__14196),new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(G__14196),null,cljs.core.not_empty(extmap__5490__auto__),null));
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
var a__5738__auto__ = opts;
var l__5739__auto__ = a__5738__auto__.length;
var i = (0);
var ret = cljs.core.PersistentVector.EMPTY;
while(true){
if((i < l__5739__auto__)){
var G__15253 = (i + (1));
var G__15254 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,(opts[i]["value"]));
i = G__15253;
ret = G__15254;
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
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path)+"?"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2("&",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__14424){
var vec__14429 = p__14424;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14429,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14429,(1),null);
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(k))+"="+cljs.core.str.cljs$core$IFn$_invoke$arity$1(encodeURIComponent((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)))));
}),query_params))));
}
});
shadow.dom.redirect = (function shadow$dom$redirect(var_args){
var G__14454 = arguments.length;
switch (G__14454) {
case 1:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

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
var temp__5823__auto__ = shadow.dom.dom_node(ref).firstChild;
if(cljs.core.truth_(temp__5823__auto__)){
var child = temp__5823__auto__;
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
var G__15281 = ps;
var G__15282 = (i + (1));
el__$1 = G__15281;
i = G__15282;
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
var vec__14507 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14507,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14507,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14507,(2),null);
var el = document.createElementNS("http://www.w3.org/2000/svg",tag_name);
if(cljs.core.truth_(tag_id)){
el.setAttribute("id",tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
el.setAttribute("class",shadow.dom.merge_class_string(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props),tag_classes));
} else {
}

var seq__14515_15291 = cljs.core.seq(props);
var chunk__14517_15292 = null;
var count__14518_15293 = (0);
var i__14519_15295 = (0);
while(true){
if((i__14519_15295 < count__14518_15293)){
var vec__14563_15296 = chunk__14517_15292.cljs$core$IIndexed$_nth$arity$2(null,i__14519_15295);
var k_15297 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14563_15296,(0),null);
var v_15298 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14563_15296,(1),null);
el.setAttributeNS((function (){var temp__5825__auto__ = cljs.core.namespace(k_15297);
if(cljs.core.truth_(temp__5825__auto__)){
var ns = temp__5825__auto__;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_15297),v_15298);


var G__15300 = seq__14515_15291;
var G__15301 = chunk__14517_15292;
var G__15302 = count__14518_15293;
var G__15303 = (i__14519_15295 + (1));
seq__14515_15291 = G__15300;
chunk__14517_15292 = G__15301;
count__14518_15293 = G__15302;
i__14519_15295 = G__15303;
continue;
} else {
var temp__5825__auto___15304 = cljs.core.seq(seq__14515_15291);
if(temp__5825__auto___15304){
var seq__14515_15305__$1 = temp__5825__auto___15304;
if(cljs.core.chunked_seq_QMARK_(seq__14515_15305__$1)){
var c__5673__auto___15306 = cljs.core.chunk_first(seq__14515_15305__$1);
var G__15307 = cljs.core.chunk_rest(seq__14515_15305__$1);
var G__15308 = c__5673__auto___15306;
var G__15309 = cljs.core.count(c__5673__auto___15306);
var G__15310 = (0);
seq__14515_15291 = G__15307;
chunk__14517_15292 = G__15308;
count__14518_15293 = G__15309;
i__14519_15295 = G__15310;
continue;
} else {
var vec__14576_15311 = cljs.core.first(seq__14515_15305__$1);
var k_15312 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14576_15311,(0),null);
var v_15313 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14576_15311,(1),null);
el.setAttributeNS((function (){var temp__5825__auto____$1 = cljs.core.namespace(k_15312);
if(cljs.core.truth_(temp__5825__auto____$1)){
var ns = temp__5825__auto____$1;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_15312),v_15313);


var G__15320 = cljs.core.next(seq__14515_15305__$1);
var G__15321 = null;
var G__15322 = (0);
var G__15323 = (0);
seq__14515_15291 = G__15320;
chunk__14517_15292 = G__15321;
count__14518_15293 = G__15322;
i__14519_15295 = G__15323;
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
var vec__14594 = shadow.dom.destructure_node(shadow.dom.create_svg_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14594,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14594,(1),null);
var seq__14598_15331 = cljs.core.seq(node_children);
var chunk__14601_15332 = null;
var count__14602_15333 = (0);
var i__14603_15334 = (0);
while(true){
if((i__14603_15334 < count__14602_15333)){
var child_struct_15335 = chunk__14601_15332.cljs$core$IIndexed$_nth$arity$2(null,i__14603_15334);
if((!((child_struct_15335 == null)))){
if(typeof child_struct_15335 === 'string'){
var text_15336 = (node["textContent"]);
(node["textContent"] = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_15336)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(child_struct_15335)));
} else {
var children_15337 = shadow.dom.svg_node(child_struct_15335);
if(cljs.core.seq_QMARK_(children_15337)){
var seq__14643_15338 = cljs.core.seq(children_15337);
var chunk__14645_15339 = null;
var count__14646_15340 = (0);
var i__14647_15341 = (0);
while(true){
if((i__14647_15341 < count__14646_15340)){
var child_15342 = chunk__14645_15339.cljs$core$IIndexed$_nth$arity$2(null,i__14647_15341);
if(cljs.core.truth_(child_15342)){
node.appendChild(child_15342);


var G__15343 = seq__14643_15338;
var G__15344 = chunk__14645_15339;
var G__15345 = count__14646_15340;
var G__15346 = (i__14647_15341 + (1));
seq__14643_15338 = G__15343;
chunk__14645_15339 = G__15344;
count__14646_15340 = G__15345;
i__14647_15341 = G__15346;
continue;
} else {
var G__15347 = seq__14643_15338;
var G__15348 = chunk__14645_15339;
var G__15349 = count__14646_15340;
var G__15350 = (i__14647_15341 + (1));
seq__14643_15338 = G__15347;
chunk__14645_15339 = G__15348;
count__14646_15340 = G__15349;
i__14647_15341 = G__15350;
continue;
}
} else {
var temp__5825__auto___15351 = cljs.core.seq(seq__14643_15338);
if(temp__5825__auto___15351){
var seq__14643_15352__$1 = temp__5825__auto___15351;
if(cljs.core.chunked_seq_QMARK_(seq__14643_15352__$1)){
var c__5673__auto___15353 = cljs.core.chunk_first(seq__14643_15352__$1);
var G__15354 = cljs.core.chunk_rest(seq__14643_15352__$1);
var G__15355 = c__5673__auto___15353;
var G__15356 = cljs.core.count(c__5673__auto___15353);
var G__15357 = (0);
seq__14643_15338 = G__15354;
chunk__14645_15339 = G__15355;
count__14646_15340 = G__15356;
i__14647_15341 = G__15357;
continue;
} else {
var child_15358 = cljs.core.first(seq__14643_15352__$1);
if(cljs.core.truth_(child_15358)){
node.appendChild(child_15358);


var G__15359 = cljs.core.next(seq__14643_15352__$1);
var G__15360 = null;
var G__15361 = (0);
var G__15362 = (0);
seq__14643_15338 = G__15359;
chunk__14645_15339 = G__15360;
count__14646_15340 = G__15361;
i__14647_15341 = G__15362;
continue;
} else {
var G__15364 = cljs.core.next(seq__14643_15352__$1);
var G__15365 = null;
var G__15366 = (0);
var G__15367 = (0);
seq__14643_15338 = G__15364;
chunk__14645_15339 = G__15365;
count__14646_15340 = G__15366;
i__14647_15341 = G__15367;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_15337);
}
}


var G__15368 = seq__14598_15331;
var G__15369 = chunk__14601_15332;
var G__15370 = count__14602_15333;
var G__15371 = (i__14603_15334 + (1));
seq__14598_15331 = G__15368;
chunk__14601_15332 = G__15369;
count__14602_15333 = G__15370;
i__14603_15334 = G__15371;
continue;
} else {
var G__15372 = seq__14598_15331;
var G__15373 = chunk__14601_15332;
var G__15374 = count__14602_15333;
var G__15375 = (i__14603_15334 + (1));
seq__14598_15331 = G__15372;
chunk__14601_15332 = G__15373;
count__14602_15333 = G__15374;
i__14603_15334 = G__15375;
continue;
}
} else {
var temp__5825__auto___15376 = cljs.core.seq(seq__14598_15331);
if(temp__5825__auto___15376){
var seq__14598_15377__$1 = temp__5825__auto___15376;
if(cljs.core.chunked_seq_QMARK_(seq__14598_15377__$1)){
var c__5673__auto___15379 = cljs.core.chunk_first(seq__14598_15377__$1);
var G__15380 = cljs.core.chunk_rest(seq__14598_15377__$1);
var G__15381 = c__5673__auto___15379;
var G__15382 = cljs.core.count(c__5673__auto___15379);
var G__15383 = (0);
seq__14598_15331 = G__15380;
chunk__14601_15332 = G__15381;
count__14602_15333 = G__15382;
i__14603_15334 = G__15383;
continue;
} else {
var child_struct_15384 = cljs.core.first(seq__14598_15377__$1);
if((!((child_struct_15384 == null)))){
if(typeof child_struct_15384 === 'string'){
var text_15385 = (node["textContent"]);
(node["textContent"] = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_15385)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(child_struct_15384)));
} else {
var children_15391 = shadow.dom.svg_node(child_struct_15384);
if(cljs.core.seq_QMARK_(children_15391)){
var seq__14669_15392 = cljs.core.seq(children_15391);
var chunk__14671_15393 = null;
var count__14672_15394 = (0);
var i__14673_15395 = (0);
while(true){
if((i__14673_15395 < count__14672_15394)){
var child_15396 = chunk__14671_15393.cljs$core$IIndexed$_nth$arity$2(null,i__14673_15395);
if(cljs.core.truth_(child_15396)){
node.appendChild(child_15396);


var G__15398 = seq__14669_15392;
var G__15399 = chunk__14671_15393;
var G__15400 = count__14672_15394;
var G__15401 = (i__14673_15395 + (1));
seq__14669_15392 = G__15398;
chunk__14671_15393 = G__15399;
count__14672_15394 = G__15400;
i__14673_15395 = G__15401;
continue;
} else {
var G__15402 = seq__14669_15392;
var G__15403 = chunk__14671_15393;
var G__15404 = count__14672_15394;
var G__15405 = (i__14673_15395 + (1));
seq__14669_15392 = G__15402;
chunk__14671_15393 = G__15403;
count__14672_15394 = G__15404;
i__14673_15395 = G__15405;
continue;
}
} else {
var temp__5825__auto___15412__$1 = cljs.core.seq(seq__14669_15392);
if(temp__5825__auto___15412__$1){
var seq__14669_15413__$1 = temp__5825__auto___15412__$1;
if(cljs.core.chunked_seq_QMARK_(seq__14669_15413__$1)){
var c__5673__auto___15415 = cljs.core.chunk_first(seq__14669_15413__$1);
var G__15416 = cljs.core.chunk_rest(seq__14669_15413__$1);
var G__15417 = c__5673__auto___15415;
var G__15418 = cljs.core.count(c__5673__auto___15415);
var G__15419 = (0);
seq__14669_15392 = G__15416;
chunk__14671_15393 = G__15417;
count__14672_15394 = G__15418;
i__14673_15395 = G__15419;
continue;
} else {
var child_15420 = cljs.core.first(seq__14669_15413__$1);
if(cljs.core.truth_(child_15420)){
node.appendChild(child_15420);


var G__15421 = cljs.core.next(seq__14669_15413__$1);
var G__15422 = null;
var G__15423 = (0);
var G__15424 = (0);
seq__14669_15392 = G__15421;
chunk__14671_15393 = G__15422;
count__14672_15394 = G__15423;
i__14673_15395 = G__15424;
continue;
} else {
var G__15425 = cljs.core.next(seq__14669_15413__$1);
var G__15426 = null;
var G__15427 = (0);
var G__15428 = (0);
seq__14669_15392 = G__15425;
chunk__14671_15393 = G__15426;
count__14672_15394 = G__15427;
i__14673_15395 = G__15428;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_15391);
}
}


var G__15431 = cljs.core.next(seq__14598_15377__$1);
var G__15432 = null;
var G__15433 = (0);
var G__15434 = (0);
seq__14598_15331 = G__15431;
chunk__14601_15332 = G__15432;
count__14602_15333 = G__15433;
i__14603_15334 = G__15434;
continue;
} else {
var G__15435 = cljs.core.next(seq__14598_15377__$1);
var G__15436 = null;
var G__15437 = (0);
var G__15438 = (0);
seq__14598_15331 = G__15435;
chunk__14601_15332 = G__15436;
count__14602_15333 = G__15437;
i__14603_15334 = G__15438;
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
var args__5882__auto__ = [];
var len__5876__auto___15443 = arguments.length;
var i__5877__auto___15444 = (0);
while(true){
if((i__5877__auto___15444 < len__5876__auto___15443)){
args__5882__auto__.push((arguments[i__5877__auto___15444]));

var G__15447 = (i__5877__auto___15444 + (1));
i__5877__auto___15444 = G__15447;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((1) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((1)),(0),null)):null);
return shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5883__auto__);
});

(shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic = (function (attrs,children){
return shadow.dom._to_svg(cljs.core.vec(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"svg","svg",856789142),attrs], null),children)));
}));

(shadow.dom.svg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.dom.svg.cljs$lang$applyTo = (function (seq14707){
var G__14708 = cljs.core.first(seq14707);
var seq14707__$1 = cljs.core.next(seq14707);
var self__5861__auto__ = this;
return self__5861__auto__.cljs$core$IFn$_invoke$arity$variadic(G__14708,seq14707__$1);
}));


//# sourceMappingURL=shadow.dom.js.map
