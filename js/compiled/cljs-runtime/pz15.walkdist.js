goog.provide('pz15.walkdist');
pz15.walkdist.UP = (1);
pz15.walkdist.DOWN = (-1);
pz15.walkdist.inside_QMARK_ = (function pz15$walkdist$inside_QMARK_(x){
return (((x >= (0))) && ((x < (4))));
});
pz15.walkdist.target_state = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (x){
return cljs.core.zipmap(x,cljs.core.range.cljs$core$IFn$_invoke$arity$1((4)));
}),cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(cljs.core.vec,cljs.core.partition.cljs$core$IFn$_invoke$arity$2((4),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (x){
return cljs.core.rem((x + (1)),(16));
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1((16)))))),new cljs.core.Keyword(null,"zero","zero",-858964576),(3)], null);
pz15.walkdist.inc_map = (function pz15$walkdist$inc_map(m,k){
var v = cljs.core.get.cljs$core$IFn$_invoke$arity$3(m,k,(0));
if((v > (1))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m,k,(v - (1))),(0),(1));
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(m,k),(0),(1));
}
});
pz15.walkdist.change_zero_row = (function pz15$walkdist$change_zero_row(m,k){
var v = cljs.core.get.cljs$core$IFn$_invoke$arity$3(m,k,(0));
if((v > (0))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(m,(0)),k,(v + (1)));
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(m,(0)),k,(1));
}
});
pz15.walkdist.map_values = (function pz15$walkdist$map_values(f,m){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__25624){
var vec__25625 = p__25624;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25625,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25625,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [k,(f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(v) : f.call(null,v))], null);
}),m));
});
pz15.walkdist.with_index = (function pz15$walkdist$with_index(p__25628){
var vec__25630 = p__25628;
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25630,(0),null);
var y = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25630,(1),null);
var v = vec__25630;
return pz15.walkdist.map_values((function (a){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [x,a], null);
}),y);
});
pz15.walkdist.state_coords = (function pz15$walkdist$state_coords(s){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(pz15.walkdist.with_index,cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (x){
return x;
}),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,new cljs.core.Keyword(null,"board","board",-1907017633).cljs$core$IFn$_invoke$arity$1(s)))));
});
pz15.walkdist.transpose_coords = (function pz15$walkdist$transpose_coords(coords){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__25636){
var vec__25637 = p__25636;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25637,(0),null);
var vec__25640 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25637,(1),null);
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25640,(0),null);
var y = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25640,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [n,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [y,x], null)], null);
}),coords);
});
pz15.walkdist.transpose_state = (function pz15$walkdist$transpose_state(s){
var coords = pz15.walkdist.state_coords(s);
var new_zero = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(coords,(0)),(1));
var new_board = (function (){var tc = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.sorted_map(),cljs.core.seq(cljs.core.group_by((function (p__25647){
var vec__25648 = p__25647;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25648,(0),null);
var vec__25651 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25648,(1),null);
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25651,(0),null);
var y = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25651,(1),null);
return x;
}),pz15.walkdist.transpose_coords(coords))));
var iter__5628__auto__ = (function pz15$walkdist$transpose_state_$_iter__25656(s__25657){
return (new cljs.core.LazySeq(null,(function (){
var s__25657__$1 = s__25657;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__25657__$1);
if(temp__5825__auto__){
var s__25657__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__25657__$2)){
var c__5626__auto__ = cljs.core.chunk_first(s__25657__$2);
var size__5627__auto__ = cljs.core.count(c__5626__auto__);
var b__25659 = cljs.core.chunk_buffer(size__5627__auto__);
if((function (){var i__25658 = (0);
while(true){
if((i__25658 < size__5627__auto__)){
var vec__25667 = cljs.core._nth(c__5626__auto__,i__25658);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25667,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25667,(1),null);
cljs.core.chunk_append(b__25659,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(((function (i__25658,vec__25667,k,v,c__5626__auto__,size__5627__auto__,b__25659,s__25657__$2,temp__5825__auto__,tc,coords,new_zero){
return (function (p__25673){
var vec__25674 = p__25673;
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25674,(0),null);
var vec__25677 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25674,(1),null);
var a = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25677,(0),null);
var b = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25677,(1),null);
return cljs.core.PersistentArrayMap.createAsIfByAssoc([x,b]);
});})(i__25658,vec__25667,k,v,c__5626__auto__,size__5627__auto__,b__25659,s__25657__$2,temp__5825__auto__,tc,coords,new_zero))
,v)));

var G__25747 = (i__25658 + (1));
i__25658 = G__25747;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__25659),pz15$walkdist$transpose_state_$_iter__25656(cljs.core.chunk_rest(s__25657__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__25659),null);
}
} else {
var vec__25685 = cljs.core.first(s__25657__$2);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25685,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25685,(1),null);
return cljs.core.cons(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(((function (vec__25685,k,v,s__25657__$2,temp__5825__auto__,tc,coords,new_zero){
return (function (p__25688){
var vec__25689 = p__25688;
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25689,(0),null);
var vec__25692 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25689,(1),null);
var a = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25692,(0),null);
var b = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25692,(1),null);
return cljs.core.PersistentArrayMap.createAsIfByAssoc([x,b]);
});})(vec__25685,k,v,s__25657__$2,temp__5825__auto__,tc,coords,new_zero))
,v)),pz15$walkdist$transpose_state_$_iter__25656(cljs.core.rest(s__25657__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5628__auto__(tc);
})();
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),new_board,new cljs.core.Keyword(null,"zero","zero",-858964576),new_zero], null);
});
pz15.walkdist.sum_seq = (function pz15$walkdist$sum_seq(s){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$2(cljs.core._PLUS_,s);
});
pz15.walkdist.num_to_row = (function pz15$walkdist$num_to_row(n){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(n,(0))){
return (0);
} else {
return (cljs.core.quot((n - (1)),(4)) + (1));
}
});
pz15.walkdist.num_to_col = (function pz15$walkdist$num_to_col(n){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(n,(0))){
return (0);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.rem(n,(4)),(0))){
return (4);
} else {
return cljs.core.rem(n,(4));
}
}
});
pz15.walkdist.row_to_freqs = (function pz15$walkdist$row_to_freqs(row){
return cljs.core.frequencies(cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(pz15.walkdist.num_to_row,cljs.core.keys(row)));
});
pz15.walkdist.col_to_freqs = (function pz15$walkdist$col_to_freqs(row){
return cljs.core.frequencies(cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(pz15.walkdist.num_to_col,cljs.core.keys(row)));
});
pz15.walkdist.state_to_rows = (function pz15$walkdist$state_to_rows(p__25695){
var map__25696 = p__25695;
var map__25696__$1 = cljs.core.__destructure_map(map__25696);
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25696__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
var zero = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25696__$1,new cljs.core.Keyword(null,"zero","zero",-858964576));
var new_board = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(pz15.walkdist.row_to_freqs,board);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),new_board,new cljs.core.Keyword(null,"zero","zero",-858964576),zero], null);
});
pz15.walkdist.state_to_cols = (function pz15$walkdist$state_to_cols(p__25697){
var map__25698 = p__25697;
var map__25698__$1 = cljs.core.__destructure_map(map__25698);
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25698__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
var zero = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25698__$1,new cljs.core.Keyword(null,"zero","zero",-858964576));
var new_board = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(pz15.walkdist.col_to_freqs,board);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),new_board,new cljs.core.Keyword(null,"zero","zero",-858964576),zero], null);
});
pz15.walkdist.manh_dist = (function pz15$walkdist$manh_dist(s,t){
var c1 = pz15.walkdist.state_coords(s);
var c2 = pz15.walkdist.state_coords(t);
return pz15.walkdist.sum_seq((function (){var iter__5628__auto__ = (function pz15$walkdist$manh_dist_$_iter__25699(s__25700){
return (new cljs.core.LazySeq(null,(function (){
var s__25700__$1 = s__25700;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__25700__$1);
if(temp__5825__auto__){
var s__25700__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__25700__$2)){
var c__5626__auto__ = cljs.core.chunk_first(s__25700__$2);
var size__5627__auto__ = cljs.core.count(c__5626__auto__);
var b__25702 = cljs.core.chunk_buffer(size__5627__auto__);
if((function (){var i__25701 = (0);
while(true){
if((i__25701 < size__5627__auto__)){
var vec__25703 = cljs.core._nth(c__5626__auto__,i__25701);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25703,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25703,(1),null);
cljs.core.chunk_append(b__25702,(function (){var vec__25706 = v;
var x1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25706,(0),null);
var y1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25706,(1),null);
var vec__25709 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c2,k);
var x2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25709,(0),null);
var y2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25709,(1),null);
return (cljs.core.abs((x1 - x2)) + cljs.core.abs((y1 - y2)));
})());

var G__25748 = (i__25701 + (1));
i__25701 = G__25748;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__25702),pz15$walkdist$manh_dist_$_iter__25699(cljs.core.chunk_rest(s__25700__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__25702),null);
}
} else {
var vec__25712 = cljs.core.first(s__25700__$2);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25712,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25712,(1),null);
return cljs.core.cons((function (){var vec__25715 = v;
var x1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25715,(0),null);
var y1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25715,(1),null);
var vec__25718 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c2,k);
var x2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25718,(0),null);
var y2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25718,(1),null);
return (cljs.core.abs((x1 - x2)) + cljs.core.abs((y1 - y2)));
})(),pz15$walkdist$manh_dist_$_iter__25699(cljs.core.rest(s__25700__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5628__auto__(c1);
})());
});
pz15.walkdist.next_node = (function pz15$walkdist$next_node(p__25721,action){
var map__25722 = p__25721;
var map__25722__$1 = cljs.core.__destructure_map(map__25722);
var state = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25722__$1,new cljs.core.Keyword(null,"state","state",-1988618099));
var length = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25722__$1,new cljs.core.Keyword(null,"length","length",588987862));
var board = new cljs.core.Keyword(null,"board","board",-1907017633).cljs$core$IFn$_invoke$arity$1(state);
var zero = new cljs.core.Keyword(null,"zero","zero",-858964576).cljs$core$IFn$_invoke$arity$1(state);
var new_pos = (zero + action);
var ret_val = ((pz15.walkdist.inside_QMARK_(new_pos))?(function (){var new_row = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(board,new_pos);
var uniq_elts = cljs.core.set(cljs.core.keys(new_row));
var cur_row = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(board,zero);
var new_nodes = (function (){var iter__5628__auto__ = (function pz15$walkdist$next_node_$_iter__25723(s__25724){
return (new cljs.core.LazySeq(null,(function (){
var s__25724__$1 = s__25724;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__25724__$1);
if(temp__5825__auto__){
var s__25724__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__25724__$2)){
var c__5626__auto__ = cljs.core.chunk_first(s__25724__$2);
var size__5627__auto__ = cljs.core.count(c__5626__auto__);
var b__25726 = cljs.core.chunk_buffer(size__5627__auto__);
if((function (){var i__25725 = (0);
while(true){
if((i__25725 < size__5627__auto__)){
var x = cljs.core._nth(c__5626__auto__,i__25725);
cljs.core.chunk_append(b__25726,(function (){var new_board = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(board,new_pos,pz15.walkdist.inc_map(new_row,x)),zero,pz15.walkdist.change_zero_row(cur_row,x)),new cljs.core.Keyword(null,"zero","zero",-858964576),new_pos], null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"state","state",-1988618099),new_board,new cljs.core.Keyword(null,"length","length",588987862),(length + (1))], null);
})());

var G__25749 = (i__25725 + (1));
i__25725 = G__25749;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__25726),pz15$walkdist$next_node_$_iter__25723(cljs.core.chunk_rest(s__25724__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__25726),null);
}
} else {
var x = cljs.core.first(s__25724__$2);
return cljs.core.cons((function (){var new_board = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(board,new_pos,pz15.walkdist.inc_map(new_row,x)),zero,pz15.walkdist.change_zero_row(cur_row,x)),new cljs.core.Keyword(null,"zero","zero",-858964576),new_pos], null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"state","state",-1988618099),new_board,new cljs.core.Keyword(null,"length","length",588987862),(length + (1))], null);
})(),pz15$walkdist$next_node_$_iter__25723(cljs.core.rest(s__25724__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5628__auto__(uniq_elts);
})();
return cljs.core.vec(new_nodes);
})():cljs.core.PersistentVector.EMPTY);
return ret_val;
});
pz15.walkdist.expand = (function pz15$walkdist$expand(node,reached,q){
var next_nodes = cljs.core.flatten((function (){var iter__5628__auto__ = (function pz15$walkdist$expand_$_iter__25727(s__25728){
return (new cljs.core.LazySeq(null,(function (){
var s__25728__$1 = s__25728;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__25728__$1);
if(temp__5825__auto__){
var s__25728__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__25728__$2)){
var c__5626__auto__ = cljs.core.chunk_first(s__25728__$2);
var size__5627__auto__ = cljs.core.count(c__5626__auto__);
var b__25730 = cljs.core.chunk_buffer(size__5627__auto__);
if((function (){var i__25729 = (0);
while(true){
if((i__25729 < size__5627__auto__)){
var action = cljs.core._nth(c__5626__auto__,i__25729);
cljs.core.chunk_append(b__25730,pz15.walkdist.next_node(node,action));

var G__25750 = (i__25729 + (1));
i__25729 = G__25750;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__25730),pz15$walkdist$expand_$_iter__25727(cljs.core.chunk_rest(s__25728__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__25730),null);
}
} else {
var action = cljs.core.first(s__25728__$2);
return cljs.core.cons(pz15.walkdist.next_node(node,action),pz15$walkdist$expand_$_iter__25727(cljs.core.rest(s__25728__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5628__auto__(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(-1)], null));
})());
var nn = next_nodes;
var p = q;
var r = reached;
while(true){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(nn),(0))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"queue","queue",1455835879),p,new cljs.core.Keyword(null,"reached","reached",826384279),r], null);
} else {
var vec__25734 = nn;
var seq__25735 = cljs.core.seq(vec__25734);
var first__25736 = cljs.core.first(seq__25735);
var seq__25735__$1 = cljs.core.next(seq__25735);
var n = first__25736;
var ns = seq__25735__$1;
var s = new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(n);
var new_vals = (((!(cljs.core.contains_QMARK_(r,s))))?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"reached","reached",826384279),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(r,s,n),new cljs.core.Keyword(null,"queue","queue",1455835879),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p,n,new cljs.core.Keyword(null,"length","length",588987862).cljs$core$IFn$_invoke$arity$1(n))], null):new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"reached","reached",826384279),r,new cljs.core.Keyword(null,"queue","queue",1455835879),p], null));
var new_q = new cljs.core.Keyword(null,"queue","queue",1455835879).cljs$core$IFn$_invoke$arity$1(new_vals);
var new_r = new cljs.core.Keyword(null,"reached","reached",826384279).cljs$core$IFn$_invoke$arity$1(new_vals);
var G__25758 = ns;
var G__25759 = new_q;
var G__25760 = new_r;
nn = G__25758;
p = G__25759;
r = G__25760;
continue;
}
break;
}
});
pz15.walkdist.get_dists = (function pz15$walkdist$get_dists(m){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5628__auto__ = (function pz15$walkdist$get_dists_$_iter__25737(s__25738){
return (new cljs.core.LazySeq(null,(function (){
var s__25738__$1 = s__25738;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__25738__$1);
if(temp__5825__auto__){
var s__25738__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__25738__$2)){
var c__5626__auto__ = cljs.core.chunk_first(s__25738__$2);
var size__5627__auto__ = cljs.core.count(c__5626__auto__);
var b__25740 = cljs.core.chunk_buffer(size__5627__auto__);
if((function (){var i__25739 = (0);
while(true){
if((i__25739 < size__5627__auto__)){
var vec__25741 = cljs.core._nth(c__5626__auto__,i__25739);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25741,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25741,(1),null);
cljs.core.chunk_append(b__25740,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [k,((function (i__25739,vec__25741,k,v,c__5626__auto__,size__5627__auto__,b__25740,s__25738__$2,temp__5825__auto__){
return (function (x){
return new cljs.core.Keyword(null,"length","length",588987862).cljs$core$IFn$_invoke$arity$1(x);
});})(i__25739,vec__25741,k,v,c__5626__auto__,size__5627__auto__,b__25740,s__25738__$2,temp__5825__auto__))
(v)], null));

var G__25761 = (i__25739 + (1));
i__25739 = G__25761;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__25740),pz15$walkdist$get_dists_$_iter__25737(cljs.core.chunk_rest(s__25738__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__25740),null);
}
} else {
var vec__25744 = cljs.core.first(s__25738__$2);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25744,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25744,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [k,((function (vec__25744,k,v,s__25738__$2,temp__5825__auto__){
return (function (x){
return new cljs.core.Keyword(null,"length","length",588987862).cljs$core$IFn$_invoke$arity$1(x);
});})(vec__25744,k,v,s__25738__$2,temp__5825__auto__))
(v)], null),pz15$walkdist$get_dists_$_iter__25737(cljs.core.rest(s__25738__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5628__auto__(m);
})());
});
pz15.walkdist.node_to_list = (function pz15$walkdist$node_to_list(node){
var n = node;
var acc = cljs.core.PersistentVector.EMPTY;
while(true){
if((!((!((new cljs.core.Keyword(null,"prev","prev",-1597069226).cljs$core$IFn$_invoke$arity$1(n) == null)))))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(acc,new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(n));
} else {
var G__25765 = new cljs.core.Keyword(null,"prev","prev",-1597069226).cljs$core$IFn$_invoke$arity$1(n);
var G__25766 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(acc,new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(n));
n = G__25765;
acc = G__25766;
continue;
}
break;
}
});
pz15.walkdist.state_to_string = (function pz15$walkdist$state_to_string(s){
var smaps = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (x){
return cljs.core.vals(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.sorted_map(),clojure.set.map_invert(x)));
}),new cljs.core.Keyword(null,"board","board",-1907017633).cljs$core$IFn$_invoke$arity$1(s));
return clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n",smaps);
});
pz15.walkdist.solution = (function pz15$walkdist$solution(){
var start_state = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 1, [(1),(4)], null),new cljs.core.PersistentArrayMap(null, 1, [(2),(4)], null),new cljs.core.PersistentArrayMap(null, 1, [(3),(4)], null),new cljs.core.PersistentArrayMap(null, 2, [(4),(3),(0),(1)], null)], null),new cljs.core.Keyword(null,"zero","zero",-858964576),(3)], null);
var start_node = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"state","state",-1988618099),start_state,new cljs.core.Keyword(null,"length","length",588987862),(0),new cljs.core.Keyword(null,"prev","prev",-1597069226),null], null);
var q = tailrecursion.priority_map.priority_map.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([start_node,(0)], 0));
var reached = cljs.core.PersistentArrayMap.createAsIfByAssoc([start_state,start_node]);
var r = reached;
var p = q;
while(true){
if((!(cljs.core.empty_QMARK_(p)))){
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.peek(p),(0));
var next_result = pz15.walkdist.expand(n,r,cljs.core.pop(p));
var new_reached = new cljs.core.Keyword(null,"reached","reached",826384279).cljs$core$IFn$_invoke$arity$1(next_result);
var new_queue = new cljs.core.Keyword(null,"queue","queue",1455835879).cljs$core$IFn$_invoke$arity$1(next_result);
var G__25767 = new_reached;
var G__25768 = new_queue;
r = G__25767;
p = G__25768;
continue;
} else {
return pz15.walkdist.get_dists(r);
}
break;
}
});
if((typeof pz15 !== 'undefined') && (typeof pz15.walkdist !== 'undefined') && (typeof pz15.walkdist.dists !== 'undefined')){
} else {
pz15.walkdist.dists = pz15.walkdist.solution();
}

//# sourceMappingURL=pz15.walkdist.js.map
