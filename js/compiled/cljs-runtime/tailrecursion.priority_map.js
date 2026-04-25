goog.provide('tailrecursion.priority_map');

/**
* @constructor
 * @implements {cljs.core.IReversible}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.IFn}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.IEmptyableCollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISorted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IStack}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
tailrecursion.priority_map.PersistentPriorityMap = (function (priority__GT_set_of_items,item__GT_priority,meta,keyfn,__hash){
this.priority__GT_set_of_items = priority__GT_set_of_items;
this.item__GT_priority = item__GT_priority;
this.meta = meta;
this.keyfn = keyfn;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2565220111;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this$,item){
var self__ = this;
var this$__$1 = this;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.item__GT_priority,item);
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (coll,item,not_found){
var self__ = this;
var coll__$1 = this;
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.item__GT_priority,item,not_found);
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (coll,writer,opts){
var self__ = this;
var coll__$1 = this;
var pr_pair = (function (keyval){
return cljs.core.pr_sequential_writer(writer,cljs.core.pr_writer,""," ","",opts,keyval);
});
return cljs.core.pr_sequential_writer(writer,pr_pair,"#tailrecursion.priority-map {",", ","}",opts,coll__$1);
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.meta;
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$ICounted$_count$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return cljs.core.count(self__.item__GT_priority);
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$IStack$_peek$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
if((cljs.core.count(self__.item__GT_priority) === (0))){
return null;
} else {
var f = cljs.core.first(self__.priority__GT_set_of_items);
var item = cljs.core.first(cljs.core.val(f));
if(cljs.core.truth_(self__.keyfn)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,(self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1 ? self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1(item) : self__.item__GT_priority.call(null,item))], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,cljs.core.key(f)], null);
}
}
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$IStack$_pop$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
if((cljs.core.count(self__.item__GT_priority) === (0))){
throw (new Error("Can't pop empty priority map"));
} else {
var f = cljs.core.first(self__.priority__GT_set_of_items);
var item_set = cljs.core.val(f);
var item = cljs.core.first(item_set);
var priority_key = cljs.core.key(f);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(item_set),(1))){
return (new tailrecursion.priority_map.PersistentPriorityMap(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.priority__GT_set_of_items,priority_key),cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.item__GT_priority,item),self__.meta,self__.keyfn,null));
} else {
return (new tailrecursion.priority_map.PersistentPriorityMap(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.priority__GT_set_of_items,priority_key,cljs.core.disj.cljs$core$IFn$_invoke$arity$2(item_set,item)),cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.item__GT_priority,item),self__.meta,self__.keyfn,null));
}
}
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$IReversible$_rseq$arity$1 = (function (coll){
var self__ = this;
var coll__$1 = this;
if(cljs.core.truth_(self__.keyfn)){
return cljs.core.seq((function (){var iter__5523__auto__ = (function tailrecursion$priority_map$iter__15710(s__15711){
return (new cljs.core.LazySeq(null,(function (){
var s__15711__$1 = s__15711;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__15711__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var vec__15716 = cljs.core.first(xs__6360__auto__);
var priority = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15716,(0),null);
var item_set = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15716,(1),null);
var iterys__5519__auto__ = ((function (s__15711__$1,vec__15716,priority,item_set,xs__6360__auto__,temp__5804__auto__,coll__$1){
return (function tailrecursion$priority_map$iter__15710_$_iter__15712(s__15713){
return (new cljs.core.LazySeq(null,((function (s__15711__$1,vec__15716,priority,item_set,xs__6360__auto__,temp__5804__auto__,coll__$1){
return (function (){
var s__15713__$1 = s__15713;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__15713__$1);
if(temp__5804__auto____$1){
var s__15713__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__15713__$2)){
var c__5521__auto__ = cljs.core.chunk_first(s__15713__$2);
var size__5522__auto__ = cljs.core.count(c__5521__auto__);
var b__15715 = cljs.core.chunk_buffer(size__5522__auto__);
if((function (){var i__15714 = (0);
while(true){
if((i__15714 < size__5522__auto__)){
var item = cljs.core._nth(c__5521__auto__,i__15714);
cljs.core.chunk_append(b__15715,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,(self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1 ? self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1(item) : self__.item__GT_priority.call(null,item))], null));

var G__15847 = (i__15714 + (1));
i__15714 = G__15847;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__15715),tailrecursion$priority_map$iter__15710_$_iter__15712(cljs.core.chunk_rest(s__15713__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__15715),null);
}
} else {
var item = cljs.core.first(s__15713__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,(self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1 ? self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1(item) : self__.item__GT_priority.call(null,item))], null),tailrecursion$priority_map$iter__15710_$_iter__15712(cljs.core.rest(s__15713__$2)));
}
} else {
return null;
}
break;
}
});})(s__15711__$1,vec__15716,priority,item_set,xs__6360__auto__,temp__5804__auto__,coll__$1))
,null,null));
});})(s__15711__$1,vec__15716,priority,item_set,xs__6360__auto__,temp__5804__auto__,coll__$1))
;
var fs__5520__auto__ = cljs.core.seq(iterys__5519__auto__(item_set));
if(fs__5520__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5520__auto__,tailrecursion$priority_map$iter__15710(cljs.core.rest(s__15711__$1)));
} else {
var G__15848 = cljs.core.rest(s__15711__$1);
s__15711__$1 = G__15848;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5523__auto__(cljs.core.rseq(self__.priority__GT_set_of_items));
})());
} else {
return cljs.core.seq((function (){var iter__5523__auto__ = (function tailrecursion$priority_map$iter__15720(s__15721){
return (new cljs.core.LazySeq(null,(function (){
var s__15721__$1 = s__15721;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__15721__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var vec__15728 = cljs.core.first(xs__6360__auto__);
var priority = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15728,(0),null);
var item_set = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15728,(1),null);
var iterys__5519__auto__ = ((function (s__15721__$1,vec__15728,priority,item_set,xs__6360__auto__,temp__5804__auto__,coll__$1){
return (function tailrecursion$priority_map$iter__15720_$_iter__15722(s__15723){
return (new cljs.core.LazySeq(null,((function (s__15721__$1,vec__15728,priority,item_set,xs__6360__auto__,temp__5804__auto__,coll__$1){
return (function (){
var s__15723__$1 = s__15723;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__15723__$1);
if(temp__5804__auto____$1){
var s__15723__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__15723__$2)){
var c__5521__auto__ = cljs.core.chunk_first(s__15723__$2);
var size__5522__auto__ = cljs.core.count(c__5521__auto__);
var b__15725 = cljs.core.chunk_buffer(size__5522__auto__);
if((function (){var i__15724 = (0);
while(true){
if((i__15724 < size__5522__auto__)){
var item = cljs.core._nth(c__5521__auto__,i__15724);
cljs.core.chunk_append(b__15725,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,priority], null));

var G__15849 = (i__15724 + (1));
i__15724 = G__15849;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__15725),tailrecursion$priority_map$iter__15720_$_iter__15722(cljs.core.chunk_rest(s__15723__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__15725),null);
}
} else {
var item = cljs.core.first(s__15723__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,priority], null),tailrecursion$priority_map$iter__15720_$_iter__15722(cljs.core.rest(s__15723__$2)));
}
} else {
return null;
}
break;
}
});})(s__15721__$1,vec__15728,priority,item_set,xs__6360__auto__,temp__5804__auto__,coll__$1))
,null,null));
});})(s__15721__$1,vec__15728,priority,item_set,xs__6360__auto__,temp__5804__auto__,coll__$1))
;
var fs__5520__auto__ = cljs.core.seq(iterys__5519__auto__(item_set));
if(fs__5520__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5520__auto__,tailrecursion$priority_map$iter__15720(cljs.core.rest(s__15721__$1)));
} else {
var G__15850 = cljs.core.rest(s__15721__$1);
s__15721__$1 = G__15850;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5523__auto__(cljs.core.rseq(self__.priority__GT_set_of_items));
})());
}
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$IHash$_hash$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
var h__5154__auto__ = self__.__hash;
if((!((h__5154__auto__ == null)))){
return h__5154__auto__;
} else {
var h__5154__auto____$1 = cljs.core.hash_unordered_coll(this$__$1);
(self__.__hash = h__5154__auto____$1);

return h__5154__auto____$1;
}
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this$,other){
var self__ = this;
var this$__$1 = this;
return cljs.core._equiv(self__.item__GT_priority,other);
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$IEmptyableCollection$_empty$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return cljs.core.with_meta(tailrecursion.priority_map.PersistentPriorityMap.EMPTY,self__.meta);
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this$,item){
var self__ = this;
var this$__$1 = this;
var priority = (self__.item__GT_priority.cljs$core$IFn$_invoke$arity$2 ? self__.item__GT_priority.cljs$core$IFn$_invoke$arity$2(item,new cljs.core.Keyword("tailrecursion.priority-map","not-found","tailrecursion.priority-map/not-found",-436727517)) : self__.item__GT_priority.call(null,item,new cljs.core.Keyword("tailrecursion.priority-map","not-found","tailrecursion.priority-map/not-found",-436727517)));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(priority,new cljs.core.Keyword("tailrecursion.priority-map","not-found","tailrecursion.priority-map/not-found",-436727517))){
return this$__$1;
} else {
var priority_key = (self__.keyfn.cljs$core$IFn$_invoke$arity$1 ? self__.keyfn.cljs$core$IFn$_invoke$arity$1(priority) : self__.keyfn.call(null,priority));
var item_set = (self__.priority__GT_set_of_items.cljs$core$IFn$_invoke$arity$1 ? self__.priority__GT_set_of_items.cljs$core$IFn$_invoke$arity$1(priority_key) : self__.priority__GT_set_of_items.call(null,priority_key));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(item_set),(1))){
return (new tailrecursion.priority_map.PersistentPriorityMap(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.priority__GT_set_of_items,priority_key),cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.item__GT_priority,item),self__.meta,self__.keyfn,null));
} else {
return (new tailrecursion.priority_map.PersistentPriorityMap(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.priority__GT_set_of_items,priority_key,cljs.core.disj.cljs$core$IFn$_invoke$arity$2(item_set,item)),cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.item__GT_priority,item),self__.meta,self__.keyfn,null));
}
}
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this$,item,priority){
var self__ = this;
var this$__$1 = this;
var temp__5802__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.item__GT_priority,item,null);
if(cljs.core.truth_(temp__5802__auto__)){
var current_priority = temp__5802__auto__;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(current_priority,priority)){
return this$__$1;
} else {
var priority_key = (self__.keyfn.cljs$core$IFn$_invoke$arity$1 ? self__.keyfn.cljs$core$IFn$_invoke$arity$1(priority) : self__.keyfn.call(null,priority));
var current_priority_key = (self__.keyfn.cljs$core$IFn$_invoke$arity$1 ? self__.keyfn.cljs$core$IFn$_invoke$arity$1(current_priority) : self__.keyfn.call(null,current_priority));
var item_set = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.priority__GT_set_of_items,current_priority_key);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(item_set),(1))){
return (new tailrecursion.priority_map.PersistentPriorityMap(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.priority__GT_set_of_items,current_priority_key),priority_key,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.priority__GT_set_of_items,priority_key,cljs.core.PersistentHashSet.EMPTY),item)),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.item__GT_priority,item,priority),self__.meta,self__.keyfn,null));
} else {
return (new tailrecursion.priority_map.PersistentPriorityMap(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(self__.priority__GT_set_of_items,current_priority_key,cljs.core.disj.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.priority__GT_set_of_items,current_priority_key),item),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([priority_key,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.priority__GT_set_of_items,priority_key,cljs.core.PersistentHashSet.EMPTY),item)], 0)),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.item__GT_priority,item,priority),self__.meta,self__.keyfn,null));
}
}
} else {
var priority_key = (self__.keyfn.cljs$core$IFn$_invoke$arity$1 ? self__.keyfn.cljs$core$IFn$_invoke$arity$1(priority) : self__.keyfn.call(null,priority));
return (new tailrecursion.priority_map.PersistentPriorityMap(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.priority__GT_set_of_items,priority_key,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.priority__GT_set_of_items,priority_key,cljs.core.PersistentHashSet.EMPTY),item)),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.item__GT_priority,item,priority),self__.meta,self__.keyfn,null));
}
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this$,item){
var self__ = this;
var this$__$1 = this;
return cljs.core.contains_QMARK_(self__.item__GT_priority,item);
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
if(cljs.core.truth_(self__.keyfn)){
return cljs.core.seq((function (){var iter__5523__auto__ = (function tailrecursion$priority_map$iter__15735(s__15736){
return (new cljs.core.LazySeq(null,(function (){
var s__15736__$1 = s__15736;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__15736__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var vec__15741 = cljs.core.first(xs__6360__auto__);
var priority = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15741,(0),null);
var item_set = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15741,(1),null);
var iterys__5519__auto__ = ((function (s__15736__$1,vec__15741,priority,item_set,xs__6360__auto__,temp__5804__auto__,this$__$1){
return (function tailrecursion$priority_map$iter__15735_$_iter__15737(s__15738){
return (new cljs.core.LazySeq(null,((function (s__15736__$1,vec__15741,priority,item_set,xs__6360__auto__,temp__5804__auto__,this$__$1){
return (function (){
var s__15738__$1 = s__15738;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__15738__$1);
if(temp__5804__auto____$1){
var s__15738__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__15738__$2)){
var c__5521__auto__ = cljs.core.chunk_first(s__15738__$2);
var size__5522__auto__ = cljs.core.count(c__5521__auto__);
var b__15740 = cljs.core.chunk_buffer(size__5522__auto__);
if((function (){var i__15739 = (0);
while(true){
if((i__15739 < size__5522__auto__)){
var item = cljs.core._nth(c__5521__auto__,i__15739);
cljs.core.chunk_append(b__15740,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,(self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1 ? self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1(item) : self__.item__GT_priority.call(null,item))], null));

var G__15862 = (i__15739 + (1));
i__15739 = G__15862;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__15740),tailrecursion$priority_map$iter__15735_$_iter__15737(cljs.core.chunk_rest(s__15738__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__15740),null);
}
} else {
var item = cljs.core.first(s__15738__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,(self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1 ? self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1(item) : self__.item__GT_priority.call(null,item))], null),tailrecursion$priority_map$iter__15735_$_iter__15737(cljs.core.rest(s__15738__$2)));
}
} else {
return null;
}
break;
}
});})(s__15736__$1,vec__15741,priority,item_set,xs__6360__auto__,temp__5804__auto__,this$__$1))
,null,null));
});})(s__15736__$1,vec__15741,priority,item_set,xs__6360__auto__,temp__5804__auto__,this$__$1))
;
var fs__5520__auto__ = cljs.core.seq(iterys__5519__auto__(item_set));
if(fs__5520__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5520__auto__,tailrecursion$priority_map$iter__15735(cljs.core.rest(s__15736__$1)));
} else {
var G__15864 = cljs.core.rest(s__15736__$1);
s__15736__$1 = G__15864;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5523__auto__(self__.priority__GT_set_of_items);
})());
} else {
return cljs.core.seq((function (){var iter__5523__auto__ = (function tailrecursion$priority_map$iter__15746(s__15747){
return (new cljs.core.LazySeq(null,(function (){
var s__15747__$1 = s__15747;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__15747__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var vec__15752 = cljs.core.first(xs__6360__auto__);
var priority = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15752,(0),null);
var item_set = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15752,(1),null);
var iterys__5519__auto__ = ((function (s__15747__$1,vec__15752,priority,item_set,xs__6360__auto__,temp__5804__auto__,this$__$1){
return (function tailrecursion$priority_map$iter__15746_$_iter__15748(s__15749){
return (new cljs.core.LazySeq(null,((function (s__15747__$1,vec__15752,priority,item_set,xs__6360__auto__,temp__5804__auto__,this$__$1){
return (function (){
var s__15749__$1 = s__15749;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__15749__$1);
if(temp__5804__auto____$1){
var s__15749__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__15749__$2)){
var c__5521__auto__ = cljs.core.chunk_first(s__15749__$2);
var size__5522__auto__ = cljs.core.count(c__5521__auto__);
var b__15751 = cljs.core.chunk_buffer(size__5522__auto__);
if((function (){var i__15750 = (0);
while(true){
if((i__15750 < size__5522__auto__)){
var item = cljs.core._nth(c__5521__auto__,i__15750);
cljs.core.chunk_append(b__15751,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,priority], null));

var G__15868 = (i__15750 + (1));
i__15750 = G__15868;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__15751),tailrecursion$priority_map$iter__15746_$_iter__15748(cljs.core.chunk_rest(s__15749__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__15751),null);
}
} else {
var item = cljs.core.first(s__15749__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,priority], null),tailrecursion$priority_map$iter__15746_$_iter__15748(cljs.core.rest(s__15749__$2)));
}
} else {
return null;
}
break;
}
});})(s__15747__$1,vec__15752,priority,item_set,xs__6360__auto__,temp__5804__auto__,this$__$1))
,null,null));
});})(s__15747__$1,vec__15752,priority,item_set,xs__6360__auto__,temp__5804__auto__,this$__$1))
;
var fs__5520__auto__ = cljs.core.seq(iterys__5519__auto__(item_set));
if(fs__5520__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5520__auto__,tailrecursion$priority_map$iter__15746(cljs.core.rest(s__15747__$1)));
} else {
var G__15870 = cljs.core.rest(s__15747__$1);
s__15747__$1 = G__15870;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5523__auto__(self__.priority__GT_set_of_items);
})());
}
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this$,meta__$1){
var self__ = this;
var this$__$1 = this;
return (new tailrecursion.priority_map.PersistentPriorityMap(self__.priority__GT_set_of_items,self__.item__GT_priority,meta__$1,self__.keyfn,self__.__hash));
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this$,entry){
var self__ = this;
var this$__$1 = this;
if(cljs.core.vector_QMARK_(entry)){
return this$__$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry,(0)),cljs.core._nth(entry,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this$__$1,entry);
}
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.call = (function (unused__10314__auto__){
var self__ = this;
var self__ = this;
var G__15755 = (arguments.length - (1));
switch (G__15755) {
case (1):
return self__.cljs$core$IFn$_invoke$arity$1((arguments[(1)]));

break;
case (2):
return self__.cljs$core$IFn$_invoke$arity$2((arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1((arguments.length - (1)))].join('')));

}
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.apply = (function (self__,args15706){
var self__ = this;
var self____$1 = this;
return self____$1.call.apply(self____$1,[self____$1].concat(cljs.core.aclone(args15706)));
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$IFn$_invoke$arity$1 = (function (item){
var self__ = this;
var this$ = this;
return this$.cljs$core$ILookup$_lookup$arity$2(null,item);
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$IFn$_invoke$arity$2 = (function (item,not_found){
var self__ = this;
var this$ = this;
return this$.cljs$core$ILookup$_lookup$arity$3(null,item,not_found);
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$ISorted$_sorted_seq$arity$2 = (function (this$,ascending_QMARK_){
var self__ = this;
var this$__$1 = this;
var fexpr__15759 = (cljs.core.truth_(ascending_QMARK_)?cljs.core.seq:cljs.core.rseq);
return (fexpr__15759.cljs$core$IFn$_invoke$arity$1 ? fexpr__15759.cljs$core$IFn$_invoke$arity$1(this$__$1) : fexpr__15759.call(null,this$__$1));
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$ISorted$_sorted_seq_from$arity$3 = (function (this$,k,ascending_QMARK_){
var self__ = this;
var this$__$1 = this;
var sets = (cljs.core.truth_(ascending_QMARK_)?cljs.core.subseq.cljs$core$IFn$_invoke$arity$3(self__.priority__GT_set_of_items,cljs.core._GT__EQ_,k):cljs.core.rsubseq.cljs$core$IFn$_invoke$arity$3(self__.priority__GT_set_of_items,cljs.core._LT__EQ_,k));
if(cljs.core.truth_(self__.keyfn)){
return cljs.core.seq((function (){var iter__5523__auto__ = (function tailrecursion$priority_map$iter__15760(s__15761){
return (new cljs.core.LazySeq(null,(function (){
var s__15761__$1 = s__15761;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__15761__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var vec__15766 = cljs.core.first(xs__6360__auto__);
var priority = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15766,(0),null);
var item_set = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15766,(1),null);
var iterys__5519__auto__ = ((function (s__15761__$1,vec__15766,priority,item_set,xs__6360__auto__,temp__5804__auto__,sets,this$__$1){
return (function tailrecursion$priority_map$iter__15760_$_iter__15762(s__15763){
return (new cljs.core.LazySeq(null,((function (s__15761__$1,vec__15766,priority,item_set,xs__6360__auto__,temp__5804__auto__,sets,this$__$1){
return (function (){
var s__15763__$1 = s__15763;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__15763__$1);
if(temp__5804__auto____$1){
var s__15763__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__15763__$2)){
var c__5521__auto__ = cljs.core.chunk_first(s__15763__$2);
var size__5522__auto__ = cljs.core.count(c__5521__auto__);
var b__15765 = cljs.core.chunk_buffer(size__5522__auto__);
if((function (){var i__15764 = (0);
while(true){
if((i__15764 < size__5522__auto__)){
var item = cljs.core._nth(c__5521__auto__,i__15764);
cljs.core.chunk_append(b__15765,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,(self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1 ? self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1(item) : self__.item__GT_priority.call(null,item))], null));

var G__15881 = (i__15764 + (1));
i__15764 = G__15881;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__15765),tailrecursion$priority_map$iter__15760_$_iter__15762(cljs.core.chunk_rest(s__15763__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__15765),null);
}
} else {
var item = cljs.core.first(s__15763__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,(self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1 ? self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1(item) : self__.item__GT_priority.call(null,item))], null),tailrecursion$priority_map$iter__15760_$_iter__15762(cljs.core.rest(s__15763__$2)));
}
} else {
return null;
}
break;
}
});})(s__15761__$1,vec__15766,priority,item_set,xs__6360__auto__,temp__5804__auto__,sets,this$__$1))
,null,null));
});})(s__15761__$1,vec__15766,priority,item_set,xs__6360__auto__,temp__5804__auto__,sets,this$__$1))
;
var fs__5520__auto__ = cljs.core.seq(iterys__5519__auto__(item_set));
if(fs__5520__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5520__auto__,tailrecursion$priority_map$iter__15760(cljs.core.rest(s__15761__$1)));
} else {
var G__15892 = cljs.core.rest(s__15761__$1);
s__15761__$1 = G__15892;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5523__auto__(sets);
})());
} else {
return cljs.core.seq((function (){var iter__5523__auto__ = (function tailrecursion$priority_map$iter__15769(s__15770){
return (new cljs.core.LazySeq(null,(function (){
var s__15770__$1 = s__15770;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__15770__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var vec__15778 = cljs.core.first(xs__6360__auto__);
var priority = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15778,(0),null);
var item_set = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15778,(1),null);
var iterys__5519__auto__ = ((function (s__15770__$1,vec__15778,priority,item_set,xs__6360__auto__,temp__5804__auto__,sets,this$__$1){
return (function tailrecursion$priority_map$iter__15769_$_iter__15771(s__15772){
return (new cljs.core.LazySeq(null,((function (s__15770__$1,vec__15778,priority,item_set,xs__6360__auto__,temp__5804__auto__,sets,this$__$1){
return (function (){
var s__15772__$1 = s__15772;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__15772__$1);
if(temp__5804__auto____$1){
var s__15772__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__15772__$2)){
var c__5521__auto__ = cljs.core.chunk_first(s__15772__$2);
var size__5522__auto__ = cljs.core.count(c__5521__auto__);
var b__15774 = cljs.core.chunk_buffer(size__5522__auto__);
if((function (){var i__15773 = (0);
while(true){
if((i__15773 < size__5522__auto__)){
var item = cljs.core._nth(c__5521__auto__,i__15773);
cljs.core.chunk_append(b__15774,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,priority], null));

var G__15893 = (i__15773 + (1));
i__15773 = G__15893;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__15774),tailrecursion$priority_map$iter__15769_$_iter__15771(cljs.core.chunk_rest(s__15772__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__15774),null);
}
} else {
var item = cljs.core.first(s__15772__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,priority], null),tailrecursion$priority_map$iter__15769_$_iter__15771(cljs.core.rest(s__15772__$2)));
}
} else {
return null;
}
break;
}
});})(s__15770__$1,vec__15778,priority,item_set,xs__6360__auto__,temp__5804__auto__,sets,this$__$1))
,null,null));
});})(s__15770__$1,vec__15778,priority,item_set,xs__6360__auto__,temp__5804__auto__,sets,this$__$1))
;
var fs__5520__auto__ = cljs.core.seq(iterys__5519__auto__(item_set));
if(fs__5520__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5520__auto__,tailrecursion$priority_map$iter__15769(cljs.core.rest(s__15770__$1)));
} else {
var G__15895 = cljs.core.rest(s__15770__$1);
s__15770__$1 = G__15895;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5523__auto__(sets);
})());
}
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$ISorted$_entry_key$arity$2 = (function (this$,entry){
var self__ = this;
var this$__$1 = this;
var G__15781 = cljs.core.val(entry);
return (self__.keyfn.cljs$core$IFn$_invoke$arity$1 ? self__.keyfn.cljs$core$IFn$_invoke$arity$1(G__15781) : self__.keyfn.call(null,G__15781));
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$ISorted$_comparator$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return cljs.core.compare;
}));

(tailrecursion.priority_map.PersistentPriorityMap.getBasis = (function (){
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"priority->set-of-items","priority->set-of-items",-1256537211,null),new cljs.core.Symbol(null,"item->priority","item->priority",-899999435,null),new cljs.core.Symbol(null,"meta","meta",-1154898805,null),new cljs.core.Symbol(null,"keyfn","keyfn",-1874375437,null),cljs.core.with_meta(new cljs.core.Symbol(null,"__hash","__hash",-1328796629,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null))], null);
}));

(tailrecursion.priority_map.PersistentPriorityMap.cljs$lang$type = true);

(tailrecursion.priority_map.PersistentPriorityMap.cljs$lang$ctorStr = "tailrecursion.priority-map/PersistentPriorityMap");

(tailrecursion.priority_map.PersistentPriorityMap.cljs$lang$ctorPrWriter = (function (this__5330__auto__,writer__5331__auto__,opt__5332__auto__){
return cljs.core._write(writer__5331__auto__,"tailrecursion.priority-map/PersistentPriorityMap");
}));

/**
 * Positional factory function for tailrecursion.priority-map/PersistentPriorityMap.
 */
