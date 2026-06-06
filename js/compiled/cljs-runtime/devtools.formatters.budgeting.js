goog.provide('devtools.formatters.budgeting');
devtools.formatters.budgeting.header_expander_depth_cost = (2);
devtools.formatters.budgeting.over_budget_values = (((typeof WeakSet !== 'undefined'))?(new WeakSet()):cljs.core.volatile_BANG_(cljs.core.PersistentHashSet.EMPTY));
devtools.formatters.budgeting.add_over_budget_value_BANG_ = (function devtools$formatters$budgeting$add_over_budget_value_BANG_(value){
if(cljs.core.volatile_QMARK_(devtools.formatters.budgeting.over_budget_values)){
return cljs.core.vreset_BANG_(devtools.formatters.budgeting.over_budget_values,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(devtools.formatters.budgeting.over_budget_values),value));
} else {
var o__12109__auto__ = devtools.formatters.budgeting.over_budget_values;
return (o__12109__auto__["add"]).call(o__12109__auto__,value);
}
});
devtools.formatters.budgeting.delete_over_budget_value_BANG_ = (function devtools$formatters$budgeting$delete_over_budget_value_BANG_(value){
if(cljs.core.volatile_QMARK_(devtools.formatters.budgeting.over_budget_values)){
return cljs.core.vreset_BANG_(devtools.formatters.budgeting.over_budget_values,cljs.core.disj.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(devtools.formatters.budgeting.over_budget_values),value));
} else {
var o__12109__auto__ = devtools.formatters.budgeting.over_budget_values;
return (o__12109__auto__["delete"]).call(o__12109__auto__,value);
}
});
devtools.formatters.budgeting.has_over_budget_value_QMARK_ = (function devtools$formatters$budgeting$has_over_budget_value_QMARK_(value){
if(cljs.core.volatile_QMARK_(devtools.formatters.budgeting.over_budget_values)){
return cljs.core.contains_QMARK_(cljs.core.deref(devtools.formatters.budgeting.over_budget_values),value);
} else {
var o__12109__auto__ = devtools.formatters.budgeting.over_budget_values;
return (o__12109__auto__["has"]).call(o__12109__auto__,value);
}
});
devtools.formatters.budgeting.object_reference_QMARK_ = (function devtools$formatters$budgeting$object_reference_QMARK_(json_ml){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.first(json_ml),"object");
});
devtools.formatters.budgeting.determine_depth = (function devtools$formatters$budgeting$determine_depth(json_ml){
if(cljs.core.truth_(cljs.core.array_QMARK_(json_ml))){
return (cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.max,cljs.core.map.cljs$core$IFn$_invoke$arity$2(devtools.formatters.budgeting.determine_depth,json_ml)) + (1));
} else {
return (0);
}
});
devtools.formatters.budgeting.has_any_object_reference_QMARK_ = (function devtools$formatters$budgeting$has_any_object_reference_QMARK_(json_ml){
if(cljs.core.truth_(cljs.core.array_QMARK_(json_ml))){
if(devtools.formatters.budgeting.object_reference_QMARK_(json_ml)){
return true;
} else {
return cljs.core.some(devtools.formatters.budgeting.has_any_object_reference_QMARK_,json_ml);
}
} else {
return null;
}
});
devtools.formatters.budgeting.transfer_remaining_depth_budget_BANG_ = (function devtools$formatters$budgeting$transfer_remaining_depth_budget_BANG_(object_reference,depth_budget){
if((!((depth_budget < (0))))){
} else {
throw (new Error("Assert failed: (not (neg? depth-budget))"));
}

var data = cljs.core.second(object_reference);
var _ = ((cljs.core.object_QMARK_(data))?null:(function(){throw (new Error("Assert failed: (object? data)"))})());
var config = (data["config"]);
var G__19417 = data;
var target__12155__auto__ = G__19417;
if(cljs.core.truth_(target__12155__auto__)){
} else {
throw (new Error((""+"Assert failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((""+"unable to locate object path "+" in "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__19417)))+"\n"+"target__12155__auto__")));
}

(target__12155__auto__["config"] = devtools.formatters.state.set_depth_budget(config,depth_budget));

return G__19417;
});
devtools.formatters.budgeting.distribute_budget_BANG_ = (function devtools$formatters$budgeting$distribute_budget_BANG_(json_ml,depth_budget){
if((!((depth_budget < (0))))){
} else {
throw (new Error("Assert failed: (not (neg? depth-budget))"));
}

if(cljs.core.truth_(cljs.core.array_QMARK_(json_ml))){
var new_depth_budget_19447 = (depth_budget - (1));
if(devtools.formatters.budgeting.object_reference_QMARK_(json_ml)){
devtools.formatters.budgeting.transfer_remaining_depth_budget_BANG_(json_ml,new_depth_budget_19447);
} else {
var seq__19431_19451 = cljs.core.seq(json_ml);
var chunk__19432_19452 = null;
var count__19433_19453 = (0);
var i__19434_19454 = (0);
while(true){
if((i__19434_19454 < count__19433_19453)){
var item_19455 = chunk__19432_19452.cljs$core$IIndexed$_nth$arity$2(null,i__19434_19454);
(devtools.formatters.budgeting.distribute_budget_BANG_.cljs$core$IFn$_invoke$arity$2 ? devtools.formatters.budgeting.distribute_budget_BANG_.cljs$core$IFn$_invoke$arity$2(item_19455,new_depth_budget_19447) : devtools.formatters.budgeting.distribute_budget_BANG_.call(null,item_19455,new_depth_budget_19447));


var G__19457 = seq__19431_19451;
var G__19458 = chunk__19432_19452;
var G__19459 = count__19433_19453;
var G__19460 = (i__19434_19454 + (1));
seq__19431_19451 = G__19457;
chunk__19432_19452 = G__19458;
count__19433_19453 = G__19459;
i__19434_19454 = G__19460;
continue;
} else {
var temp__5825__auto___19461 = cljs.core.seq(seq__19431_19451);
if(temp__5825__auto___19461){
var seq__19431_19467__$1 = temp__5825__auto___19461;
if(cljs.core.chunked_seq_QMARK_(seq__19431_19467__$1)){
var c__5673__auto___19468 = cljs.core.chunk_first(seq__19431_19467__$1);
var G__19469 = cljs.core.chunk_rest(seq__19431_19467__$1);
var G__19470 = c__5673__auto___19468;
var G__19471 = cljs.core.count(c__5673__auto___19468);
var G__19472 = (0);
seq__19431_19451 = G__19469;
chunk__19432_19452 = G__19470;
count__19433_19453 = G__19471;
i__19434_19454 = G__19472;
continue;
} else {
var item_19473 = cljs.core.first(seq__19431_19467__$1);
(devtools.formatters.budgeting.distribute_budget_BANG_.cljs$core$IFn$_invoke$arity$2 ? devtools.formatters.budgeting.distribute_budget_BANG_.cljs$core$IFn$_invoke$arity$2(item_19473,new_depth_budget_19447) : devtools.formatters.budgeting.distribute_budget_BANG_.call(null,item_19473,new_depth_budget_19447));


var G__19474 = cljs.core.next(seq__19431_19467__$1);
var G__19475 = null;
var G__19476 = (0);
var G__19477 = (0);
seq__19431_19451 = G__19474;
chunk__19432_19452 = G__19475;
count__19433_19453 = G__19476;
i__19434_19454 = G__19477;
continue;
}
} else {
}
}
break;
}
}
} else {
}

return json_ml;
});
devtools.formatters.budgeting.was_over_budget_QMARK__BANG_ = (function devtools$formatters$budgeting$was_over_budget_QMARK__BANG_(value){
if(cljs.core.truth_(devtools.formatters.budgeting.has_over_budget_value_QMARK_(value))){
devtools.formatters.budgeting.delete_over_budget_value_BANG_(value);

return true;
} else {
return null;
}
});
devtools.formatters.budgeting.alter_json_ml_to_fit_in_remaining_budget_BANG_ = (function devtools$formatters$budgeting$alter_json_ml_to_fit_in_remaining_budget_BANG_(value,json_ml){
var temp__5823__auto__ = devtools.formatters.helpers.pref(new cljs.core.Keyword(null,"initial-hierarchy-depth-budget","initial-hierarchy-depth-budget",-482715807));
if(cljs.core.truth_(temp__5823__auto__)){
var initial_hierarchy_depth_budget = temp__5823__auto__;
var remaining_depth_budget = (function (){var or__5142__auto__ = devtools.formatters.state.get_depth_budget();
if(cljs.core.truth_(or__5142__auto__)){
return or__5142__auto__;
} else {
return (initial_hierarchy_depth_budget - (1));
}
})();
var depth = devtools.formatters.budgeting.determine_depth(json_ml);
var final_QMARK_ = cljs.core.not(devtools.formatters.budgeting.has_any_object_reference_QMARK_(json_ml));
var needed_depth = ((final_QMARK_)?depth:(depth + devtools.formatters.budgeting.header_expander_depth_cost));
if((remaining_depth_budget >= needed_depth)){
return devtools.formatters.budgeting.distribute_budget_BANG_(json_ml,remaining_depth_budget);
} else {
var expander_ml = devtools.formatters.templating.render_markup(devtools.formatters.markup._LT_header_expander_GT_(value));
devtools.formatters.budgeting.add_over_budget_value_BANG_(value);

return expander_ml;
}
} else {
return json_ml;
}
});

//# sourceMappingURL=devtools.formatters.budgeting.js.map
