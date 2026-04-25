goog.provide('cljs.repl');
cljs.repl.print_doc = (function cljs$repl$print_doc(p__14806){
var map__14807 = p__14806;
var map__14807__$1 = cljs.core.__destructure_map(map__14807);
var m = map__14807__$1;
var n = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14807__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var nm = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14807__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["-------------------------"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var or__5045__auto__ = new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5045__auto__)){
return or__5045__auto__;
} else {
return [(function (){var temp__5804__auto__ = new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(temp__5804__auto__)){
var ns = temp__5804__auto__;
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns),"/"].join('');
} else {
return null;
}
})(),cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))].join('');
}
})()], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Protocol"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m))){
var seq__14812_15028 = cljs.core.seq(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m));
var chunk__14813_15029 = null;
var count__14814_15030 = (0);
var i__14815_15031 = (0);
while(true){
if((i__14815_15031 < count__14814_15030)){
var f_15032 = chunk__14813_15029.cljs$core$IIndexed$_nth$arity$2(null,i__14815_15031);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_15032], 0));


var G__15033 = seq__14812_15028;
var G__15034 = chunk__14813_15029;
var G__15035 = count__14814_15030;
var G__15036 = (i__14815_15031 + (1));
seq__14812_15028 = G__15033;
chunk__14813_15029 = G__15034;
count__14814_15030 = G__15035;
i__14815_15031 = G__15036;
continue;
} else {
var temp__5804__auto___15037 = cljs.core.seq(seq__14812_15028);
if(temp__5804__auto___15037){
var seq__14812_15038__$1 = temp__5804__auto___15037;
if(cljs.core.chunked_seq_QMARK_(seq__14812_15038__$1)){
var c__5568__auto___15039 = cljs.core.chunk_first(seq__14812_15038__$1);
var G__15040 = cljs.core.chunk_rest(seq__14812_15038__$1);
var G__15041 = c__5568__auto___15039;
var G__15042 = cljs.core.count(c__5568__auto___15039);
var G__15043 = (0);
seq__14812_15028 = G__15040;
chunk__14813_15029 = G__15041;
count__14814_15030 = G__15042;
i__14815_15031 = G__15043;
continue;
} else {
var f_15044 = cljs.core.first(seq__14812_15038__$1);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_15044], 0));


var G__15045 = cljs.core.next(seq__14812_15038__$1);
var G__15046 = null;
var G__15047 = (0);
var G__15048 = (0);
seq__14812_15028 = G__15045;
chunk__14813_15029 = G__15046;
count__14814_15030 = G__15047;
i__14815_15031 = G__15048;
continue;
}
} else {
}
}
break;
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m))){
var arglists_15049 = new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_((function (){var or__5045__auto__ = new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5045__auto__)){
return or__5045__auto__;
} else {
return new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m);
}
})())){
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([arglists_15049], 0));
} else {
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"quote","quote",1377916282,null),cljs.core.first(arglists_15049)))?cljs.core.second(arglists_15049):arglists_15049)], 0));
}
} else {
}
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"special-form","special-form",-1326536374).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Special Form"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.contains_QMARK_(m,new cljs.core.Keyword(null,"url","url",276297046))){
if(cljs.core.truth_(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))){
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n  Please see http://clojure.org/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))].join('')], 0));
} else {
return null;
}
} else {
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n  Please see http://clojure.org/special_forms#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))].join('')], 0));
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Macro"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["REPL Special Function"], 0));
} else {
}

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
var seq__14845_15053 = cljs.core.seq(new cljs.core.Keyword(null,"methods","methods",453930866).cljs$core$IFn$_invoke$arity$1(m));
var chunk__14846_15054 = null;
var count__14847_15055 = (0);
var i__14848_15056 = (0);
while(true){
if((i__14848_15056 < count__14847_15055)){
var vec__14929_15057 = chunk__14846_15054.cljs$core$IIndexed$_nth$arity$2(null,i__14848_15056);
var name_15058 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14929_15057,(0),null);
var map__14932_15059 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14929_15057,(1),null);
var map__14932_15060__$1 = cljs.core.__destructure_map(map__14932_15059);
var doc_15061 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14932_15060__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_15062 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14932_15060__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_15058], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_15062], 0));

if(cljs.core.truth_(doc_15061)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_15061], 0));
} else {
}