tailrecursion.priority_map.__GT_PersistentPriorityMap = (function tailrecursion$priority_map$__GT_PersistentPriorityMap(priority__GT_set_of_items,item__GT_priority,meta,keyfn,__hash){
return (new tailrecursion.priority_map.PersistentPriorityMap(priority__GT_set_of_items,item__GT_priority,meta,keyfn,__hash));
});

(tailrecursion.priority_map.PersistentPriorityMap.EMPTY = (new tailrecursion.priority_map.PersistentPriorityMap(cljs.core.sorted_map(),cljs.core.PersistentArrayMap.EMPTY,cljs.core.PersistentArrayMap.EMPTY,cljs.core.identity,null)));
tailrecursion.priority_map.pm_empty_by = (function tailrecursion$priority_map$pm_empty_by(comparator){
return (new tailrecursion.priority_map.PersistentPriorityMap(cljs.core.sorted_map_by(comparator),cljs.core.PersistentArrayMap.EMPTY,cljs.core.PersistentArrayMap.EMPTY,cljs.core.identity,null));
});
tailrecursion.priority_map.pm_empty_keyfn = (function tailrecursion$priority_map$pm_empty_keyfn(var_args){
var G__15786 = arguments.length;
switch (G__15786) {
case 1:
return tailrecursion.priority_map.pm_empty_keyfn.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return tailrecursion.priority_map.pm_empty_keyfn.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(tailrecursion.priority_map.pm_empty_keyfn.cljs$core$IFn$_invoke$arity$1 = (function (keyfn){
return (new tailrecursion.priority_map.PersistentPriorityMap(cljs.core.sorted_map(),cljs.core.PersistentArrayMap.EMPTY,cljs.core.PersistentArrayMap.EMPTY,keyfn,null));
}));

(tailrecursion.priority_map.pm_empty_keyfn.cljs$core$IFn$_invoke$arity$2 = (function (keyfn,comparator){
return (new tailrecursion.priority_map.PersistentPriorityMap(cljs.core.sorted_map_by(comparator),cljs.core.PersistentArrayMap.EMPTY,cljs.core.PersistentArrayMap.EMPTY,keyfn,null));
}));

(tailrecursion.priority_map.pm_empty_keyfn.cljs$lang$maxFixedArity = 2);

tailrecursion.priority_map.read_priority_map = (function tailrecursion$priority_map$read_priority_map(elems){
if(cljs.core.map_QMARK_(elems)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(tailrecursion.priority_map.PersistentPriorityMap.EMPTY,elems);
} else {
throw Error("Priority map literal expects a map for its elements.");
}
});
cljs.reader.register_tag_parser_BANG_("tailrecursion.priority-map",tailrecursion.priority_map.read_priority_map);
/**
 * keyval => key val
 *   Returns a new priority map with supplied mappings.
 */
tailrecursion.priority_map.priority_map = (function tailrecursion$priority_map$priority_map(var_args){
var args__5775__auto__ = [];
var len__5769__auto___15902 = arguments.length;
var i__5770__auto___15904 = (0);
while(true){
if((i__5770__auto___15904 < len__5769__auto___15902)){
args__5775__auto__.push((arguments[i__5770__auto___15904]));

var G__15905 = (i__5770__auto___15904 + (1));
i__5770__auto___15904 = G__15905;
continue;
} else {
}
break;
}

var argseq__5776__auto__ = ((((0) < args__5775__auto__.length))?(new cljs.core.IndexedSeq(args__5775__auto__.slice((0)),(0),null)):null);
return tailrecursion.priority_map.priority_map.cljs$core$IFn$_invoke$arity$variadic(argseq__5776__auto__);
});

(tailrecursion.priority_map.priority_map.cljs$core$IFn$_invoke$arity$variadic = (function (keyvals){
var in$ = cljs.core.seq(keyvals);
var out = tailrecursion.priority_map.PersistentPriorityMap.EMPTY;
while(true){
if(in$){
var G__15908 = cljs.core.nnext(in$);
var G__15909 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(out,cljs.core.first(in$),cljs.core.second(in$));
in$ = G__15908;
out = G__15909;
continue;
} else {
return out;
}
break;
}
}));

(tailrecursion.priority_map.priority_map.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(tailrecursion.priority_map.priority_map.cljs$lang$applyTo = (function (seq15790){
var self__5755__auto__ = this;
return self__5755__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq15790));
}));

/**
 * keyval => key val
 *   Returns a new priority map with supplied
 *   mappings, using the supplied comparator.
 */
tailrecursion.priority_map.priority_map_by = (function tailrecursion$priority_map$priority_map_by(var_args){
var args__5775__auto__ = [];
var len__5769__auto___15911 = arguments.length;
var i__5770__auto___15912 = (0);
while(true){
if((i__5770__auto___15912 < len__5769__auto___15911)){
args__5775__auto__.push((arguments[i__5770__auto___15912]));

var G__15913 = (i__5770__auto___15912 + (1));
i__5770__auto___15912 = G__15913;
continue;
} else {
}
break;
}

var argseq__5776__auto__ = ((((1) < args__5775__auto__.length))?(new cljs.core.IndexedSeq(args__5775__auto__.slice((1)),(0),null)):null);
return tailrecursion.priority_map.priority_map_by.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5776__auto__);
});

(tailrecursion.priority_map.priority_map_by.cljs$core$IFn$_invoke$arity$variadic = (function (comparator,keyvals){
var in$ = cljs.core.seq(keyvals);
var out = tailrecursion.priority_map.pm_empty_by(comparator);
while(true){
if(in$){
var G__15915 = cljs.core.nnext(in$);
var G__15916 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(out,cljs.core.first(in$),cljs.core.second(in$));
in$ = G__15915;
out = G__15916;
continue;
} else {
return out;
}
break;
}
}));

(tailrecursion.priority_map.priority_map_by.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(tailrecursion.priority_map.priority_map_by.cljs$lang$applyTo = (function (seq15793){
var G__15794 = cljs.core.first(seq15793);
var seq15793__$1 = cljs.core.next(seq15793);
var self__5754__auto__ = this;
return self__5754__auto__.cljs$core$IFn$_invoke$arity$variadic(G__15794,seq15793__$1);
}));

/**
 * keyval => key val
 *   Returns a new priority map with supplied
 *   mappings, using the supplied keyfn.
 */
tailrecursion.priority_map.priority_map_keyfn = (function tailrecursion$priority_map$priority_map_keyfn(var_args){
var args__5775__auto__ = [];
var len__5769__auto___15917 = arguments.length;
var i__5770__auto___15919 = (0);
while(true){
if((i__5770__auto___15919 < len__5769__auto___15917)){
args__5775__auto__.push((arguments[i__5770__auto___15919]));

var G__15920 = (i__5770__auto___15919 + (1));
i__5770__auto___15919 = G__15920;
continue;
} else {
}
break;
}

var argseq__5776__auto__ = ((((1) < args__5775__auto__.length))?(new cljs.core.IndexedSeq(args__5775__auto__.slice((1)),(0),null)):null);
return tailrecursion.priority_map.priority_map_keyfn.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5776__auto__);
});

(tailrecursion.priority_map.priority_map_keyfn.cljs$core$IFn$_invoke$arity$variadic = (function (keyfn,keyvals){
var in$ = cljs.core.seq(keyvals);
var out = tailrecursion.priority_map.pm_empty_keyfn.cljs$core$IFn$_invoke$arity$1(keyfn);
while(true){
if(in$){
var G__15925 = cljs.core.nnext(in$);
var G__15926 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(out,cljs.core.first(in$),cljs.core.second(in$));
in$ = G__15925;
out = G__15926;
continue;
} else {
return out;
}
break;
}
}));

(tailrecursion.priority_map.priority_map_keyfn.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(tailrecursion.priority_map.priority_map_keyfn.cljs$lang$applyTo = (function (seq15797){
var G__15798 = cljs.core.first(seq15797);
var seq15797__$1 = cljs.core.next(seq15797);
var self__5754__auto__ = this;
return self__5754__auto__.cljs$core$IFn$_invoke$arity$variadic(G__15798,seq15797__$1);
}));

/**
 * keyval => key val
 *   Returns a new priority map with supplied
 *   mappings, using the supplied keyfn and comparator.
 */
tailrecursion.priority_map.priority_map_keyfn_by = (function tailrecursion$priority_map$priority_map_keyfn_by(var_args){
var args__5775__auto__ = [];
var len__5769__auto___15936 = arguments.length;
var i__5770__auto___15937 = (0);
while(true){
if((i__5770__auto___15937 < len__5769__auto___15936)){
args__5775__auto__.push((arguments[i__5770__auto___15937]));

var G__15938 = (i__5770__auto___15937 + (1));
i__5770__auto___15937 = G__15938;
continue;
} else {
}
break;
}

var argseq__5776__auto__ = ((((2) < args__5775__auto__.length))?(new cljs.core.IndexedSeq(args__5775__auto__.slice((2)),(0),null)):null);
return tailrecursion.priority_map.priority_map_keyfn_by.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5776__auto__);
});

(tailrecursion.priority_map.priority_map_keyfn_by.cljs$core$IFn$_invoke$arity$variadic = (function (keyfn,comparator,keyvals){
var in$ = cljs.core.seq(keyvals);
var out = tailrecursion.priority_map.pm_empty_keyfn.cljs$core$IFn$_invoke$arity$2(keyfn,comparator);
while(true){
if(in$){
var G__15939 = cljs.core.nnext(in$);
var G__15940 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(out,cljs.core.first(in$),cljs.core.second(in$));
in$ = G__15939;
out = G__15940;
continue;
} else {
return out;
}
break;
}
}));

(tailrecursion.priority_map.priority_map_keyfn_by.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(tailrecursion.priority_map.priority_map_keyfn_by.cljs$lang$applyTo = (function (seq15813){
var G__15814 = cljs.core.first(seq15813);
var seq15813__$1 = cljs.core.next(seq15813);
var G__15815 = cljs.core.first(seq15813__$1);
var seq15813__$2 = cljs.core.next(seq15813__$1);
var self__5754__auto__ = this;
return self__5754__auto__.cljs$core$IFn$_invoke$arity$variadic(G__15814,G__15815,seq15813__$2);
}));


//# sourceMappingURL=tailrecursion.priority_map.js.map
