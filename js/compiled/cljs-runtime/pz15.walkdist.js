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
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__15944){
var vec__15946 = p__15944;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15946,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15946,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [k,(f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(v) : f.call(null,v))], null);
}),m));
});
pz15.walkdist.with_index = (function pz15$walkdist$with_index(p__15955){
var vec__15956 = p__15955;
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15956,(0),null);
var y = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15956,(1),null);
var v = vec__15956;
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
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__15983){
var vec__15984 = p__15983;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15984,(0),null);
var vec__15987 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15984,(1),null);
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15987,(0),null);
var y = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15987,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [n,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [y,x], null)], null);
}),coords);
});
pz15.walkdist.transpose_state = (function pz15$walkdist$transpose_state(s){
var coords = pz15.walkdist.state_coords(s);
var new_zero = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(coords,(0)),(1));
var new_board = (function (){var tc = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.sorted_map(),cljs.core.seq(cljs.core.group_by((function (p__15996){
var vec__15998 = p__15996;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15998,(0),null);
var vec__16002 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15998,(1),null);
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16002,(0),null);
var y = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16002,(1),null);
return x;
}),pz15.walkdist.transpose_coords(coords))));
var iter__5523__auto__ = (function pz15$walkdist$transpose_state_$_iter__16007(s__16008){
return (new cljs.core.LazySeq(null,(function (){
var s__16008__$1 = s__16008;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__16008__$1);
if(temp__5804__auto__){
var s__16008__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__16008__$2)){
var c__5521__auto__ = cljs.core.chunk_first(s__16008__$2);
var size__5522__auto__ = cljs.core.count(c__5521__auto__);
var b__16010 = cljs.core.chunk_buffer(size__5522__auto__);
if((function (){var i__16009 = (0);
while(true){
if((i__16009 < size__5522__auto__)){
var vec__16017 = cljs.core._nth(c__5521__auto__,i__16009);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16017,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16017,(1),null);
cljs.core.chunk_append(b__16010,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(((function (i__16009,vec__16017,k,v,c__5521__auto__,size__5522__auto__,b__16010,s__16008__$2,temp__5804__auto__,tc,coords,new_zero){
return (function (p__16037){
var vec__16045 = p__16037;
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16045,(0),null);
var vec__16048 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16045,(1),null);
var a = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16048,(0),null);
var b = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16048,(1),null);
return cljs.core.PersistentArrayMap.createAsIfByAssoc([x,b]);
});})(i__16009,vec__16017,k,v,c__5521__auto__,size__5522__auto__,b__16010,s__16008__$2,temp__5804__auto__,tc,coords,new_zero))
,v)));

var G__16247 = (i__16009 + (1));
i__16009 = G__16247;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__16010),pz15$walkdist$transpose_state_$_iter__16007(cljs.core.chunk_rest(s__16008__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__16010),null);
}
} else {
var vec__16065 = cljs.core.first(s__16008__$2);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16065,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16065,(1),null);
return cljs.core.cons(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(((function (vec__16065,k,v,s__16008__$2,temp__5804__auto__,tc,coords,new_zero){
return (function (p__16069){
var vec__16071 = p__16069;
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16071,(0),null);
var vec__16074 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16071,(1),null);
var a = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16074,(0),null);
var b = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16074,(1),null);
return cljs.core.PersistentArrayMap.createAsIfByAssoc([x,b]);
});})(vec__16065,k,v,s__16008__$2,temp__5804__auto__,tc,coords,new_zero))
,v)),pz15$walkdist$transpose_state_$_iter__16007(cljs.core.rest(s__16008__$2)));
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
pz15.walkdist.state_to_rows = (function pz15$walkdist$state_to_rows(p__16093){
var map__16095 = p__16093;
var map__16095__$1 = cljs.core.__destructure_map(map__16095);
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16095__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
var zero = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16095__$1,new cljs.core.Keyword(null,"zero","zero",-858964576));
var new_board = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(pz15.walkdist.row_to_freqs,board);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),new_board,new cljs.core.Keyword(null,"zero","zero",-858964576),zero], null);
});
pz15.walkdist.state_to_cols = (function pz15$walkdist$state_to_cols(p__16100){
var map__16101 = p__16100;
var map__16101__$1 = cljs.core.__destructure_map(map__16101);
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16101__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
var zero = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16101__$1,new cljs.core.Keyword(null,"zero","zero",-858964576));
var new_board = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(pz15.walkdist.col_to_freqs,board);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),new_board,new cljs.core.Keyword(null,"zero","zero",-858964576),zero], null);
});
pz15.walkdist.manh_dist = (function pz15$walkdist$manh_dist(s,t){
var c1 = pz15.walkdist.state_coords(s);
var c2 = pz15.walkdist.state_coords(t);
return pz15.walkdist.sum_seq((function (){var iter__5523__auto__ = (function pz15$walkdist$manh_dist_$_iter__16107(s__16108){
return (new cljs.core.LazySeq(null,(function (){
var s__16108__$1 = s__16108;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__16108__$1);
if(temp__5804__auto__){
var s__16108__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__16108__$2)){
var c__5521__auto__ = cljs.core.chunk_first(s__16108__$2);
var size__5522__auto__ = cljs.core.count(c__5521__auto__);
var b__16110 = cljs.core.chunk_buffer(size__5522__auto__);
if((function (){var i__16109 = (0);
while(true){
if((i__16109 < size__5522__auto__)){
var vec__16111 = cljs.core._nth(c__5521__auto__,i__16109);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16111,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16111,(1),null);
cljs.core.chunk_append(b__16110,(function (){var vec__16115 = v;
var x1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16115,(0),null);
var y1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16115,(1),null);
var vec__16118 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c2,k);
var x2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16118,(0),null);
var y2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16118,(1),null);
return (cljs.core.abs((x1 - x2)) + cljs.core.abs((y1 - y2)));
})());

var G__16271 = (i__16109 + (1));
i__16109 = G__16271;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__16110),pz15$walkdist$manh_dist_$_iter__16107(cljs.core.chunk_rest(s__16108__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__16110),null);
}
} else {
var vec__16121 = cljs.core.first(s__16108__$2);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16121,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16121,(1),null);
return cljs.core.cons((function (){var vec__16125 = v;
var x1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16125,(0),null);
var y1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16125,(1),null);
var vec__16128 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c2,k);
var x2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16128,(0),null);
var y2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16128,(1),null);
return (cljs.core.abs((x1 - x2)) + cljs.core.abs((y1 - y2)));
})(),pz15$walkdist$manh_dist_$_iter__16107(cljs.core.rest(s__16108__$2)));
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
pz15.walkdist.next_node = (function pz15$walkdist$next_node(p__16132,action){
var map__16133 = p__16132;
var map__16133__$1 = cljs.core.__destructure_map(map__16133);
var state = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16133__$1,new cljs.core.Keyword(null,"state","state",-1988618099));
var length = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16133__$1,new cljs.core.Keyword(null,"length","length",588987862));
var board = new cljs.core.Keyword(null,"board","board",-1907017633).cljs$core$IFn$_invoke$arity$1(state);
var zero = new cljs.core.Keyword(null,"zero","zero",-858964576).cljs$core$IFn$_invoke$arity$1(state);
var new_pos = (zero + action);
var ret_val = ((pz15.walkdist.inside_QMARK_(new_pos))?(function (){var new_row = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(board,new_pos);
var uniq_elts = cljs.core.set(cljs.core.keys(new_row));
var cur_row = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(board,zero);
var new_nodes = (function (){var iter__5523__auto__ = (function pz15$walkdist$next_node_$_iter__16134(s__16135){
return (new cljs.core.LazySeq(null,(function (){
var s__16135__$1 = s__16135;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__16135__$1);
if(temp__5804__auto__){
var s__16135__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__16135__$2)){
var c__5521__auto__ = cljs.core.chunk_first(s__16135__$2);
var size__5522__auto__ = cljs.core.count(c__5521__auto__);
var b__16137 = cljs.core.chunk_buffer(size__5522__auto__);
if((function (){var i__16136 = (0);
while(true){
if((i__16136 < size__5522__auto__)){
var x = cljs.core._nth(c__5521__auto__,i__16136);
cljs.core.chunk_append(b__16137,(function (){var new_board = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(board,new_pos,pz15.walkdist.inc_map(new_row,x)),zero,pz15.walkdist.change_zero_row(cur_row,x)),new cljs.core.Keyword(null,"zero","zero",-858964576),new_pos], null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"state","state",-1988618099),new_board,new cljs.core.Keyword(null,"length","length",588987862),(length + (1))], null);
})());

var G__16305 = (i__16136 + (1));
i__16136 = G__16305;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__16137),pz15$walkdist$next_node_$_iter__16134(cljs.core.chunk_rest(s__16135__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__16137),null);
}
} else {
var x = cljs.core.first(s__16135__$2);
return cljs.core.cons((function (){var new_board = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"board","board",-1907017633),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(board,new_pos,pz15.walkdist.inc_map(new_row,x)),zero,pz15.walkdist.change_zero_row(cur_row,x)),new cljs.core.Keyword(null,"zero","zero",-858964576),new_pos], null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"state","state",-1988618099),new_board,new cljs.core.Keyword(null,"length","length",588987862),(length + (1))], null);
})(),pz15$walkdist$next_node_$_iter__16134(cljs.core.rest(s__16135__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5523__auto__(uniq_elts);
})();
return cljs.core.vec(new_nodes);
})():cljs.core.PersistentVector.EMPTY);
return ret_val;
});
pz15.walkdist.expand = (function pz15$walkdist$expand(node,reached,q){
var next_nodes = cljs.core.flatten((function (){var iter__5523__auto__ = (function pz15$walkdist$expand_$_iter__16142(s__16143){
return (new cljs.core.LazySeq(null,(function (){
var s__16143__$1 = s__16143;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__16143__$1);
if(temp__5804__auto__){
var s__16143__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__16143__$2)){
var c__5521__auto__ = cljs.core.chunk_first(s__16143__$2);
var size__5522__auto__ = cljs.core.count(c__5521__auto__);
var b__16145 = cljs.core.chunk_buffer(size__5522__auto__);
if((function (){var i__16144 = (0);
while(true){
if((i__16144 < size__5522__auto__)){
var action = cljs.core._nth(c__5521__auto__,i__16144);
cljs.core.chunk_append(b__16145,pz15.walkdist.next_node(node,action));

var G__16315 = (i__16144 + (1));
i__16144 = G__16315;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__16145),pz15$walkdist$expand_$_iter__16142(cljs.core.chunk_rest(s__16143__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__16145),null);
}
} else {
var action = cljs.core.first(s__16143__$2);
return cljs.core.cons(pz15.walkdist.next_node(node,action),pz15$walkdist$expand_$_iter__16142(cljs.core.rest(s__16143__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5523__auto__(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(-1)], null));
})());
var nn = next_nodes;
var p = q;
var r = reached;
while(true){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(nn),(0))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"queue","queue",1455835879),p,new cljs.core.Keyword(null,"reached","reached",826384279),r], null);
} else {
var vec__16176 = nn;
var seq__16177 = cljs.core.seq(vec__16176);
var first__16178 = cljs.core.first(seq__16177);
var seq__16177__$1 = cljs.core.next(seq__16177);
var n = first__16178;
var ns = seq__16177__$1;
var s = new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(n);
var new_vals = (((!(cljs.core.contains_QMARK_(r,s))))?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"reached","reached",826384279),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(r,s,n),new cljs.core.Keyword(null,"queue","queue",1455835879),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p,n,new cljs.core.Keyword(null,"length","length",588987862).cljs$core$IFn$_invoke$arity$1(n))], null):new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"reached","reached",826384279),r,new cljs.core.Keyword(null,"queue","queue",1455835879),p], null));
var new_q = new cljs.core.Keyword(null,"queue","queue",1455835879).cljs$core$IFn$_invoke$arity$1(new_vals);
var new_r = new cljs.core.Keyword(null,"reached","reached",826384279).cljs$core$IFn$_invoke$arity$1(new_vals);
var G__16334 = ns;
var G__16335 = new_q;
var G__16336 = new_r;
nn = G__16334;
p = G__16335;
r = G__16336;
continue;
}
break;
}
});
pz15.walkdist.get_dists = (function pz15$walkdist$get_dists(m){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5523__auto__ = (function pz15$walkdist$get_dists_$_iter__16181(s__16182){
return (new cljs.core.LazySeq(null,(function (){
var s__16182__$1 = s__16182;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__16182__$1);
if(temp__5804__auto__){
var s__16182__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__16182__$2)){
var c__5521__auto__ = cljs.core.chunk_first(s__16182__$2);
var size__5522__auto__ = cljs.core.count(c__5521__auto__);
var b__16184 = cljs.core.chunk_buffer(size__5522__auto__);
if((function (){var i__16183 = (0);
while(true){
if((i__16183 < size__5522__auto__)){
var vec__16190 = cljs.core._nth(c__5521__auto__,i__16183);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16190,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16190,(1),null);
cljs.core.chunk_append(b__16184,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [k,((function (i__16183,vec__16190,k,v,c__5521__auto__,size__5522__auto__,b__16184,s__16182__$2,temp__5804__auto__){
return (function (x){
return new cljs.core.Keyword(null,"length","length",588987862).cljs$core$IFn$_invoke$arity$1(x);
});})(i__16183,vec__16190,k,v,c__5521__auto__,size__5522__auto__,b__16184,s__16182__$2,temp__5804__auto__))
(v)], null));

var G__16342 = (i__16183 + (1));
i__16183 = G__16342;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__16184),pz15$walkdist$get_dists_$_iter__16181(cljs.core.chunk_rest(s__16182__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__16184),null);
}
} else {
var vec__16195 = cljs.core.first(s__16182__$2);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16195,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16195,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [k,((function (vec__16195,k,v,s__16182__$2,temp__5804__auto__){
return (function (x){
return new cljs.core.Keyword(null,"length","length",588987862).cljs$core$IFn$_invoke$arity$1(x);
});})(vec__16195,k,v,s__16182__$2,temp__5804__auto__))
(v)], null),pz15$walkdist$get_dists_$_iter__16181(cljs.core.rest(s__16182__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5523__auto__(m);
})());
});
pz15.walkdist.node_to_list = (function pz15$walkdist$node_to_list(node){
var n = node;
var acc = cljs.core.PersistentVector.EMPTY;
while(true){
if((!((!((new cljs.core.Keyword(null,"prev","prev",-1597069226).cljs$core$IFn$_invoke$arity$1(n) == null)))))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(acc,new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(n));
} else {
var G__16343 = new cljs.core.Keyword(null,"prev","prev",-1597069226).cljs$core$IFn$_invoke$arity$1(n);
var G__16344 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(acc,new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(n));
n = G__16343;
acc = G__16344;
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
var G__16345 = new_reached;
var G__16346 = new_queue;
r = G__16345;
p = G__16346;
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
