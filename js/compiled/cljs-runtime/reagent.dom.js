goog.provide('reagent.dom');
var module$node_modules$react_dom$index=shadow.js.require("module$node_modules$react_dom$index", {});
if((typeof reagent !== 'undefined') && (typeof reagent.dom !== 'undefined') && (typeof reagent.dom.roots !== 'undefined')){
} else {
reagent.dom.roots = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
}
reagent.dom.unmount_comp = (function reagent$dom$unmount_comp(container){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(reagent.dom.roots,cljs.core.dissoc,container);

return module$node_modules$react_dom$index.unmountComponentAtNode(container);
});
reagent.dom.render_comp = (function reagent$dom$render_comp(comp,container,callback){
var _STAR_always_update_STAR__orig_val__22818 = reagent.impl.util._STAR_always_update_STAR_;
var _STAR_always_update_STAR__temp_val__22819 = true;
(reagent.impl.util._STAR_always_update_STAR_ = _STAR_always_update_STAR__temp_val__22819);

try{return module$node_modules$react_dom$index.render((comp.cljs$core$IFn$_invoke$arity$0 ? comp.cljs$core$IFn$_invoke$arity$0() : comp.call(null)),container,(function (){
var _STAR_always_update_STAR__orig_val__22822 = reagent.impl.util._STAR_always_update_STAR_;
var _STAR_always_update_STAR__temp_val__22823 = false;
(reagent.impl.util._STAR_always_update_STAR_ = _STAR_always_update_STAR__temp_val__22823);

try{cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(reagent.dom.roots,cljs.core.assoc,container,comp);

reagent.impl.batching.flush_after_render();

if((!((callback == null)))){
return (callback.cljs$core$IFn$_invoke$arity$0 ? callback.cljs$core$IFn$_invoke$arity$0() : callback.call(null));
} else {
return null;
}
}finally {(reagent.impl.util._STAR_always_update_STAR_ = _STAR_always_update_STAR__orig_val__22822);
}}));
}finally {(reagent.impl.util._STAR_always_update_STAR_ = _STAR_always_update_STAR__orig_val__22818);
}});
reagent.dom.re_render_component = (function reagent$dom$re_render_component(comp,container){
return reagent.dom.render_comp(comp,container,null);
});
/**
 * Render a Reagent component into the DOM. The first argument may be
 *   either a vector (using Reagent's Hiccup syntax), or a React element.
 *   The second argument should be a DOM node.
 * 
 *   Optionally takes a callback that is called when the component is in place.
 * 
 *   Returns the mounted component instance.
 */
reagent.dom.render = (function reagent$dom$render(var_args){
var G__22841 = arguments.length;
switch (G__22841) {
case 2:
return reagent.dom.render.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return reagent.dom.render.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(reagent.dom.render.cljs$core$IFn$_invoke$arity$2 = (function (comp,container){
return reagent.dom.render.cljs$core$IFn$_invoke$arity$3(comp,container,reagent.impl.template.default_compiler);
}));

(reagent.dom.render.cljs$core$IFn$_invoke$arity$3 = (function (comp,container,callback_or_compiler){
reagent.ratom.flush_BANG_();

var vec__22851 = ((cljs.core.fn_QMARK_(callback_or_compiler))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [reagent.impl.template.default_compiler,callback_or_compiler], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [callback_or_compiler,new cljs.core.Keyword(null,"callback","callback",-705136228).cljs$core$IFn$_invoke$arity$1(callback_or_compiler)], null));
var compiler = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22851,(0),null);
var callback = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22851,(1),null);
var f = (function (){
return reagent.impl.protocols.as_element(compiler,((cljs.core.fn_QMARK_(comp))?(comp.cljs$core$IFn$_invoke$arity$0 ? comp.cljs$core$IFn$_invoke$arity$0() : comp.call(null)):comp));
});
return reagent.dom.render_comp(f,container,callback);
}));

(reagent.dom.render.cljs$lang$maxFixedArity = 3);

/**
 * Remove a component from the given DOM node.
 */
reagent.dom.unmount_component_at_node = (function reagent$dom$unmount_component_at_node(container){
return reagent.dom.unmount_comp(container);
});
/**
 * Returns the root DOM node of a mounted component.
 */
reagent.dom.dom_node = (function reagent$dom$dom_node(this$){
return module$node_modules$react_dom$index.findDOMNode(this$);
});
/**
 * Force re-rendering of all mounted Reagent components. This is
 *   probably only useful in a development environment, when you want to
 *   update components in response to some dynamic changes to code.
 * 
 *   Note that force-update-all may not update root components. This
 *   happens if a component 'foo' is mounted with `(render [foo])` (since
 *   functions are passed by value, and not by reference, in
 *   ClojureScript). To get around this you'll have to introduce a layer
 *   of indirection, for example by using `(render [#'foo])` instead.
 */
reagent.dom.force_update_all = (function reagent$dom$force_update_all(){
reagent.ratom.flush_BANG_();

var seq__22868_22916 = cljs.core.seq(cljs.core.deref(reagent.dom.roots));
var chunk__22869_22917 = null;
var count__22870_22918 = (0);
var i__22871_22919 = (0);
while(true){
if((i__22871_22919 < count__22870_22918)){
var vec__22892_22920 = chunk__22869_22917.cljs$core$IIndexed$_nth$arity$2(null,i__22871_22919);
var container_22921 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22892_22920,(0),null);
var comp_22922 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22892_22920,(1),null);
reagent.dom.re_render_component(comp_22922,container_22921);


var G__22923 = seq__22868_22916;
var G__22924 = chunk__22869_22917;
var G__22925 = count__22870_22918;
var G__22926 = (i__22871_22919 + (1));
seq__22868_22916 = G__22923;
chunk__22869_22917 = G__22924;
count__22870_22918 = G__22925;
i__22871_22919 = G__22926;
continue;
} else {
var temp__5825__auto___22927 = cljs.core.seq(seq__22868_22916);
if(temp__5825__auto___22927){
var seq__22868_22928__$1 = temp__5825__auto___22927;
if(cljs.core.chunked_seq_QMARK_(seq__22868_22928__$1)){
var c__5673__auto___22933 = cljs.core.chunk_first(seq__22868_22928__$1);
var G__22934 = cljs.core.chunk_rest(seq__22868_22928__$1);
var G__22935 = c__5673__auto___22933;
var G__22936 = cljs.core.count(c__5673__auto___22933);
var G__22937 = (0);
seq__22868_22916 = G__22934;
chunk__22869_22917 = G__22935;
count__22870_22918 = G__22936;
i__22871_22919 = G__22937;
continue;
} else {
var vec__22900_22938 = cljs.core.first(seq__22868_22928__$1);
var container_22939 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22900_22938,(0),null);
var comp_22940 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22900_22938,(1),null);
reagent.dom.re_render_component(comp_22940,container_22939);


var G__22941 = cljs.core.next(seq__22868_22928__$1);
var G__22942 = null;
var G__22943 = (0);
var G__22944 = (0);
seq__22868_22916 = G__22941;
chunk__22869_22917 = G__22942;
count__22870_22918 = G__22943;
i__22871_22919 = G__22944;
continue;
}
} else {
}
}
break;
}

return reagent.impl.batching.flush_after_render();
});

//# sourceMappingURL=reagent.dom.js.map