var G__15063 = seq__14845_15053;
var G__15064 = chunk__14846_15054;
var G__15065 = count__14847_15055;
var G__15066 = (i__14848_15056 + (1));
seq__14845_15053 = G__15063;
chunk__14846_15054 = G__15064;
count__14847_15055 = G__15065;
i__14848_15056 = G__15066;
continue;
} else {
var temp__5804__auto___15067 = cljs.core.seq(seq__14845_15053);
if(temp__5804__auto___15067){
var seq__14845_15068__$1 = temp__5804__auto___15067;
if(cljs.core.chunked_seq_QMARK_(seq__14845_15068__$1)){
var c__5568__auto___15069 = cljs.core.chunk_first(seq__14845_15068__$1);
var G__15070 = cljs.core.chunk_rest(seq__14845_15068__$1);
var G__15071 = c__5568__auto___15069;
var G__15072 = cljs.core.count(c__5568__auto___15069);
var G__15073 = (0);
seq__14845_15053 = G__15070;
chunk__14846_15054 = G__15071;
count__14847_15055 = G__15072;
i__14848_15056 = G__15073;
continue;
} else {
var vec__14934_15074 = cljs.core.first(seq__14845_15068__$1);
var name_15075 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14934_15074,(0),null);
var map__14937_15076 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14934_15074,(1),null);
var map__14937_15077__$1 = cljs.core.__destructure_map(map__14937_15076);
var doc_15078 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14937_15077__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_15079 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14937_15077__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_15075], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_15079], 0));

if(cljs.core.truth_(doc_15078)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_15078], 0));
} else {
}


var G__15080 = cljs.core.next(seq__14845_15068__$1);
var G__15081 = null;
var G__15082 = (0);
var G__15083 = (0);
seq__14845_15053 = G__15080;
chunk__14846_15054 = G__15081;
count__14847_15055 = G__15082;
i__14848_15056 = G__15083;
continue;
}
} else {
}
}
break;
}
} else {
}

if(cljs.core.truth_(n)){
var temp__5804__auto__ = cljs.spec.alpha.get_spec(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.ns_name(n)),cljs.core.name(nm)));
if(cljs.core.truth_(temp__5804__auto__)){
var fnspec = temp__5804__auto__;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));

var seq__14939 = cljs.core.seq(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"args","args",1315556576),new cljs.core.Keyword(null,"ret","ret",-468222814),new cljs.core.Keyword(null,"fn","fn",-1175266204)], null));
var chunk__14940 = null;
var count__14941 = (0);
var i__14942 = (0);
while(true){
if((i__14942 < count__14941)){
var role = chunk__14940.cljs$core$IIndexed$_nth$arity$2(null,i__14942);
var temp__5804__auto___15085__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5804__auto___15085__$1)){
var spec_15086 = temp__5804__auto___15085__$1;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n ",cljs.core.name(role),":"].join(''),cljs.spec.alpha.describe(spec_15086)], 0));
} else {
}


var G__15087 = seq__14939;
var G__15088 = chunk__14940;
var G__15089 = count__14941;
var G__15090 = (i__14942 + (1));
seq__14939 = G__15087;
chunk__14940 = G__15088;
count__14941 = G__15089;
i__14942 = G__15090;
continue;
} else {
var temp__5804__auto____$1 = cljs.core.seq(seq__14939);
if(temp__5804__auto____$1){
var seq__14939__$1 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(seq__14939__$1)){
var c__5568__auto__ = cljs.core.chunk_first(seq__14939__$1);
var G__15091 = cljs.core.chunk_rest(seq__14939__$1);
var G__15092 = c__5568__auto__;
var G__15093 = cljs.core.count(c__5568__auto__);
var G__15094 = (0);
seq__14939 = G__15091;
chunk__14940 = G__15092;
count__14941 = G__15093;
i__14942 = G__15094;
continue;
} else {
var role = cljs.core.first(seq__14939__$1);
var temp__5804__auto___15095__$2 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5804__auto___15095__$2)){
var spec_15096 = temp__5804__auto___15095__$2;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n ",cljs.core.name(role),":"].join(''),cljs.spec.alpha.describe(spec_15096)], 0));
} else {
}


var G__15097 = cljs.core.next(seq__14939__$1);
var G__15098 = null;
var G__15099 = (0);
var G__15100 = (0);
seq__14939 = G__15097;
chunk__14940 = G__15098;
count__14941 = G__15099;
i__14942 = G__15100;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Constructs a data representation for a Error with keys:
 *  :cause - root cause message
 *  :phase - error phase
 *  :via - cause chain, with cause keys:
 *           :type - exception class symbol
 *           :message - exception message
 *           :data - ex-data
 *           :at - top stack element
 *  :trace - root cause stack elements
 */
