goog.provide('pz15.db');
if((typeof pz15 !== 'undefined') && (typeof pz15.db !== 'undefined') && (typeof pz15.db.dists !== 'undefined')){
} else {
pz15.db.dists = pz15.walkdist.dists;
}
if((typeof pz15 !== 'undefined') && (typeof pz15.db !== 'undefined') && (typeof pz15.db.UP !== 'undefined')){
} else {
pz15.db.UP = (1);
}
if((typeof pz15 !== 'undefined') && (typeof pz15.db !== 'undefined') && (typeof pz15.db.DOWN !== 'undefined')){
} else {
pz15.db.DOWN = (-1);
}
if((typeof pz15 !== 'undefined') && (typeof pz15.db !== 'undefined') && (typeof pz15.db.LEFT !== 'undefined')){
} else {
pz15.db.LEFT = (10);
}
if((typeof pz15 !== 'undefined') && (typeof pz15.db !== 'undefined') && (typeof pz15.db.RIGHT !== 'undefined')){
} else {
pz15.db.RIGHT = (-10);
}
pz15.db.sum_seq = (function pz15$db$sum_seq(s){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$2(cljs.core._PLUS_,s);
});
pz15.db.count_greater = (function pz15$db$count_greater(n,v){
return pz15.db.sum_seq((function (){var iter__5628__auto__ = (function pz15$db$count_greater_$_iter__26183(s__26184){
return (new cljs.core.LazySeq(null,(function (){
var s__26184__$1 = s__26184;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__26184__$1);
if(temp__5825__auto__){
var s__26184__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__26184__$2)){
var c__5626__auto__ = cljs.core.chunk_first(s__26184__$2);
var size__5627__auto__ = cljs.core.count(c__5626__auto__);
var b__26186 = cljs.core.chunk_buffer(size__5627__auto__);
if((function (){var i__26185 = (0);
while(true){
if((i__26185 < size__5627__auto__)){
var vec__26187 = cljs.core._nth(c__5626__auto__,i__26185);
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26187,(0),null);
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26187,(1),null);
cljs.core.chunk_append(b__26186,(((n > x))?(1):(0)));

var G__26217 = (i__26185 + (1));
i__26185 = G__26217;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__26186),pz15$db$count_greater_$_iter__26183(cljs.core.chunk_rest(s__26184__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__26186),null);
}
} else {
var vec__26190 = cljs.core.first(s__26184__$2);
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26190,(0),null);
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26190,(1),null);
return cljs.core.cons((((n > x))?(1):(0)),pz15$db$count_greater_$_iter__26183(cljs.core.rest(s__26184__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5628__auto__(v);
})());
});
pz15.db.even_perm_QMARK_ = (function pz15$db$even_perm_QMARK_(s){
var v = cljs.core.vec(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2((function (a,b){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(a + (1)),b], null);
}),s));
var s__$1 = pz15.db.sum_seq((function (){var iter__5628__auto__ = (function pz15$db$even_perm_QMARK__$_iter__26193(s__26194){
return (new cljs.core.LazySeq(null,(function (){
var s__26194__$1 = s__26194;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__26194__$1);
if(temp__5825__auto__){
var s__26194__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__26194__$2)){
var c__5626__auto__ = cljs.core.chunk_first(s__26194__$2);
var size__5627__auto__ = cljs.core.count(c__5626__auto__);
var b__26196 = cljs.core.chunk_buffer(size__5627__auto__);
if((function (){var i__26195 = (0);
while(true){
if((i__26195 < size__5627__auto__)){
var vec__26197 = cljs.core._nth(c__5626__auto__,i__26195);
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26197,(0),null);
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26197,(1),null);
cljs.core.chunk_append(b__26196,pz15.db.count_greater(n,cljs.core.subvec.cljs$core$IFn$_invoke$arity$2(v,i)));

var G__26218 = (i__26195 + (1));
i__26195 = G__26218;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__26196),pz15$db$even_perm_QMARK__$_iter__26193(cljs.core.chunk_rest(s__26194__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__26196),null);
}
} else {
var vec__26200 = cljs.core.first(s__26194__$2);
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26200,(0),null);
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26200,(1),null);
return cljs.core.cons(pz15.db.count_greater(n,cljs.core.subvec.cljs$core$IFn$_invoke$arity$2(v,i)),pz15$db$even_perm_QMARK__$_iter__26193(cljs.core.rest(s__26194__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5628__auto__(v);
})());
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.rem(s__$1,(2)),(0));
});
pz15.db.random_state = (function pz15$db$random_state(){
var v = cljs.core.shuffle(cljs.core.range.cljs$core$IFn$_invoke$arity$1((16)));
while(true){
var zero = cljs.core.quot(v.indexOf((0)),(4));
var f = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(((function (v,zero){
return (function (x){
return (x > (0));
});})(v,zero))
,v);
if(((((pz15.db.even_perm_QMARK_(f)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.rem((zero + (1)),(2)),(0))))) || ((((!(pz15.db.even_perm_QMARK_(f)))) && ((cljs.core.rem((zero + (1)),(2)) > (0))))))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(((function (v,zero,f){
return (function (x){
return cljs.core.zipmap(x,cljs.core.range.cljs$core$IFn$_invoke$arity$1((4)));
});})(v,zero,f))
,cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(cljs.core.vec,cljs.core.partition.cljs$core$IFn$_invoke$arity$2((4),v))),new cljs.core.Keyword(null,"zero","zero",-858964576),zero], null);
} else {
var G__26219 = cljs.core.shuffle(cljs.core.range.cljs$core$IFn$_invoke$arity$1((16)));
v = G__26219;
continue;
}
break;
}
});
if((typeof pz15 !== 'undefined') && (typeof pz15.db !== 'undefined') && (typeof pz15.db.target_state !== 'undefined')){
} else {
pz15.db.target_state = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (x){
return cljs.core.zipmap(x,cljs.core.range.cljs$core$IFn$_invoke$arity$1((4)));
}),cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(cljs.core.vec,cljs.core.partition.cljs$core$IFn$_invoke$arity$2((4),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (x){
return cljs.core.rem((x + (1)),(16));
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1((16)))))),new cljs.core.Keyword(null,"zero","zero",-858964576),(3)], null);
}
pz15.db.swap_elts = (function pz15$db$swap_elts(v,i1,i2){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(v,i2,(v.cljs$core$IFn$_invoke$arity$1 ? v.cljs$core$IFn$_invoke$arity$1(i1) : v.call(null,i1)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i1,(v.cljs$core$IFn$_invoke$arity$1 ? v.cljs$core$IFn$_invoke$arity$1(i2) : v.call(null,i2))], 0));
});
pz15.db.inside_QMARK_ = (function pz15$db$inside_QMARK_(x){
return (((x >= (0))) && ((x < (4))));
});
pz15.db.sort_row_by_value = (function pz15$db$sort_row_by_value(row){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (a){
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(1));
}),cljs.core.vec(row)));
});
pz15.db.switch_hor = (function pz15$db$switch_hor(board,zero,pos){
var zero_row = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(board,zero);
var zero_pos = cljs.core.get.cljs$core$IFn$_invoke$arity$2(zero_row,(0));
var a = cljs.core.vec(zero_row);
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,pos);
var y = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,zero_pos);
var vec__26203 = x;
var n1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26203,(0),null);
var i1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26203,(1),null);
var vec__26206 = y;
var n2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26206,(0),null);
var i2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26206,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(board,zero,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(a,i1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [n2,i1], null)),i2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [n1,i2], null))));
});
pz15.db.switch_vert = (function pz15$db$switch_vert(board,zero,pos){
var vv = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(cljs.core.vec,board);
var zero_pos = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(board,zero),(0));
var zero_row = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(vv,zero);
var row = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(vv,pos);
var vec__26209 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(zero_row,zero_pos);
var n1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26209,(0),null);
var i1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26209,(1),null);
var vec__26212 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(row,zero_pos);
var n2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26212,(0),null);
var i2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26212,(1),null);
var new_zero_row = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(zero_row,i1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [n2,i2], null)));
var new_row = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(row,i1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [n1,i1], null)));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(board,zero,new_zero_row),pos,new_row);
});
pz15.db.next_state_for_action = (function pz15$db$next_state_for_action(p__26215,action){
var map__26216 = p__26215;
var map__26216__$1 = cljs.core.__destructure_map(map__26216);
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26216__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
var zero = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26216__$1,new cljs.core.Keyword(null,"zero","zero",-858964576));
var zero_row = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(board,zero);
var zero_pos = cljs.core.get.cljs$core$IFn$_invoke$arity$2(zero_row,(0));
var next_s = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(action,(1)))?((pz15.db.inside_QMARK_((zero + (1))))?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),pz15.db.switch_vert(board,zero,(zero + (1))),new cljs.core.Keyword(null,"zero","zero",-858964576),(zero + (1))], null):null):((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(action,(-1)))?((pz15.db.inside_QMARK_((zero - (1))))?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),pz15.db.switch_vert(board,zero,(zero - (1))),new cljs.core.Keyword(null,"zero","zero",-858964576),(zero - (1))], null):null):((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(action,(10)))?((pz15.db.inside_QMARK_((zero_pos + (1))))?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),pz15.db.switch_hor(board,zero,(zero_pos + (1))),new cljs.core.Keyword(null,"zero","zero",-858964576),zero], null):null):((pz15.db.inside_QMARK_((zero_pos - (1))))?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),pz15.db.switch_hor(board,zero,(zero_pos - (1))),new cljs.core.Keyword(null,"zero","zero",-858964576),zero], null):null)
)));
if((!((next_s == null)))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(pz15.db.sort_row_by_value,new cljs.core.Keyword(null,"board","board",-1907017633).cljs$core$IFn$_invoke$arity$1(next_s)),new cljs.core.Keyword(null,"zero","zero",-858964576),new cljs.core.Keyword(null,"zero","zero",-858964576).cljs$core$IFn$_invoke$arity$1(next_s)], null);
} else {
return null;
}
});
pz15.db.move_right = (function pz15$db$move_right(s){
var new_state = pz15.db.next_state_for_action(s,(-10));
if((!((new_state == null)))){
return new_state;
} else {
return s;
}
});
pz15.db.move_left = (function pz15$db$move_left(s){
var new_state = pz15.db.next_state_for_action(s,(10));
if((!((new_state == null)))){
return new_state;
} else {
return s;
}
});
pz15.db.move_down = (function pz15$db$move_down(s){
var new_state = pz15.db.next_state_for_action(s,(-1));
if((!((new_state == null)))){
return new_state;
} else {
return s;
}
});
pz15.db.move_up = (function pz15$db$move_up(s){
var new_state = pz15.db.next_state_for_action(s,(1));
if((!((new_state == null)))){
return new_state;
} else {
return s;
}
});
pz15.db.default_db = new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"name","name",1843675177),"re-frame",new cljs.core.Keyword(null,"state","state",-1988618099),pz15.db.random_state(),new cljs.core.Keyword(null,"solution","solution",-1727231491),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"solving","solving",-175043197),false,new cljs.core.Keyword(null,"need-to-solve","need-to-solve",-258791151),false,new cljs.core.Keyword(null,"bfs-state","bfs-state",1878673491),null], null);

//# sourceMappingURL=pz15.db.js.map
