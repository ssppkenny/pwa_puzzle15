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
return cljs.core.seq((function (){var iter__5628__auto__ = (function tailrecursion$priority_map$iter__25548(s__25549){
return (new cljs.core.LazySeq(null,(function (){
var s__25549__$1 = s__25549;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__25549__$1);
if(temp__5825__auto__){
var xs__6385__auto__ = temp__5825__auto__;
var vec__25554 = cljs.core.first(xs__6385__auto__);
var priority = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25554,(0),null);
var item_set = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25554,(1),null);
var iterys__5624__auto__ = ((function (s__25549__$1,vec__25554,priority,item_set,xs__6385__auto__,temp__5825__auto__,coll__$1){
return (function tailrecursion$priority_map$iter__25548_$_iter__25550(s__25551){
return (new cljs.core.LazySeq(null,((function (s__25549__$1,vec__25554,priority,item_set,xs__6385__auto__,temp__5825__auto__,coll__$1){
return (function (){
var s__25551__$1 = s__25551;
while(true){
var temp__5825__auto____$1 = cljs.core.seq(s__25551__$1);
if(temp__5825__auto____$1){
var s__25551__$2 = temp__5825__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__25551__$2)){
var c__5626__auto__ = cljs.core.chunk_first(s__25551__$2);
var size__5627__auto__ = cljs.core.count(c__5626__auto__);
var b__25553 = cljs.core.chunk_buffer(size__5627__auto__);
if((function (){var i__25552 = (0);
while(true){
if((i__25552 < size__5627__auto__)){
var item = cljs.core._nth(c__5626__auto__,i__25552);
cljs.core.chunk_append(b__25553,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,(self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1 ? self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1(item) : self__.item__GT_priority.call(null,item))], null));

var G__25615 = (i__25552 + (1));
i__25552 = G__25615;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__25553),tailrecursion$priority_map$iter__25548_$_iter__25550(cljs.core.chunk_rest(s__25551__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__25553),null);
}
} else {
var item = cljs.core.first(s__25551__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,(self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1 ? self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1(item) : self__.item__GT_priority.call(null,item))], null),tailrecursion$priority_map$iter__25548_$_iter__25550(cljs.core.rest(s__25551__$2)));
}
} else {
return null;
}
break;
}
});})(s__25549__$1,vec__25554,priority,item_set,xs__6385__auto__,temp__5825__auto__,coll__$1))
,null,null));
});})(s__25549__$1,vec__25554,priority,item_set,xs__6385__auto__,temp__5825__auto__,coll__$1))
;
var fs__5625__auto__ = cljs.core.seq(iterys__5624__auto__(item_set));
if(fs__5625__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5625__auto__,tailrecursion$priority_map$iter__25548(cljs.core.rest(s__25549__$1)));
} else {
var G__25616 = cljs.core.rest(s__25549__$1);
s__25549__$1 = G__25616;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5628__auto__(cljs.core.rseq(self__.priority__GT_set_of_items));
})());
} else {
return cljs.core.seq((function (){var iter__5628__auto__ = (function tailrecursion$priority_map$iter__25557(s__25558){
return (new cljs.core.LazySeq(null,(function (){
var s__25558__$1 = s__25558;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__25558__$1);
if(temp__5825__auto__){
var xs__6385__auto__ = temp__5825__auto__;
var vec__25563 = cljs.core.first(xs__6385__auto__);
var priority = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25563,(0),null);
var item_set = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25563,(1),null);
var iterys__5624__auto__ = ((function (s__25558__$1,vec__25563,priority,item_set,xs__6385__auto__,temp__5825__auto__,coll__$1){
return (function tailrecursion$priority_map$iter__25557_$_iter__25559(s__25560){
return (new cljs.core.LazySeq(null,((function (s__25558__$1,vec__25563,priority,item_set,xs__6385__auto__,temp__5825__auto__,coll__$1){
return (function (){
var s__25560__$1 = s__25560;
while(true){
var temp__5825__auto____$1 = cljs.core.seq(s__25560__$1);
if(temp__5825__auto____$1){
var s__25560__$2 = temp__5825__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__25560__$2)){
var c__5626__auto__ = cljs.core.chunk_first(s__25560__$2);
var size__5627__auto__ = cljs.core.count(c__5626__auto__);
var b__25562 = cljs.core.chunk_buffer(size__5627__auto__);
if((function (){var i__25561 = (0);
while(true){
if((i__25561 < size__5627__auto__)){
var item = cljs.core._nth(c__5626__auto__,i__25561);
cljs.core.chunk_append(b__25562,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,priority], null));

var G__25617 = (i__25561 + (1));
i__25561 = G__25617;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__25562),tailrecursion$priority_map$iter__25557_$_iter__25559(cljs.core.chunk_rest(s__25560__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__25562),null);
}
} else {
var item = cljs.core.first(s__25560__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,priority], null),tailrecursion$priority_map$iter__25557_$_iter__25559(cljs.core.rest(s__25560__$2)));
}
} else {
return null;
}
break;
}
});})(s__25558__$1,vec__25563,priority,item_set,xs__6385__auto__,temp__5825__auto__,coll__$1))
,null,null));
});})(s__25558__$1,vec__25563,priority,item_set,xs__6385__auto__,temp__5825__auto__,coll__$1))
;
var fs__5625__auto__ = cljs.core.seq(iterys__5624__auto__(item_set));
if(fs__5625__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5625__auto__,tailrecursion$priority_map$iter__25557(cljs.core.rest(s__25558__$1)));
} else {
var G__25618 = cljs.core.rest(s__25558__$1);
s__25558__$1 = G__25618;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5628__auto__(cljs.core.rseq(self__.priority__GT_set_of_items));
})());
}
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$IHash$_hash$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
var h__5251__auto__ = self__.__hash;
if((!((h__5251__auto__ == null)))){
return h__5251__auto__;
} else {
var h__5251__auto____$1 = cljs.core.hash_unordered_coll(this$__$1);
(self__.__hash = h__5251__auto____$1);

return h__5251__auto____$1;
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
var temp__5823__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.item__GT_priority,item,null);
if(cljs.core.truth_(temp__5823__auto__)){
var current_priority = temp__5823__auto__;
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
return cljs.core.seq((function (){var iter__5628__auto__ = (function tailrecursion$priority_map$iter__25566(s__25567){
return (new cljs.core.LazySeq(null,(function (){
var s__25567__$1 = s__25567;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__25567__$1);
if(temp__5825__auto__){
var xs__6385__auto__ = temp__5825__auto__;
var vec__25572 = cljs.core.first(xs__6385__auto__);
var priority = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25572,(0),null);
var item_set = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25572,(1),null);
var iterys__5624__auto__ = ((function (s__25567__$1,vec__25572,priority,item_set,xs__6385__auto__,temp__5825__auto__,this$__$1){
return (function tailrecursion$priority_map$iter__25566_$_iter__25568(s__25569){
return (new cljs.core.LazySeq(null,((function (s__25567__$1,vec__25572,priority,item_set,xs__6385__auto__,temp__5825__auto__,this$__$1){
return (function (){
var s__25569__$1 = s__25569;
while(true){
var temp__5825__auto____$1 = cljs.core.seq(s__25569__$1);
if(temp__5825__auto____$1){
var s__25569__$2 = temp__5825__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__25569__$2)){
var c__5626__auto__ = cljs.core.chunk_first(s__25569__$2);
var size__5627__auto__ = cljs.core.count(c__5626__auto__);
var b__25571 = cljs.core.chunk_buffer(size__5627__auto__);
if((function (){var i__25570 = (0);
while(true){
if((i__25570 < size__5627__auto__)){
var item = cljs.core._nth(c__5626__auto__,i__25570);
cljs.core.chunk_append(b__25571,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,(self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1 ? self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1(item) : self__.item__GT_priority.call(null,item))], null));

var G__25619 = (i__25570 + (1));
i__25570 = G__25619;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__25571),tailrecursion$priority_map$iter__25566_$_iter__25568(cljs.core.chunk_rest(s__25569__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__25571),null);
}
} else {
var item = cljs.core.first(s__25569__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,(self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1 ? self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1(item) : self__.item__GT_priority.call(null,item))], null),tailrecursion$priority_map$iter__25566_$_iter__25568(cljs.core.rest(s__25569__$2)));
}
} else {
return null;
}
break;
}
});})(s__25567__$1,vec__25572,priority,item_set,xs__6385__auto__,temp__5825__auto__,this$__$1))
,null,null));
});})(s__25567__$1,vec__25572,priority,item_set,xs__6385__auto__,temp__5825__auto__,this$__$1))
;
var fs__5625__auto__ = cljs.core.seq(iterys__5624__auto__(item_set));
if(fs__5625__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5625__auto__,tailrecursion$priority_map$iter__25566(cljs.core.rest(s__25567__$1)));
} else {
var G__25620 = cljs.core.rest(s__25567__$1);
s__25567__$1 = G__25620;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5628__auto__(self__.priority__GT_set_of_items);
})());
} else {
return cljs.core.seq((function (){var iter__5628__auto__ = (function tailrecursion$priority_map$iter__25575(s__25576){
return (new cljs.core.LazySeq(null,(function (){
var s__25576__$1 = s__25576;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__25576__$1);
if(temp__5825__auto__){
var xs__6385__auto__ = temp__5825__auto__;
var vec__25581 = cljs.core.first(xs__6385__auto__);
var priority = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25581,(0),null);
var item_set = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25581,(1),null);
var iterys__5624__auto__ = ((function (s__25576__$1,vec__25581,priority,item_set,xs__6385__auto__,temp__5825__auto__,this$__$1){
return (function tailrecursion$priority_map$iter__25575_$_iter__25577(s__25578){
return (new cljs.core.LazySeq(null,((function (s__25576__$1,vec__25581,priority,item_set,xs__6385__auto__,temp__5825__auto__,this$__$1){
return (function (){
var s__25578__$1 = s__25578;
while(true){
var temp__5825__auto____$1 = cljs.core.seq(s__25578__$1);
if(temp__5825__auto____$1){
var s__25578__$2 = temp__5825__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__25578__$2)){
var c__5626__auto__ = cljs.core.chunk_first(s__25578__$2);
var size__5627__auto__ = cljs.core.count(c__5626__auto__);
var b__25580 = cljs.core.chunk_buffer(size__5627__auto__);
if((function (){var i__25579 = (0);
while(true){
if((i__25579 < size__5627__auto__)){
var item = cljs.core._nth(c__5626__auto__,i__25579);
cljs.core.chunk_append(b__25580,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,priority], null));

var G__25621 = (i__25579 + (1));
i__25579 = G__25621;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__25580),tailrecursion$priority_map$iter__25575_$_iter__25577(cljs.core.chunk_rest(s__25578__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__25580),null);
}
} else {
var item = cljs.core.first(s__25578__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,priority], null),tailrecursion$priority_map$iter__25575_$_iter__25577(cljs.core.rest(s__25578__$2)));
}
} else {
return null;
}
break;
}
});})(s__25576__$1,vec__25581,priority,item_set,xs__6385__auto__,temp__5825__auto__,this$__$1))
,null,null));
});})(s__25576__$1,vec__25581,priority,item_set,xs__6385__auto__,temp__5825__auto__,this$__$1))
;
var fs__5625__auto__ = cljs.core.seq(iterys__5624__auto__(item_set));
if(fs__5625__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5625__auto__,tailrecursion$priority_map$iter__25575(cljs.core.rest(s__25576__$1)));
} else {
var G__25622 = cljs.core.rest(s__25576__$1);
s__25576__$1 = G__25622;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5628__auto__(self__.priority__GT_set_of_items);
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

(tailrecursion.priority_map.PersistentPriorityMap.prototype.call = (function (unused__2343__auto__){
var self__ = this;
var self__ = this;
var G__25584 = (arguments.length - (1));
switch (G__25584) {
case (1):
return self__.cljs$core$IFn$_invoke$arity$1((arguments[(1)]));

break;
case (2):
return self__.cljs$core$IFn$_invoke$arity$2((arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error((""+"Invalid arity: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((arguments.length - (1))))));

}
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.apply = (function (self__,args25547){
var self__ = this;
var self____$1 = this;
return self____$1.call.apply(self____$1,[self____$1].concat(cljs.core.aclone(args25547)));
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
var fexpr__25585 = (cljs.core.truth_(ascending_QMARK_)?cljs.core.seq:cljs.core.rseq);
return (fexpr__25585.cljs$core$IFn$_invoke$arity$1 ? fexpr__25585.cljs$core$IFn$_invoke$arity$1(this$__$1) : fexpr__25585.call(null,this$__$1));
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$ISorted$_sorted_seq_from$arity$3 = (function (this$,k,ascending_QMARK_){
var self__ = this;
var this$__$1 = this;
var sets = (cljs.core.truth_(ascending_QMARK_)?cljs.core.subseq.cljs$core$IFn$_invoke$arity$3(self__.priority__GT_set_of_items,cljs.core._GT__EQ_,k):cljs.core.rsubseq.cljs$core$IFn$_invoke$arity$3(self__.priority__GT_set_of_items,cljs.core._LT__EQ_,k));
if(cljs.core.truth_(self__.keyfn)){
return cljs.core.seq((function (){var iter__5628__auto__ = (function tailrecursion$priority_map$iter__25586(s__25587){
return (new cljs.core.LazySeq(null,(function (){
var s__25587__$1 = s__25587;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__25587__$1);
if(temp__5825__auto__){
var xs__6385__auto__ = temp__5825__auto__;
var vec__25592 = cljs.core.first(xs__6385__auto__);
var priority = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25592,(0),null);
var item_set = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25592,(1),null);
var iterys__5624__auto__ = ((function (s__25587__$1,vec__25592,priority,item_set,xs__6385__auto__,temp__5825__auto__,sets,this$__$1){
return (function tailrecursion$priority_map$iter__25586_$_iter__25588(s__25589){
return (new cljs.core.LazySeq(null,((function (s__25587__$1,vec__25592,priority,item_set,xs__6385__auto__,temp__5825__auto__,sets,this$__$1){
return (function (){
var s__25589__$1 = s__25589;
while(true){
var temp__5825__auto____$1 = cljs.core.seq(s__25589__$1);
if(temp__5825__auto____$1){
var s__25589__$2 = temp__5825__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__25589__$2)){
var c__5626__auto__ = cljs.core.chunk_first(s__25589__$2);
var size__5627__auto__ = cljs.core.count(c__5626__auto__);
var b__25591 = cljs.core.chunk_buffer(size__5627__auto__);
if((function (){var i__25590 = (0);
while(true){
if((i__25590 < size__5627__auto__)){
var item = cljs.core._nth(c__5626__auto__,i__25590);
cljs.core.chunk_append(b__25591,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,(self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1 ? self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1(item) : self__.item__GT_priority.call(null,item))], null));

var G__25629 = (i__25590 + (1));
i__25590 = G__25629;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__25591),tailrecursion$priority_map$iter__25586_$_iter__25588(cljs.core.chunk_rest(s__25589__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__25591),null);
}
} else {
var item = cljs.core.first(s__25589__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,(self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1 ? self__.item__GT_priority.cljs$core$IFn$_invoke$arity$1(item) : self__.item__GT_priority.call(null,item))], null),tailrecursion$priority_map$iter__25586_$_iter__25588(cljs.core.rest(s__25589__$2)));
}
} else {
return null;
}
break;
}
});})(s__25587__$1,vec__25592,priority,item_set,xs__6385__auto__,temp__5825__auto__,sets,this$__$1))
,null,null));
});})(s__25587__$1,vec__25592,priority,item_set,xs__6385__auto__,temp__5825__auto__,sets,this$__$1))
;
var fs__5625__auto__ = cljs.core.seq(iterys__5624__auto__(item_set));
if(fs__5625__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5625__auto__,tailrecursion$priority_map$iter__25586(cljs.core.rest(s__25587__$1)));
} else {
var G__25633 = cljs.core.rest(s__25587__$1);
s__25587__$1 = G__25633;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5628__auto__(sets);
})());
} else {
return cljs.core.seq((function (){var iter__5628__auto__ = (function tailrecursion$priority_map$iter__25595(s__25596){
return (new cljs.core.LazySeq(null,(function (){
var s__25596__$1 = s__25596;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__25596__$1);
if(temp__5825__auto__){
var xs__6385__auto__ = temp__5825__auto__;
var vec__25601 = cljs.core.first(xs__6385__auto__);
var priority = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25601,(0),null);
var item_set = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25601,(1),null);
var iterys__5624__auto__ = ((function (s__25596__$1,vec__25601,priority,item_set,xs__6385__auto__,temp__5825__auto__,sets,this$__$1){
return (function tailrecursion$priority_map$iter__25595_$_iter__25597(s__25598){
return (new cljs.core.LazySeq(null,((function (s__25596__$1,vec__25601,priority,item_set,xs__6385__auto__,temp__5825__auto__,sets,this$__$1){
return (function (){
var s__25598__$1 = s__25598;
while(true){
var temp__5825__auto____$1 = cljs.core.seq(s__25598__$1);
if(temp__5825__auto____$1){
var s__25598__$2 = temp__5825__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__25598__$2)){
var c__5626__auto__ = cljs.core.chunk_first(s__25598__$2);
var size__5627__auto__ = cljs.core.count(c__5626__auto__);
var b__25600 = cljs.core.chunk_buffer(size__5627__auto__);
if((function (){var i__25599 = (0);
while(true){
if((i__25599 < size__5627__auto__)){
var item = cljs.core._nth(c__5626__auto__,i__25599);
cljs.core.chunk_append(b__25600,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,priority], null));

var G__25634 = (i__25599 + (1));
i__25599 = G__25634;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__25600),tailrecursion$priority_map$iter__25595_$_iter__25597(cljs.core.chunk_rest(s__25598__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__25600),null);
}
} else {
var item = cljs.core.first(s__25598__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [item,priority], null),tailrecursion$priority_map$iter__25595_$_iter__25597(cljs.core.rest(s__25598__$2)));
}
} else {
return null;
}
break;
}
});})(s__25596__$1,vec__25601,priority,item_set,xs__6385__auto__,temp__5825__auto__,sets,this$__$1))
,null,null));
});})(s__25596__$1,vec__25601,priority,item_set,xs__6385__auto__,temp__5825__auto__,sets,this$__$1))
;
var fs__5625__auto__ = cljs.core.seq(iterys__5624__auto__(item_set));
if(fs__5625__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5625__auto__,tailrecursion$priority_map$iter__25595(cljs.core.rest(s__25596__$1)));
} else {
var G__25635 = cljs.core.rest(s__25596__$1);
s__25596__$1 = G__25635;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5628__auto__(sets);
})());
}
}));

(tailrecursion.priority_map.PersistentPriorityMap.prototype.cljs$core$ISorted$_entry_key$arity$2 = (function (this$,entry){
var self__ = this;
var this$__$1 = this;
var G__25604 = cljs.core.val(entry);
return (self__.keyfn.cljs$core$IFn$_invoke$arity$1 ? self__.keyfn.cljs$core$IFn$_invoke$arity$1(G__25604) : self__.keyfn.call(null,G__25604));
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

(tailrecursion.priority_map.PersistentPriorityMap.cljs$lang$ctorPrWriter = (function (this__5434__auto__,writer__5435__auto__,opt__5436__auto__){
return cljs.core._write(writer__5435__auto__,"tailrecursion.priority-map/PersistentPriorityMap");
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
var G__25606 = arguments.length;
switch (G__25606) {
case 1:
return tailrecursion.priority_map.pm_empty_keyfn.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return tailrecursion.priority_map.pm_empty_keyfn.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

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
var args__5882__auto__ = [];
var len__5876__auto___25644 = arguments.length;
var i__5877__auto___25645 = (0);
while(true){
if((i__5877__auto___25645 < len__5876__auto___25644)){
args__5882__auto__.push((arguments[i__5877__auto___25645]));

var G__25646 = (i__5877__auto___25645 + (1));
i__5877__auto___25645 = G__25646;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((0) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((0)),(0),null)):null);
return tailrecursion.priority_map.priority_map.cljs$core$IFn$_invoke$arity$variadic(argseq__5883__auto__);
});

(tailrecursion.priority_map.priority_map.cljs$core$IFn$_invoke$arity$variadic = (function (keyvals){
var in$ = cljs.core.seq(keyvals);
var out = tailrecursion.priority_map.PersistentPriorityMap.EMPTY;
while(true){
if(in$){
var G__25654 = cljs.core.nnext(in$);
var G__25655 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(out,cljs.core.first(in$),cljs.core.second(in$));
in$ = G__25654;
out = G__25655;
continue;
} else {
return out;
}
break;
}
}));

(tailrecursion.priority_map.priority_map.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(tailrecursion.priority_map.priority_map.cljs$lang$applyTo = (function (seq25607){
var self__5862__auto__ = this;
return self__5862__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq25607));
}));

/**
 * keyval => key val
 *   Returns a new priority map with supplied
 *   mappings, using the supplied comparator.
 */
tailrecursion.priority_map.priority_map_by = (function tailrecursion$priority_map$priority_map_by(var_args){
var args__5882__auto__ = [];
var len__5876__auto___25660 = arguments.length;
var i__5877__auto___25661 = (0);
while(true){
if((i__5877__auto___25661 < len__5876__auto___25660)){
args__5882__auto__.push((arguments[i__5877__auto___25661]));

var G__25662 = (i__5877__auto___25661 + (1));
i__5877__auto___25661 = G__25662;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((1) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((1)),(0),null)):null);
return tailrecursion.priority_map.priority_map_by.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5883__auto__);
});

(tailrecursion.priority_map.priority_map_by.cljs$core$IFn$_invoke$arity$variadic = (function (comparator,keyvals){
var in$ = cljs.core.seq(keyvals);
var out = tailrecursion.priority_map.pm_empty_by(comparator);
while(true){
if(in$){
var G__25663 = cljs.core.nnext(in$);
var G__25664 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(out,cljs.core.first(in$),cljs.core.second(in$));
in$ = G__25663;
out = G__25664;
continue;
} else {
return out;
}
break;
}
}));

(tailrecursion.priority_map.priority_map_by.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(tailrecursion.priority_map.priority_map_by.cljs$lang$applyTo = (function (seq25608){
var G__25609 = cljs.core.first(seq25608);
var seq25608__$1 = cljs.core.next(seq25608);
var self__5861__auto__ = this;
return self__5861__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25609,seq25608__$1);
}));

/**
 * keyval => key val
 *   Returns a new priority map with supplied
 *   mappings, using the supplied keyfn.
 */
tailrecursion.priority_map.priority_map_keyfn = (function tailrecursion$priority_map$priority_map_keyfn(var_args){
var args__5882__auto__ = [];
var len__5876__auto___25665 = arguments.length;
var i__5877__auto___25666 = (0);
while(true){
if((i__5877__auto___25666 < len__5876__auto___25665)){
args__5882__auto__.push((arguments[i__5877__auto___25666]));

var G__25670 = (i__5877__auto___25666 + (1));
i__5877__auto___25666 = G__25670;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((1) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((1)),(0),null)):null);
return tailrecursion.priority_map.priority_map_keyfn.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5883__auto__);
});

(tailrecursion.priority_map.priority_map_keyfn.cljs$core$IFn$_invoke$arity$variadic = (function (keyfn,keyvals){
var in$ = cljs.core.seq(keyvals);
var out = tailrecursion.priority_map.pm_empty_keyfn.cljs$core$IFn$_invoke$arity$1(keyfn);
while(true){
if(in$){
var G__25671 = cljs.core.nnext(in$);
var G__25672 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(out,cljs.core.first(in$),cljs.core.second(in$));
in$ = G__25671;
out = G__25672;
continue;
} else {
return out;
}
break;
}
}));

(tailrecursion.priority_map.priority_map_keyfn.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(tailrecursion.priority_map.priority_map_keyfn.cljs$lang$applyTo = (function (seq25610){
var G__25611 = cljs.core.first(seq25610);
var seq25610__$1 = cljs.core.next(seq25610);
var self__5861__auto__ = this;
return self__5861__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25611,seq25610__$1);
}));

/**
 * keyval => key val
 *   Returns a new priority map with supplied
 *   mappings, using the supplied keyfn and comparator.
 */
tailrecursion.priority_map.priority_map_keyfn_by = (function tailrecursion$priority_map$priority_map_keyfn_by(var_args){
var args__5882__auto__ = [];
var len__5876__auto___25680 = arguments.length;
var i__5877__auto___25681 = (0);
while(true){
if((i__5877__auto___25681 < len__5876__auto___25680)){
args__5882__auto__.push((arguments[i__5877__auto___25681]));

var G__25682 = (i__5877__auto___25681 + (1));
i__5877__auto___25681 = G__25682;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((2) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((2)),(0),null)):null);
return tailrecursion.priority_map.priority_map_keyfn_by.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5883__auto__);
});

(tailrecursion.priority_map.priority_map_keyfn_by.cljs$core$IFn$_invoke$arity$variadic = (function (keyfn,comparator,keyvals){
var in$ = cljs.core.seq(keyvals);
var out = tailrecursion.priority_map.pm_empty_keyfn.cljs$core$IFn$_invoke$arity$2(keyfn,comparator);
while(true){
if(in$){
var G__25683 = cljs.core.nnext(in$);
var G__25684 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(out,cljs.core.first(in$),cljs.core.second(in$));
in$ = G__25683;
out = G__25684;
continue;
} else {
return out;
}
break;
}
}));

(tailrecursion.priority_map.priority_map_keyfn_by.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(tailrecursion.priority_map.priority_map_keyfn_by.cljs$lang$applyTo = (function (seq25612){
var G__25613 = cljs.core.first(seq25612);
var seq25612__$1 = cljs.core.next(seq25612);
var G__25614 = cljs.core.first(seq25612__$1);
var seq25612__$2 = cljs.core.next(seq25612__$1);
var self__5861__auto__ = this;
return self__5861__auto__.cljs$core$IFn$_invoke$arity$variadic(G__25613,G__25614,seq25612__$2);
}));


//# sourceMappingURL=tailrecursion.priority_map.js.map