cljs.repl.Error__GT_map = (function cljs$repl$Error__GT_map(o){
var base = (function (t){
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"type","type",1174270348),(((t instanceof cljs.core.ExceptionInfo))?new cljs.core.Symbol("cljs.core","ExceptionInfo","cljs.core/ExceptionInfo",701839050,null):(((t instanceof Error))?cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("js",t.name):null
))], null),(function (){var temp__5804__auto__ = cljs.core.ex_message(t);
if(cljs.core.truth_(temp__5804__auto__)){
var msg = temp__5804__auto__;
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"message","message",-406056002),msg], null);
} else {
return null;
}
})(),(function (){var temp__5804__auto__ = cljs.core.ex_data(t);
if(cljs.core.truth_(temp__5804__auto__)){
var ed = temp__5804__auto__;
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),ed], null);
} else {
return null;
}
})()], 0));
});
var via = (function (){var via = cljs.core.PersistentVector.EMPTY;
var t = o;
while(true){
if(cljs.core.truth_(t)){
var G__15107 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(via,t);
var G__15108 = cljs.core.ex_cause(t);
via = G__15107;
t = G__15108;
continue;
} else {
return via;
}
break;
}
})();
var root = cljs.core.peek(via);
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"via","via",-1904457336),cljs.core.vec(cljs.core.map.cljs$core$IFn$_invoke$arity$2(base,via)),new cljs.core.Keyword(null,"trace","trace",-1082747415),null], null),(function (){var temp__5804__auto__ = cljs.core.ex_message(root);
if(cljs.core.truth_(temp__5804__auto__)){
var root_msg = temp__5804__auto__;
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"cause","cause",231901252),root_msg], null);
} else {
return null;
}
})(),(function (){var temp__5804__auto__ = cljs.core.ex_data(root);
if(cljs.core.truth_(temp__5804__auto__)){
var data = temp__5804__auto__;
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),data], null);
} else {
return null;
}
})(),(function (){var temp__5804__auto__ = new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358).cljs$core$IFn$_invoke$arity$1(cljs.core.ex_data(o));
if(cljs.core.truth_(temp__5804__auto__)){
var phase = temp__5804__auto__;
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"phase","phase",575722892),phase], null);
} else {
return null;
}
})()], 0));
});
/**
 * Returns an analysis of the phase, error, cause, and location of an error that occurred
 *   based on Throwable data, as returned by Throwable->map. All attributes other than phase
 *   are optional:
 *  :clojure.error/phase - keyword phase indicator, one of:
 *    :read-source :compile-syntax-check :compilation :macro-syntax-check :macroexpansion
 *    :execution :read-eval-result :print-eval-result
 *  :clojure.error/source - file name (no path)
 *  :clojure.error/line - integer line number
 *  :clojure.error/column - integer column number
 *  :clojure.error/symbol - symbol being expanded/compiled/invoked
 *  :clojure.error/class - cause exception class symbol
 *  :clojure.error/cause - cause exception message
 *  :clojure.error/spec - explain-data for spec error
 */
