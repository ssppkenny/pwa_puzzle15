goog.provide('pz15.bfs');
if((typeof pz15 !== 'undefined') && (typeof pz15.bfs !== 'undefined') && (typeof pz15.bfs.UP !== 'undefined')){
} else {
pz15.bfs.UP = (1);
}
if((typeof pz15 !== 'undefined') && (typeof pz15.bfs !== 'undefined') && (typeof pz15.bfs.DOWN !== 'undefined')){
} else {
pz15.bfs.DOWN = (-1);
}
if((typeof pz15 !== 'undefined') && (typeof pz15.bfs !== 'undefined') && (typeof pz15.bfs.LEFT !== 'undefined')){
} else {
pz15.bfs.LEFT = (10);
}
if((typeof pz15 !== 'undefined') && (typeof pz15.bfs !== 'undefined') && (typeof pz15.bfs.RIGHT !== 'undefined')){
} else {
pz15.bfs.RIGHT = (-10);
}
pz15.bfs.map_values = (function pz15$bfs$map_values(f,m){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__16550){
var vec__16552 = p__16550;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16552,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16552,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [k,(f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(v) : f.call(null,v))], null);
}),m));
});
pz15.bfs.with_index = (function pz15$bfs$with_index(p__16558){
var vec__16561 = p__16558;
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16561,(0),null);
var y = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16561,(1),null);
var v = vec__16561;
return pz15.bfs.map_values((function (a){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [x,a], null);
}),y);
});
pz15.bfs.sum_seq = (function pz15$bfs$sum_seq(s){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$2(cljs.core._PLUS_,s);
});
pz15.bfs.transpose_coords = (function pz15$bfs$transpose_coords(coords){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__16570){
var vec__16573 = p__16570;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16573,(0),null);
var vec__16576 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16573,(1),null);
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16576,(0),null);
var y = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16576,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [n,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [y,x], null)], null);
}),coords);
});
pz15.bfs.num_to_row = (function pz15$bfs$num_to_row(n){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(n,(0))){
return (0);
} else {
return (cljs.core.quot((n - (1)),(4)) + (1));
}
});
pz15.bfs.row_to_freqs = (function pz15$bfs$row_to_freqs(row){
return cljs.core.frequencies(cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(pz15.bfs.num_to_row,cljs.core.keys(row)));
});
pz15.bfs.state_to_rows = (function pz15$bfs$state_to_rows(p__16588){
var map__16589 = p__16588;
var map__16589__$1 = cljs.core.__destructure_map(map__16589);
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16589__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
var zero = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16589__$1,new cljs.core.Keyword(null,"zero","zero",-858964576));
var new_board = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(pz15.bfs.row_to_freqs,board);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),new_board,new cljs.core.Keyword(null,"zero","zero",-858964576),zero], null);
});
pz15.bfs.state_coords = (function pz15$bfs$state_coords(s){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(pz15.bfs.with_index,cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (x){
return x;
}),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,new cljs.core.Keyword(null,"board","board",-1907017633).cljs$core$IFn$_invoke$arity$1(s)))));
});
pz15.bfs.transpose_state = (function pz15$bfs$transpose_state(s){
var coords = pz15.bfs.state_coords(s);
var new_zero = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(coords,(0)),(1));
var new_board = (function (){var tc = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.sorted_map(),cljs.core.seq(cljs.core.group_by((function (p__16599){
var vec__16600 = p__16599;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16600,(0),null);
var vec__16603 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16600,(1),null);
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16603,(0),null);
var y = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16603,(1),null);
return x;
}),pz15.bfs.transpose_coords(coords))));
var iter__5523__auto__ = (function pz15$bfs$transpose_state_$_iter__16607(s__16608){
return (new cljs.core.LazySeq(null,(function (){
var s__16608__$1 = s__16608;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__16608__$1);
if(temp__5804__auto__){
var s__16608__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__16608__$2)){
var c__5521__auto__ = cljs.core.chunk_first(s__16608__$2);
var size__5522__auto__ = cljs.core.count(c__5521__auto__);
var b__16610 = cljs.core.chunk_buffer(size__5522__auto__);
if((function (){var i__16609 = (0);
while(true){
if((i__16609 < size__5522__auto__)){
var vec__16613 = cljs.core._nth(c__5521__auto__,i__16609);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16613,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16613,(1),null);
cljs.core.chunk_append(b__16610,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(((function (i__16609,vec__16613,k,v,c__5521__auto__,size__5522__auto__,b__16610,s__16608__$2,temp__5804__auto__,tc,coords,new_zero){
return (function (p__16616){
var vec__16617 = p__16616;
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16617,(0),null);
var vec__16620 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16617,(1),null);
var a = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16620,(0),null);
var b = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16620,(1),null);
return cljs.core.PersistentArrayMap.createAsIfByAssoc([x,b]);
});})(i__16609,vec__16613,k,v,c__5521__auto__,size__5522__auto__,b__16610,s__16608__$2,temp__5804__auto__,tc,coords,new_zero))
,v)));

var G__16809 = (i__16609 + (1));
i__16609 = G__16809;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__16610),pz15$bfs$transpose_state_$_iter__16607(cljs.core.chunk_rest(s__16608__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__16610),null);
}
} else {
var vec__16623 = cljs.core.first(s__16608__$2);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16623,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16623,(1),null);
return cljs.core.cons(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(((function (vec__16623,k,v,s__16608__$2,temp__5804__auto__,tc,coords,new_zero){
return (function (p__16626){
var vec__16627 = p__16626;
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16627,(0),null);
var vec__16630 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16627,(1),null);
var a = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16630,(0),null);
var b = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16630,(1),null);
return cljs.core.PersistentArrayMap.createAsIfByAssoc([x,b]);
});})(vec__16623,k,v,s__16608__$2,temp__5804__auto__,tc,coords,new_zero))
,v)),pz15$bfs$transpose_state_$_iter__16607(cljs.core.rest(s__16608__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5523__auto__(tc);
})();
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),new_board,new cljs.core.Keyword(null,"zero","zero",-858964576),new_zero], null);
});
pz15.bfs.num_to_col = (function pz15$bfs$num_to_col(n){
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
pz15.bfs.col_to_freqs = (function pz15$bfs$col_to_freqs(row){
return cljs.core.frequencies(cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(pz15.bfs.num_to_col,cljs.core.keys(row)));
});
pz15.bfs.state_to_cols = (function pz15$bfs$state_to_cols(p__16633){
var map__16634 = p__16633;
var map__16634__$1 = cljs.core.__destructure_map(map__16634);
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16634__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
var zero = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16634__$1,new cljs.core.Keyword(null,"zero","zero",-858964576));
var new_board = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(pz15.bfs.col_to_freqs,board);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),new_board,new cljs.core.Keyword(null,"zero","zero",-858964576),zero], null);
});
if((typeof pz15 !== 'undefined') && (typeof pz15.bfs !== 'undefined') && (typeof pz15.bfs.target_state !== 'undefined')){
} else {
pz15.bfs.target_state = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (x){
return cljs.core.zipmap(x,cljs.core.range.cljs$core$IFn$_invoke$arity$1((4)));
}),cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(cljs.core.vec,cljs.core.partition.cljs$core$IFn$_invoke$arity$2((4),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (x){
return cljs.core.rem((x + (1)),(16));
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1((16)))))),new cljs.core.Keyword(null,"zero","zero",-858964576),(3)], null);
}
pz15.bfs.hor_dist = (function pz15$bfs$hor_dist(s){
var row_state = pz15.bfs.state_to_rows(s);
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(pz15.db.dists,row_state);
});
pz15.bfs.vert_dist = (function pz15$bfs$vert_dist(s){
var ts = pz15.bfs.transpose_state(s);
var row_state = pz15.bfs.state_to_cols(ts);
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(pz15.db.dists,row_state);
});
pz15.bfs.walk_dist = (function pz15$bfs$walk_dist(s){
return (pz15.bfs.hor_dist(s) + pz15.bfs.vert_dist(s));
});
pz15.bfs.manh_dist = (function pz15$bfs$manh_dist(s,t){
var c1 = pz15.bfs.state_coords(s);
var c2 = pz15.bfs.state_coords(t);
return pz15.bfs.sum_seq((function (){var iter__5523__auto__ = (function pz15$bfs$manh_dist_$_iter__16635(s__16636){
return (new cljs.core.LazySeq(null,(function (){
var s__16636__$1 = s__16636;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__16636__$1);
if(temp__5804__auto__){
var s__16636__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__16636__$2)){
var c__5521__auto__ = cljs.core.chunk_first(s__16636__$2);
var size__5522__auto__ = cljs.core.count(c__5521__auto__);
var b__16638 = cljs.core.chunk_buffer(size__5522__auto__);
if((function (){var i__16637 = (0);
while(true){
if((i__16637 < size__5522__auto__)){
var vec__16639 = cljs.core._nth(c__5521__auto__,i__16637);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16639,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16639,(1),null);
cljs.core.chunk_append(b__16638,(function (){var vec__16642 = v;
var x1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16642,(0),null);
var y1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16642,(1),null);
var vec__16645 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c2,k);
var x2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16645,(0),null);
var y2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16645,(1),null);
return (cljs.core.abs((x1 - x2)) + cljs.core.abs((y1 - y2)));
})());

var G__16810 = (i__16637 + (1));
i__16637 = G__16810;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__16638),pz15$bfs$manh_dist_$_iter__16635(cljs.core.chunk_rest(s__16636__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__16638),null);
}
} else {
var vec__16652 = cljs.core.first(s__16636__$2);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16652,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16652,(1),null);
return cljs.core.cons((function (){var vec__16655 = v;
var x1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16655,(0),null);
var y1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16655,(1),null);
var vec__16658 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c2,k);
var x2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16658,(0),null);
var y2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16658,(1),null);
return (cljs.core.abs((x1 - x2)) + cljs.core.abs((y1 - y2)));
})(),pz15$bfs$manh_dist_$_iter__16635(cljs.core.rest(s__16636__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5523__auto__(c1);
})());
});
pz15.bfs.inside_QMARK_ = (function pz15$bfs$inside_QMARK_(x){
return (((x >= (0))) && ((x < (4))));
});
pz15.bfs.sort_row_by_value = (function pz15$bfs$sort_row_by_value(row){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (a){
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,(1));
}),cljs.core.vec(row)));
});
pz15.bfs.switch_hor = (function pz15$bfs$switch_hor(board,zero,pos){
var zero_row = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(board,zero);
var zero_pos = cljs.core.get.cljs$core$IFn$_invoke$arity$2(zero_row,(0));
var a = cljs.core.vec(zero_row);
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,pos);
var y = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(a,zero_pos);
var vec__16666 = x;
var n1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16666,(0),null);
var i1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16666,(1),null);
var vec__16669 = y;
var n2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16669,(0),null);
var i2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16669,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(board,zero,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(a,i1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [n2,i1], null)),i2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [n1,i2], null))));
});
pz15.bfs.switch_vert = (function pz15$bfs$switch_vert(board,zero,pos){
var vv = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(cljs.core.vec,board);
var zero_pos = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(board,zero),(0));
var zero_row = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(vv,zero);
var row = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(vv,pos);
var vec__16672 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(zero_row,zero_pos);
var n1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16672,(0),null);
var i1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16672,(1),null);
var vec__16675 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(row,zero_pos);
var n2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16675,(0),null);
var i2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16675,(1),null);
var new_zero_row = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(zero_row,i1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [n2,i2], null)));
var new_row = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(row,i1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [n1,i1], null)));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(board,zero,new_zero_row),pos,new_row);
});
pz15.bfs.next_node_for_action = (function pz15$bfs$next_node_for_action(p__16678,action){
var map__16682 = p__16678;
var map__16682__$1 = cljs.core.__destructure_map(map__16682);
var n = map__16682__$1;
var state = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16682__$1,new cljs.core.Keyword(null,"state","state",-1988618099));
var length = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16682__$1,new cljs.core.Keyword(null,"length","length",588987862));
var board = new cljs.core.Keyword(null,"board","board",-1907017633).cljs$core$IFn$_invoke$arity$1(state);
var zero = new cljs.core.Keyword(null,"zero","zero",-858964576).cljs$core$IFn$_invoke$arity$1(state);
var zero_row = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(board,zero);
var zero_pos = cljs.core.get.cljs$core$IFn$_invoke$arity$2(zero_row,(0));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(action,(1))){
if(pz15.bfs.inside_QMARK_((zero + (1)))){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"prev","prev",-1597069226),n,new cljs.core.Keyword(null,"length","length",588987862),(length + (1)),new cljs.core.Keyword(null,"state","state",-1988618099),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),pz15.bfs.switch_vert(board,zero,(zero + (1))),new cljs.core.Keyword(null,"zero","zero",-858964576),(zero + (1))], null)], null)], null);
} else {
return cljs.core.PersistentVector.EMPTY;
}
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(action,(-1))){
if(pz15.bfs.inside_QMARK_((zero - (1)))){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"prev","prev",-1597069226),n,new cljs.core.Keyword(null,"length","length",588987862),(length + (1)),new cljs.core.Keyword(null,"state","state",-1988618099),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),pz15.bfs.switch_vert(board,zero,(zero - (1))),new cljs.core.Keyword(null,"zero","zero",-858964576),(zero - (1))], null)], null)], null);
} else {
return cljs.core.PersistentVector.EMPTY;
}
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(action,(10))){
if(pz15.bfs.inside_QMARK_((zero_pos + (1)))){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"prev","prev",-1597069226),n,new cljs.core.Keyword(null,"length","length",588987862),(length + (1)),new cljs.core.Keyword(null,"state","state",-1988618099),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),pz15.bfs.switch_hor(board,zero,(zero_pos + (1))),new cljs.core.Keyword(null,"zero","zero",-858964576),zero], null)], null)], null);
} else {
return cljs.core.PersistentVector.EMPTY;
}
} else {
if(pz15.bfs.inside_QMARK_((zero_pos - (1)))){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"prev","prev",-1597069226),n,new cljs.core.Keyword(null,"length","length",588987862),(length + (1)),new cljs.core.Keyword(null,"state","state",-1988618099),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),pz15.bfs.switch_hor(board,zero,(zero_pos - (1))),new cljs.core.Keyword(null,"zero","zero",-858964576),zero], null)], null)], null);
} else {
return cljs.core.PersistentVector.EMPTY;
}

}
}
}
});
pz15.bfs.expand_with_dists = (function pz15$bfs$expand_with_dists(node,reached,q){
var next_nodes = cljs.core.flatten((function (){var iter__5523__auto__ = (function pz15$bfs$expand_with_dists_$_iter__16683(s__16684){
return (new cljs.core.LazySeq(null,(function (){
var s__16684__$1 = s__16684;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__16684__$1);
if(temp__5804__auto__){
var s__16684__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__16684__$2)){
var c__5521__auto__ = cljs.core.chunk_first(s__16684__$2);
var size__5522__auto__ = cljs.core.count(c__5521__auto__);
var b__16686 = cljs.core.chunk_buffer(size__5522__auto__);
if((function (){var i__16685 = (0);
while(true){
if((i__16685 < size__5522__auto__)){
var action = cljs.core._nth(c__5521__auto__,i__16685);
cljs.core.chunk_append(b__16686,pz15.bfs.next_node_for_action(node,action));

var G__16813 = (i__16685 + (1));
i__16685 = G__16813;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__16686),pz15$bfs$expand_with_dists_$_iter__16683(cljs.core.chunk_rest(s__16684__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__16686),null);
}
} else {
var action = cljs.core.first(s__16684__$2);
return cljs.core.cons(pz15.bfs.next_node_for_action(node,action),pz15$bfs$expand_with_dists_$_iter__16683(cljs.core.rest(s__16684__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5523__auto__(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(-1),(10),(-10)], null));
})());
var nn = next_nodes;
var p = q;
var r = reached;
while(true){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(nn),(0))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"queue","queue",1455835879),p,new cljs.core.Keyword(null,"reached","reached",826384279),r], null);
} else {
var vec__16690 = nn;
var seq__16691 = cljs.core.seq(vec__16690);
var first__16692 = cljs.core.first(seq__16691);
var seq__16691__$1 = cljs.core.next(seq__16691);
var n = first__16692;
var ns = seq__16691__$1;
var s = new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(n);
var new_prio = ((new cljs.core.Keyword(null,"length","length",588987862).cljs$core$IFn$_invoke$arity$1(n) + pz15.bfs.walk_dist(s)) + (((2) * pz15.bfs.manh_dist(s,pz15.bfs.target_state)) / (3)));
var new_vals = (((!(cljs.core.contains_QMARK_(r,s))))?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"reached","reached",826384279),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(r,s,n),new cljs.core.Keyword(null,"queue","queue",1455835879),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p,n,new_prio)], null):new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"reached","reached",826384279),r,new cljs.core.Keyword(null,"queue","queue",1455835879),p], null));
var new_q = new cljs.core.Keyword(null,"queue","queue",1455835879).cljs$core$IFn$_invoke$arity$1(new_vals);
var new_r = new cljs.core.Keyword(null,"reached","reached",826384279).cljs$core$IFn$_invoke$arity$1(new_vals);
var G__16814 = ns;
var G__16815 = new_q;
var G__16816 = new_r;
nn = G__16814;
p = G__16815;
r = G__16816;
continue;
}
break;
}
});
pz15.bfs.node_to_list = (function pz15$bfs$node_to_list(node){
var n = node;
var acc = cljs.core.PersistentVector.EMPTY;
while(true){
if((!((!((new cljs.core.Keyword(null,"prev","prev",-1597069226).cljs$core$IFn$_invoke$arity$1(n) == null)))))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(acc,new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(n));
} else {
var G__16817 = new cljs.core.Keyword(null,"prev","prev",-1597069226).cljs$core$IFn$_invoke$arity$1(n);
var G__16818 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(acc,new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(n));
n = G__16817;
acc = G__16818;
continue;
}
break;
}
});
pz15.bfs.bfs_init = (function pz15$bfs$bfs_init(start_state){
var start_node = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"state","state",-1988618099),start_state,new cljs.core.Keyword(null,"length","length",588987862),(0)], null);
var p = tailrecursion.priority_map.priority_map.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([start_node,(0)], 0));
var r = cljs.core.PersistentArrayMap.createAsIfByAssoc([start_state,start_node]);
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"p","p",151049309),p,new cljs.core.Keyword(null,"r","r",-471384190),r,new cljs.core.Keyword(null,"done?","done?",-1847001718),false,new cljs.core.Keyword(null,"solution","solution",-1727231491),null], null);
});
pz15.bfs.bfs_step = (function pz15$bfs$bfs_step(var_args){
var G__16763 = arguments.length;
switch (G__16763) {
case 1:
return pz15.bfs.bfs_step.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return pz15.bfs.bfs_step.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(pz15.bfs.bfs_step.cljs$core$IFn$_invoke$arity$1 = (function (state){
return pz15.bfs.bfs_step.cljs$core$IFn$_invoke$arity$2(state,(10));
}));

(pz15.bfs.bfs_step.cljs$core$IFn$_invoke$arity$2 = (function (p__16768,chunk_size){
var map__16769 = p__16768;
var map__16769__$1 = cljs.core.__destructure_map(map__16769);
var bfs_state = map__16769__$1;
var p = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16769__$1,new cljs.core.Keyword(null,"p","p",151049309));
var r = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16769__$1,new cljs.core.Keyword(null,"r","r",-471384190));
var step = (0);
var p__$1 = p;
var r__$1 = r;
while(true){
if(cljs.core.empty_QMARK_(p__$1)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(bfs_state,new cljs.core.Keyword(null,"done?","done?",-1847001718),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"solution","solution",-1727231491),null], 0));
} else {
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.peek(p__$1),(0));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(pz15.bfs.target_state,new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(n))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(bfs_state,new cljs.core.Keyword(null,"done?","done?",-1847001718),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"solution","solution",-1727231491),pz15.bfs.node_to_list(n)], 0));
} else {
if((step >= (chunk_size - (1)))){
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"p","p",151049309),p__$1,new cljs.core.Keyword(null,"r","r",-471384190),r__$1,new cljs.core.Keyword(null,"done?","done?",-1847001718),false,new cljs.core.Keyword(null,"solution","solution",-1727231491),null], null);
} else {
var next_result = pz15.bfs.expand_with_dists(n,r__$1,cljs.core.pop(p__$1));
var new_r = new cljs.core.Keyword(null,"reached","reached",826384279).cljs$core$IFn$_invoke$arity$1(next_result);
var new_p = new cljs.core.Keyword(null,"queue","queue",1455835879).cljs$core$IFn$_invoke$arity$1(next_result);
var G__16823 = (step + (1));
var G__16824 = new_p;
var G__16825 = new_r;
step = G__16823;
p__$1 = G__16824;
r__$1 = G__16825;
continue;
}
}

}
break;
}
}));

