goog.provide('reagent.debug');
reagent.debug.has_console = (typeof console !== 'undefined');
reagent.debug.tracking = false;
if((typeof reagent !== 'undefined') && (typeof reagent.debug !== 'undefined') && (typeof reagent.debug.warnings !== 'undefined')){
} else {
reagent.debug.warnings = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
if((typeof reagent !== 'undefined') && (typeof reagent.debug !== 'undefined') && (typeof reagent.debug.track_console !== 'undefined')){
} else {
reagent.debug.track_console = (function (){var o = ({});
(o.warn = (function() { 
var G__20462__delegate = function (args){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(reagent.debug.warnings,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"warn","warn",-436710552)], null),cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,args)], 0));
};
var G__20462 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__20463__i = 0, G__20463__a = new Array(arguments.length -  0);
while (G__20463__i < G__20463__a.length) {G__20463__a[G__20463__i] = arguments[G__20463__i + 0]; ++G__20463__i;}
  args = new cljs.core.IndexedSeq(G__20463__a,0,null);
} 
return G__20462__delegate.call(this,args);};
G__20462.cljs$lang$maxFixedArity = 0;
G__20462.cljs$lang$applyTo = (function (arglist__20464){
var args = cljs.core.seq(arglist__20464);
return G__20462__delegate(args);
});
G__20462.cljs$core$IFn$_invoke$arity$variadic = G__20462__delegate;
return G__20462;
})()
);

(o.error = (function() { 
var G__20466__delegate = function (args){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(reagent.debug.warnings,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"error","error",-978969032)], null),cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,args)], 0));
};
var G__20466 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__20469__i = 0, G__20469__a = new Array(arguments.length -  0);
while (G__20469__i < G__20469__a.length) {G__20469__a[G__20469__i] = arguments[G__20469__i + 0]; ++G__20469__i;}
  args = new cljs.core.IndexedSeq(G__20469__a,0,null);
} 
return G__20466__delegate.call(this,args);};
G__20466.cljs$lang$maxFixedArity = 0;
G__20466.cljs$lang$applyTo = (function (arglist__20471){
var args = cljs.core.seq(arglist__20471);
return G__20466__delegate(args);
});
G__20466.cljs$core$IFn$_invoke$arity$variadic = G__20466__delegate;
return G__20466;
})()
);

return o;
})();
}
reagent.debug.track_warnings = (function reagent$debug$track_warnings(f){
(reagent.debug.tracking = true);

cljs.core.reset_BANG_(reagent.debug.warnings,null);

(f.cljs$core$IFn$_invoke$arity$0 ? f.cljs$core$IFn$_invoke$arity$0() : f.call(null));

var warns = cljs.core.deref(reagent.debug.warnings);
cljs.core.reset_BANG_(reagent.debug.warnings,null);

(reagent.debug.tracking = false);

return warns;
});

//# sourceMappingURL=reagent.debug.js.map