cljs.repl.ex_triage = (function cljs$repl$ex_triage(datafied_throwable){
var map__14956 = datafied_throwable;
var map__14956__$1 = cljs.core.__destructure_map(map__14956);
var via = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14956__$1,new cljs.core.Keyword(null,"via","via",-1904457336));
var trace = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14956__$1,new cljs.core.Keyword(null,"trace","trace",-1082747415));
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__14956__$1,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"execution","execution",253283524));
var map__14957 = cljs.core.last(via);
var map__14957__$1 = cljs.core.__destructure_map(map__14957);
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14957__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var message = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14957__$1,new cljs.core.Keyword(null,"message","message",-406056002));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14957__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var map__14958 = data;
var map__14958__$1 = cljs.core.__destructure_map(map__14958);
var problems = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14958__$1,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814));
var fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14958__$1,new cljs.core.Keyword("cljs.spec.alpha","fn","cljs.spec.alpha/fn",408600443));
var caller = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14958__$1,new cljs.core.Keyword("cljs.spec.test.alpha","caller","cljs.spec.test.alpha/caller",-398302390));
var map__14959 = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.first(via));
var map__14959__$1 = cljs.core.__destructure_map(map__14959);
var top_data = map__14959__$1;
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14959__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3((function (){var G__14960 = phase;
var G__14960__$1 = (((G__14960 instanceof cljs.core.Keyword))?G__14960.fqn:null);
switch (G__14960__$1) {
case "read-source":
var map__14961 = data;
var map__14961__$1 = cljs.core.__destructure_map(map__14961);
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14961__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14961__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var G__14962 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.second(via)),top_data], 0));
var G__14962__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__14962,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__14962);
var G__14962__$2 = (cljs.core.truth_((function (){var fexpr__14963 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__14963.cljs$core$IFn$_invoke$arity$1 ? fexpr__14963.cljs$core$IFn$_invoke$arity$1(source) : fexpr__14963.call(null,source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__14962__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__14962__$1);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__14962__$2,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__14962__$2;
}

break;
case "compile-syntax-check":
case "compilation":
case "macro-syntax-check":
case "macroexpansion":
var G__14964 = top_data;
var G__14964__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__14964,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__14964);
var G__14964__$2 = (cljs.core.truth_((function (){var fexpr__14965 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__14965.cljs$core$IFn$_invoke$arity$1 ? fexpr__14965.cljs$core$IFn$_invoke$arity$1(source) : fexpr__14965.call(null,source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__14964__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__14964__$1);
var G__14964__$3 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__14964__$2,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__14964__$2);
var G__14964__$4 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__14964__$3,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__14964__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__14964__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__14964__$4;
}

break;
case "read-eval-result":
case "print-eval-result":
var vec__14966 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14966,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14966,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14966,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14966,(3),null);
var G__14969 = top_data;
var G__14969__$1 = (cljs.core.truth_(line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__14969,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),line):G__14969);
var G__14969__$2 = (cljs.core.truth_(file)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__14969__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file):G__14969__$1);
var G__14969__$3 = (cljs.core.truth_((function (){var and__5043__auto__ = source__$1;
if(cljs.core.truth_(and__5043__auto__)){
return method;
} else {
return and__5043__auto__;
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__14969__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null))):G__14969__$2);
var G__14969__$4 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__14969__$3,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__14969__$3);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__14969__$4,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__14969__$4;
}

break;
case "execution":
var vec__14971 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14971,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14971,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14971,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14971,(3),null);
var file__$1 = cljs.core.first(cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p1__14955_SHARP_){
var or__5045__auto__ = (p1__14955_SHARP_ == null);
if(or__5045__auto__){
return or__5045__auto__;
} else {
var fexpr__14974 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__14974.cljs$core$IFn$_invoke$arity$1 ? fexpr__14974.cljs$core$IFn$_invoke$arity$1(p1__14955_SHARP_) : fexpr__14974.call(null,p1__14955_SHARP_));
}
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(caller),file], null)));
var err_line = (function (){var or__5045__auto__ = new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(caller);
if(cljs.core.truth_(or__5045__auto__)){
return or__5045__auto__;
} else {
return line;
}
})();
var G__14975 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type], null);
var G__14975__$1 = (cljs.core.truth_(err_line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__14975,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),err_line):G__14975);
var G__14975__$2 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__14975__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__14975__$1);
var G__14975__$3 = (cljs.core.truth_((function (){var or__5045__auto__ = fn;
if(cljs.core.truth_(or__5045__auto__)){
return or__5045__auto__;
} else {
var and__5043__auto__ = source__$1;
if(cljs.core.truth_(and__5043__auto__)){
return method;
} else {
return and__5043__auto__;
}
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__14975__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(function (){var or__5045__auto__ = fn;
if(cljs.core.truth_(or__5045__auto__)){
return or__5045__auto__;
} else {
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null));
}
})()):G__14975__$2);
var G__14975__$4 = (cljs.core.truth_(file__$1)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__14975__$3,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file__$1):G__14975__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__14975__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__14975__$4;
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__14960__$1)].join('')));

}
})(),new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358),phase);
});
/**
 * Returns a string from exception data, as produced by ex-triage.
 *   The first line summarizes the exception phase and location.
 *   The subsequent lines describe the cause.
 */
