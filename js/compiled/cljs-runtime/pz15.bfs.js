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
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__26220){
var vec__26221 = p__26220;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26221,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26221,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [k,(f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(v) : f.call(null,v))], null);
}),m));
});
pz15.bfs.with_index = (function pz15$bfs$with_index(p__26224){
var vec__26225 = p__26224;
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26225,(0),null);
var y = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26225,(1),null);
var v = vec__26225;
return pz15.bfs.map_values((function (a){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [x,a], null);
}),y);
});
pz15.bfs.sum_seq = (function pz15$bfs$sum_seq(s){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$2(cljs.core._PLUS_,s);
});
pz15.bfs.transpose_coords = (function pz15$bfs$transpose_coords(coords){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__26228){
var vec__26229 = p__26228;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26229,(0),null);
var vec__26232 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26229,(1),null);
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26232,(0),null);
var y = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26232,(1),null);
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
pz15.bfs.state_to_rows = (function pz15$bfs$state_to_rows(p__26235){
var map__26236 = p__26235;
var map__26236__$1 = cljs.core.__destructure_map(map__26236);
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26236__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
var zero = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26236__$1,new cljs.core.Keyword(null,"zero","zero",-858964576));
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
var new_board = (function (){var tc = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.sorted_map(),cljs.core.seq(cljs.core.group_by((function (p__26237){
var vec__26238 = p__26237;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26238,(0),null);
var vec__26241 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26238,(1),null);
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26241,(0),null);
var y = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26241,(1),null);
return x;
}),pz15.bfs.transpose_coords(coords))));
var iter__5628__auto__ = (function pz15$bfs$transpose_state_$_iter__26244(s__26245){
return (new cljs.core.LazySeq(null,(function (){
var s__26245__$1 = s__26245;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__26245__$1);
if(temp__5825__auto__){
var s__26245__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__26245__$2)){
var c__5626__auto__ = cljs.core.chunk_first(s__26245__$2);
var size__5627__auto__ = cljs.core.count(c__5626__auto__);
var b__26247 = cljs.core.chunk_buffer(size__5627__auto__);
if((function (){var i__26246 = (0);
while(true){
if((i__26246 < size__5627__auto__)){
var vec__26248 = cljs.core._nth(c__5626__auto__,i__26246);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26248,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26248,(1),null);
cljs.core.chunk_append(b__26247,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(((function (i__26246,vec__26248,k,v,c__5626__auto__,size__5627__auto__,b__26247,s__26245__$2,temp__5825__auto__,tc,coords,new_zero){
return (function (p__26251){
var vec__26252 = p__26251;
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26252,(0),null);
var vec__26255 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26252,(1),null);
var a = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26255,(0),null);
var b = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26255,(1),null);
return cljs.core.PersistentArrayMap.createAsIfByAssoc([x,b]);
});})(i__26246,vec__26248,k,v,c__5626__auto__,size__5627__auto__,b__26247,s__26245__$2,temp__5825__auto__,tc,coords,new_zero))
,v)));

var G__26320 = (i__26246 + (1));
i__26246 = G__26320;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__26247),pz15$bfs$transpose_state_$_iter__26244(cljs.core.chunk_rest(s__26245__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__26247),null);
}
} else {
var vec__26258 = cljs.core.first(s__26245__$2);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26258,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26258,(1),null);
return cljs.core.cons(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(((function (vec__26258,k,v,s__26245__$2,temp__5825__auto__,tc,coords,new_zero){
return (function (p__26261){
var vec__26262 = p__26261;
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26262,(0),null);
var vec__26265 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26262,(1),null);
var a = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26265,(0),null);
var b = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26265,(1),null);
return cljs.core.PersistentArrayMap.createAsIfByAssoc([x,b]);
});})(vec__26258,k,v,s__26245__$2,temp__5825__auto__,tc,coords,new_zero))
,v)),pz15$bfs$transpose_state_$_iter__26244(cljs.core.rest(s__26245__$2)));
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
pz15.bfs.state_to_cols = (function pz15$bfs$state_to_cols(p__26268){
var map__26269 = p__26268;
var map__26269__$1 = cljs.core.__destructure_map(map__26269);
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26269__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
var zero = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26269__$1,new cljs.core.Keyword(null,"zero","zero",-858964576));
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
return pz15.bfs.sum_seq((function (){var iter__5628__auto__ = (function pz15$bfs$manh_dist_$_iter__26270(s__26271){
return (new cljs.core.LazySeq(null,(function (){
var s__26271__$1 = s__26271;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__26271__$1);
if(temp__5825__auto__){
var s__26271__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__26271__$2)){
var c__5626__auto__ = cljs.core.chunk_first(s__26271__$2);
var size__5627__auto__ = cljs.core.count(c__5626__auto__);
var b__26273 = cljs.core.chunk_buffer(size__5627__auto__);
if((function (){var i__26272 = (0);
while(true){
if((i__26272 < size__5627__auto__)){
var vec__26274 = cljs.core._nth(c__5626__auto__,i__26272);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26274,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26274,(1),null);
cljs.core.chunk_append(b__26273,(function (){var vec__26277 = v;
var x1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26277,(0),null);
var y1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26277,(1),null);
var vec__26280 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c2,k);
var x2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26280,(0),null);
var y2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26280,(1),null);
return (cljs.core.abs((x1 - x2)) + cljs.core.abs((y1 - y2)));
})());

var G__26325 = (i__26272 + (1));
i__26272 = G__26325;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__26273),pz15$bfs$manh_dist_$_iter__26270(cljs.core.chunk_rest(s__26271__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__26273),null);
}
} else {
var vec__26283 = cljs.core.first(s__26271__$2);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26283,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26283,(1),null);
return cljs.core.cons((function (){var vec__26286 = v;
var x1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26286,(0),null);
var y1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26286,(1),null);
var vec__26289 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c2,k);
var x2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26289,(0),null);
var y2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26289,(1),null);
return (cljs.core.abs((x1 - x2)) + cljs.core.abs((y1 - y2)));
})(),pz15$bfs$manh_dist_$_iter__26270(cljs.core.rest(s__26271__$2)));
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
var vec__26292 = x;
var n1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26292,(0),null);
var i1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26292,(1),null);
var vec__26295 = y;
var n2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26295,(0),null);
var i2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26295,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(board,zero,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(a,i1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [n2,i1], null)),i2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [n1,i2], null))));
});
pz15.bfs.switch_vert = (function pz15$bfs$switch_vert(board,zero,pos){
var vv = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(cljs.core.vec,board);
var zero_pos = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(board,zero),(0));
var zero_row = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(vv,zero);
var row = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(vv,pos);
var vec__26298 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(zero_row,zero_pos);
var n1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26298,(0),null);
var i1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26298,(1),null);
var vec__26301 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(row,zero_pos);
var n2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26301,(0),null);
var i2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26301,(1),null);
var new_zero_row = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(zero_row,i1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [n2,i2], null)));
var new_row = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(row,i1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [n1,i1], null)));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(board,zero,new_zero_row),pos,new_row);
});
pz15.bfs.next_node_for_action = (function pz15$bfs$next_node_for_action(p__26304,action){
var map__26305 = p__26304;
var map__26305__$1 = cljs.core.__destructure_map(map__26305);
var n = map__26305__$1;
var state = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26305__$1,new cljs.core.Keyword(null,"state","state",-1988618099));
var length = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26305__$1,new cljs.core.Keyword(null,"length","length",588987862));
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
var next_nodes = cljs.core.flatten((function (){var iter__5628__auto__ = (function pz15$bfs$expand_with_dists_$_iter__26306(s__26307){
return (new cljs.core.LazySeq(null,(function (){
var s__26307__$1 = s__26307;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__26307__$1);
if(temp__5825__auto__){
var s__26307__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__26307__$2)){
var c__5626__auto__ = cljs.core.chunk_first(s__26307__$2);
var size__5627__auto__ = cljs.core.count(c__5626__auto__);
var b__26309 = cljs.core.chunk_buffer(size__5627__auto__);
if((function (){var i__26308 = (0);
while(true){
if((i__26308 < size__5627__auto__)){
var action = cljs.core._nth(c__5626__auto__,i__26308);
cljs.core.chunk_append(b__26309,pz15.bfs.next_node_for_action(node,action));

var G__26332 = (i__26308 + (1));
i__26308 = G__26332;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__26309),pz15$bfs$expand_with_dists_$_iter__26306(cljs.core.chunk_rest(s__26307__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__26309),null);
}
} else {
var action = cljs.core.first(s__26307__$2);
return cljs.core.cons(pz15.bfs.next_node_for_action(node,action),pz15$bfs$expand_with_dists_$_iter__26306(cljs.core.rest(s__26307__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5628__auto__(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(-1),(10),(-10)], null));
})());
var nn = next_nodes;
var p = q;
var r = reached;
while(true){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(nn),(0))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"queue","queue",1455835879),p,new cljs.core.Keyword(null,"reached","reached",826384279),r], null);
} else {
var vec__26313 = nn;
var seq__26314 = cljs.core.seq(vec__26313);
var first__26315 = cljs.core.first(seq__26314);
var seq__26314__$1 = cljs.core.next(seq__26314);
var n = first__26315;
var ns = seq__26314__$1;
var s = new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(n);
var new_prio = ((new cljs.core.Keyword(null,"length","length",588987862).cljs$core$IFn$_invoke$arity$1(n) + pz15.bfs.walk_dist(s)) + (((2) * pz15.bfs.manh_dist(s,pz15.bfs.target_state)) / (3)));
var new_vals = (((!(cljs.core.contains_QMARK_(r,s))))?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"reached","reached",826384279),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(r,s,n),new cljs.core.Keyword(null,"queue","queue",1455835879),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p,n,new_prio)], null):new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"reached","reached",826384279),r,new cljs.core.Keyword(null,"queue","queue",1455835879),p], null));
var new_q = new cljs.core.Keyword(null,"queue","queue",1455835879).cljs$core$IFn$_invoke$arity$1(new_vals);
var new_r = new cljs.core.Keyword(null,"reached","reached",826384279).cljs$core$IFn$_invoke$arity$1(new_vals);
var G__26341 = ns;
var G__26342 = new_q;
var G__26343 = new_r;
nn = G__26341;
p = G__26342;
r = G__26343;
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
var G__26344 = new cljs.core.Keyword(null,"prev","prev",-1597069226).cljs$core$IFn$_invoke$arity$1(n);
var G__26345 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(acc,new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(n));
n = G__26344;
acc = G__26345;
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
var G__26317 = arguments.length;
switch (G__26317) {
case 1:
return pz15.bfs.bfs_step.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return pz15.bfs.bfs_step.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(pz15.bfs.bfs_step.cljs$core$IFn$_invoke$arity$1 = (function (state){
return pz15.bfs.bfs_step.cljs$core$IFn$_invoke$arity$2(state,(10));
}));

(pz15.bfs.bfs_step.cljs$core$IFn$_invoke$arity$2 = (function (p__26318,chunk_size){
var map__26319 = p__26318;
var map__26319__$1 = cljs.core.__destructure_map(map__26319);
var bfs_state = map__26319__$1;
var p = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26319__$1,new cljs.core.Keyword(null,"p","p",151049309));
var r = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26319__$1,new cljs.core.Keyword(null,"r","r",-471384190));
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
var G__26359 = (step + (1));
var G__26360 = new_p;
var G__26361 = new_r;
step = G__26359;
p__$1 = G__26360;
r__$1 = G__26361;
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
var G__26368 = new_reached;
var G__26369 = new_queue;
r = G__26368;
p = G__26369;
continue;
} else {
return pz15.bfs.node_to_list(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.peek(p),(0)));
}
break;
}
});

//# sourceMappingURL=pz15.bfs.js.map