(pz15.bfs.bfs_step.cljs$lang$maxFixedArity = 2);

pz15.bfs.bfs = (function pz15$bfs$bfs(start_state){
var start_node = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"state","state",-1988618099),start_state,new cljs.core.Keyword(null,"length","length",588987862),(0)], null);
var q = tailrecursion.priority_map.priority_map.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([start_node,(0)], 0));
var reached = cljs.core.PersistentArrayMap.createAsIfByAssoc([start_state,start_node]);
var r = reached;
var p = q;
while(true){
if((((!(cljs.core.empty_QMARK_(p)))) && ((!(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(pz15.bfs.target_state,new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.peek(p),(0))))))))){
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.peek(p),(0));
var next_result = pz15.bfs.expand_with_dists(n,r,cljs.core.pop(p));
var new_reached = new cljs.core.Keyword(null,"reached","reached",826384279).cljs$core$IFn$_invoke$arity$1(next_result);
var new_queue = new cljs.core.Keyword(null,"queue","queue",1455835879).cljs$core$IFn$_invoke$arity$1(next_result);
var G__16826 = new_reached;
var G__16827 = new_queue;
r = G__16826;
p = G__16827;
continue;
} else {
return pz15.bfs.node_to_list(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.peek(p),(0)));
}
break;
}
});

//# sourceMappingURL=pz15.bfs.js.map