cljs.repl.ex_str = (function cljs$repl$ex_str(p__14979){
var map__14980 = p__14979;
var map__14980__$1 = cljs.core.__destructure_map(map__14980);
var triage_data = map__14980__$1;
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14980__$1,new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14980__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14980__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14980__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var symbol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14980__$1,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14980__$1,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890));
var cause = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14980__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742));
var spec = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14980__$1,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595));
var loc = [cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5045__auto__ = source;
if(cljs.core.truth_(or__5045__auto__)){
return or__5045__auto__;
} else {
return "<cljs repl>";
}
})()),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5045__auto__ = line;
if(cljs.core.truth_(or__5045__auto__)){
return or__5045__auto__;
} else {
return (1);
}
})()),(cljs.core.truth_(column)?[":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column)].join(''):"")].join('');
var class_name = cljs.core.name((function (){var or__5045__auto__ = class$;
if(cljs.core.truth_(or__5045__auto__)){
return or__5045__auto__;
} else {
return "";
}
})());
var simple_class = class_name;
var cause_type = ((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["RuntimeException",null,"Exception",null], null), null),simple_class))?"":[" (",simple_class,")"].join(''));
var format = goog.string.format;
var G__14983 = phase;
var G__14983__$1 = (((G__14983 instanceof cljs.core.Keyword))?G__14983.fqn:null);
switch (G__14983__$1) {
case "read-source":
return (format.cljs$core$IFn$_invoke$arity$3 ? format.cljs$core$IFn$_invoke$arity$3("Syntax error reading source at (%s).\n%s\n",loc,cause) : format.call(null,"Syntax error reading source at (%s).\n%s\n",loc,cause));

break;
case "macro-syntax-check":
var G__14986 = "Syntax error macroexpanding %sat (%s).\n%s";
var G__14987 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__14988 = loc;
var G__14989 = (cljs.core.truth_(spec)?(function (){var sb__5690__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__14990_15116 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__14991_15117 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__14992_15118 = true;
var _STAR_print_fn_STAR__temp_val__14993_15119 = (function (x__5691__auto__){
return sb__5690__auto__.append(x__5691__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__14992_15118);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__14993_15119);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__14976_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__14976_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__14991_15117);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__14990_15116);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5690__auto__);
})():(format.cljs$core$IFn$_invoke$arity$2 ? format.cljs$core$IFn$_invoke$arity$2("%s\n",cause) : format.call(null,"%s\n",cause)));
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__14986,G__14987,G__14988,G__14989) : format.call(null,G__14986,G__14987,G__14988,G__14989));

break;
case "macroexpansion":
var G__14994 = "Unexpected error%s macroexpanding %sat (%s).\n%s\n";
var G__14995 = cause_type;
var G__14996 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__14997 = loc;
var G__14998 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__14994,G__14995,G__14996,G__14997,G__14998) : format.call(null,G__14994,G__14995,G__14996,G__14997,G__14998));

break;
case "compile-syntax-check":
var G__14999 = "Syntax error%s compiling %sat (%s).\n%s\n";
var G__15000 = cause_type;
var G__15001 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__15002 = loc;
var G__15003 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__14999,G__15000,G__15001,G__15002,G__15003) : format.call(null,G__14999,G__15000,G__15001,G__15002,G__15003));

break;
case "compilation":
var G__15004 = "Unexpected error%s compiling %sat (%s).\n%s\n";
var G__15005 = cause_type;
var G__15006 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__15007 = loc;
var G__15008 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__15004,G__15005,G__15006,G__15007,G__15008) : format.call(null,G__15004,G__15005,G__15006,G__15007,G__15008));

break;
case "read-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null,"Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "print-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null,"Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "execution":
if(cljs.core.truth_(spec)){
var G__15010 = "Execution error - invalid arguments to %s at (%s).\n%s";
var G__15011 = symbol;
var G__15012 = loc;
var G__15013 = (function (){var sb__5690__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__15014_15127 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__15015_15128 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__15016_15129 = true;
var _STAR_print_fn_STAR__temp_val__15017_15130 = (function (x__5691__auto__){
return sb__5690__auto__.append(x__5691__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__15016_15129);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__15017_15130);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__14977_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__14977_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__15015_15128);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__15014_15127);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5690__auto__);
})();
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__15010,G__15011,G__15012,G__15013) : format.call(null,G__15010,G__15011,G__15012,G__15013));
} else {
var G__15018 = "Execution error%s at %s(%s).\n%s\n";
var G__15019 = cause_type;
var G__15020 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__15021 = loc;
var G__15022 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__15018,G__15019,G__15020,G__15021,G__15022) : format.call(null,G__15018,G__15019,G__15020,G__15021,G__15022));
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__14983__$1)].join('')));

}
});
cljs.repl.error__GT_str = (function cljs$repl$error__GT_str(error){
return cljs.repl.ex_str(cljs.repl.ex_triage(cljs.repl.Error__GT_map(error)));
});

//# sourceMappingURL=cljs.repl.js.map
