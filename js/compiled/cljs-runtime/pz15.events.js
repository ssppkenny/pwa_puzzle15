goog.provide('pz15.events');
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","initialize-db","pz15.events/initialize-db",603333367),(function (_,___$1){
return pz15.db.default_db;
}));
pz15.events.states_move = (function pz15$events$states_move(p__26321){
var vec__26322 = p__26321;
var prev_state = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26322,(0),null);
var state = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26322,(1),null);
var prev_board = new cljs.core.Keyword(null,"board","board",-1907017633).cljs$core$IFn$_invoke$arity$1(prev_state);
var board = new cljs.core.Keyword(null,"board","board",-1907017633).cljs$core$IFn$_invoke$arity$1(state);
var prev_zero = new cljs.core.Keyword(null,"zero","zero",-858964576).cljs$core$IFn$_invoke$arity$1(prev_state);
var zero = new cljs.core.Keyword(null,"zero","zero",-858964576).cljs$core$IFn$_invoke$arity$1(state);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(zero,prev_zero)){
return (zero - prev_zero);
} else {
var row = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(board,zero);
var prev_row = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(prev_board,zero);
var zero_prev = cljs.core.get.cljs$core$IFn$_invoke$arity$2(prev_row,(0));
var zero_n = cljs.core.get.cljs$core$IFn$_invoke$arity$2(row,(0));
return ((zero_n - zero_prev) * (10));
}
});
pz15.events.action_to_event = (function pz15$events$action_to_event(a){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(a,(1))){
return new cljs.core.Keyword("pz15.events","timeout-up","pz15.events/timeout-up",-1261138942);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(a,(-1))){
return new cljs.core.Keyword("pz15.events","timeout-down","pz15.events/timeout-down",-1122333238);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(a,(10))){
return new cljs.core.Keyword("pz15.events","timeout-left","pz15.events/timeout-left",-1394673148);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(a,(-10))){
return new cljs.core.Keyword("pz15.events","timeout-right","pz15.events/timeout-right",22649708);
} else {
return null;
}
}
}
}
});
pz15.events.states_to_events = (function pz15$events$states_to_events(states){
var pairs = cljs.core.map.cljs$core$IFn$_invoke$arity$3(cljs.core.vector,cljs.core.rest(states),states);
var events = cljs.core.reverse(cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(pz15.events.states_move,pairs));
var key_events = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(pz15.events.action_to_event,events);
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2((function (i,e){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [e,(1)], null),new cljs.core.Keyword(null,"ms","ms",-1152709733),((500) * i)], null);
}),key_events),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("pz15.events","timeout-solved","pz15.events/timeout-solved",-73615761)], null),new cljs.core.Keyword(null,"ms","ms",-1152709733),((500) * cljs.core.count(key_events))], null)], null));
});
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","play-solution","pz15.events/play-solution",674303489),(function (p__26326,p__26327){
var map__26328 = p__26326;
var map__26328__$1 = cljs.core.__destructure_map(map__26328);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26328__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__26329 = p__26327;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26329,(0),null);
var sol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26329,(1),null);
if(((cljs.core.vector_QMARK_(sol)) && ((cljs.core.count(sol) > (1))))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"solving","solving",-175043197),true),new cljs.core.Keyword(null,"fx","fx",-1237829572),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p__26333){
var map__26334 = p__26333;
var map__26334__$1 = cljs.core.__destructure_map(map__26334);
var dispatch = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26334__$1,new cljs.core.Keyword(null,"dispatch","dispatch",1319337009));
var ms = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26334__$1,new cljs.core.Keyword(null,"ms","ms",-1152709733));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch-later","dispatch-later",291951390),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ms","ms",-1152709733),ms,new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),dispatch], null)], null);
}),pz15.events.states_to_events(sol)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch-later","dispatch-later",291951390),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ms","ms",-1152709733),((128) * (cljs.core.count(sol) - (1))),new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("pz15.events","stop-solve","pz15.events/stop-solve",896187541)], null)], null)], null))], null);
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"solving","solving",-175043197),false)], null);
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","timeout-left","pz15.events/timeout-left",-1394673148),(function (p__26335,p__26336){
var map__26337 = p__26335;
var map__26337__$1 = cljs.core.__destructure_map(map__26337);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26337__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__26338 = p__26336;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26338,(0),null);
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"state","state",-1988618099),pz15.db.move_left)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","timeout-right","pz15.events/timeout-right",22649708),(function (p__26346,p__26347){
var map__26348 = p__26346;
var map__26348__$1 = cljs.core.__destructure_map(map__26348);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26348__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__26349 = p__26347;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26349,(0),null);
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"state","state",-1988618099),pz15.db.move_right)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","timeout-up","pz15.events/timeout-up",-1261138942),(function (p__26353,p__26354){
var map__26355 = p__26353;
var map__26355__$1 = cljs.core.__destructure_map(map__26355);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26355__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__26356 = p__26354;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26356,(0),null);
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"state","state",-1988618099),pz15.db.move_up)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","timeout-down","pz15.events/timeout-down",-1122333238),(function (p__26362,p__26363){
var map__26364 = p__26362;
var map__26364__$1 = cljs.core.__destructure_map(map__26364);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26364__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__26365 = p__26363;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26365,(0),null);
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"state","state",-1988618099),pz15.db.move_down)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","key-left","pz15.events/key-left",-945053855),(function (db,p__26370){
var vec__26371 = p__26370;
var seq__26372 = cljs.core.seq(vec__26371);
var first__26373 = cljs.core.first(seq__26372);
var seq__26372__$1 = cljs.core.next(seq__26372);
var _ = first__26373;
var args = seq__26372__$1;
if(((cljs.core.not(new cljs.core.Keyword(null,"solving","solving",-175043197).cljs$core$IFn$_invoke$arity$1(db))) || (cljs.core.seq(args)))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"state","state",-1988618099),pz15.db.move_left);
} else {
return db;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","key-right","pz15.events/key-right",898237066),(function (db,p__26374){
var vec__26375 = p__26374;
var seq__26376 = cljs.core.seq(vec__26375);
var first__26377 = cljs.core.first(seq__26376);
var seq__26376__$1 = cljs.core.next(seq__26376);
var _ = first__26377;
var args = seq__26376__$1;
if(((cljs.core.not(new cljs.core.Keyword(null,"solving","solving",-175043197).cljs$core$IFn$_invoke$arity$1(db))) || (cljs.core.seq(args)))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"state","state",-1988618099),pz15.db.move_right);
} else {
return db;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","key-up","pz15.events/key-up",-193450930),(function (db,p__26378){
var vec__26379 = p__26378;
var seq__26380 = cljs.core.seq(vec__26379);
var first__26381 = cljs.core.first(seq__26380);
var seq__26380__$1 = cljs.core.next(seq__26380);
var _ = first__26381;
var args = seq__26380__$1;
if(((cljs.core.not(new cljs.core.Keyword(null,"solving","solving",-175043197).cljs$core$IFn$_invoke$arity$1(db))) || (cljs.core.seq(args)))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"state","state",-1988618099),pz15.db.move_up);
} else {
return db;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","key-down","pz15.events/key-down",-1790263068),(function (db,p__26382){
var vec__26383 = p__26382;
var seq__26384 = cljs.core.seq(vec__26383);
var first__26385 = cljs.core.first(seq__26384);
var seq__26384__$1 = cljs.core.next(seq__26384);
var _ = first__26385;
var args = seq__26384__$1;
if(((cljs.core.not(new cljs.core.Keyword(null,"solving","solving",-175043197).cljs$core$IFn$_invoke$arity$1(db))) || (cljs.core.seq(args)))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"state","state",-1988618099),pz15.db.move_down);
} else {
return db;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","shuffle","pz15.events/shuffle",349000693),(function (db,_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(db,new cljs.core.Keyword(null,"state","state",-1988618099),pz15.db.random_state(),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"solution","solution",-1727231491),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"solving","solving",-175043197),false,new cljs.core.Keyword(null,"need-to-solve","need-to-solve",-258791151),false,new cljs.core.Keyword(null,"bfs-state","bfs-state",1878673491),null,new cljs.core.Keyword(null,"solve-start-time","solve-start-time",1560874637),null,new cljs.core.Keyword(null,"solve-end-time","solve-end-time",134619613),null], 0));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","new-solve","pz15.events/new-solve",-1876562329),(function (p__26386,_){
var map__26387 = p__26386;
var map__26387__$1 = cljs.core.__destructure_map(map__26387);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26387__$1,new cljs.core.Keyword(null,"db","db",993250759));
if(cljs.core.not(new cljs.core.Keyword(null,"solving","solving",-175043197).cljs$core$IFn$_invoke$arity$1(db))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(db,new cljs.core.Keyword(null,"solving","solving",-175043197),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"need-to-solve","need-to-solve",-258791151),true,new cljs.core.Keyword(null,"solution","solution",-1727231491),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"bfs-state","bfs-state",1878673491),null,new cljs.core.Keyword(null,"solve-start-time","solve-start-time",1560874637),Date.now(),new cljs.core.Keyword(null,"solve-end-time","solve-end-time",134619613),null], 0)),new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("pz15.events","do-new-solve","pz15.events/do-new-solve",-738758247)], null)], null);
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),db], null);
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","do-new-solve","pz15.events/do-new-solve",-738758247),(function (p__26388,_){
var map__26389 = p__26388;
var map__26389__$1 = cljs.core.__destructure_map(map__26389);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26389__$1,new cljs.core.Keyword(null,"db","db",993250759));
var bfs_state = pz15.bfs.bfs_init(new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(db));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"bfs-state","bfs-state",1878673491),bfs_state),new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("pz15.events","solver-step","pz15.events/solver-step",-2064372285)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","solver-step","pz15.events/solver-step",-2064372285),(function (p__26390,_){
var map__26391 = p__26390;
var map__26391__$1 = cljs.core.__destructure_map(map__26391);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__26391__$1,new cljs.core.Keyword(null,"db","db",993250759));
var bfs_state = pz15.bfs.bfs_step.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"bfs-state","bfs-state",1878673491).cljs$core$IFn$_invoke$arity$1(db),(10));
if(cljs.core.truth_(new cljs.core.Keyword(null,"done?","done?",-1847001718).cljs$core$IFn$_invoke$arity$1(bfs_state))){
var sol = new cljs.core.Keyword(null,"solution","solution",-1727231491).cljs$core$IFn$_invoke$arity$1(bfs_state);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(db,new cljs.core.Keyword(null,"solution","solution",-1727231491),sol,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"solving","solving",-175043197),false,new cljs.core.Keyword(null,"bfs-state","bfs-state",1878673491),null,new cljs.core.Keyword(null,"need-to-solve","need-to-solve",-258791151),false], 0)),new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),((cljs.core.seq(sol))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("pz15.events","play-solution","pz15.events/play-solution",674303489),sol], null):null)], null);
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"bfs-state","bfs-state",1878673491),bfs_state),new cljs.core.Keyword(null,"dispatch-later","dispatch-later",291951390),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ms","ms",-1152709733),(0),new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("pz15.events","solver-step","pz15.events/solver-step",-2064372285)], null)], null)], null)], null);
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","move-tile","pz15.events/move-tile",-683745130),(function (db,p__26392){
var vec__26393 = p__26392;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26393,(0),null);
var tile_number = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26393,(1),null);
var state = new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(db);
var board = new cljs.core.Keyword(null,"board","board",-1907017633).cljs$core$IFn$_invoke$arity$1(state);
var zero = new cljs.core.Keyword(null,"zero","zero",-858964576).cljs$core$IFn$_invoke$arity$1(state);
var zero_col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(board,zero),(0));
var tile_row = cljs.core.first(cljs.core.keep_indexed.cljs$core$IFn$_invoke$arity$2((function (i,row){
if(cljs.core.contains_QMARK_(row,tile_number)){
return i;
} else {
return null;
}
}),board));
var tile_col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(board,tile_row),tile_number);
var direction = ((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(tile_col,zero_col)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(tile_row,(zero + (1))))))?(1):((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(tile_col,zero_col)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(tile_row,(zero - (1))))))?(-1):((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(tile_row,zero)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(tile_col,(zero_col + (1))))))?(10):((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(tile_row,zero)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(tile_col,(zero_col - (1))))))?(-10):null))));
if(cljs.core.truth_((function (){var and__5140__auto__ = direction;
if(cljs.core.truth_(and__5140__auto__)){
return cljs.core.not(new cljs.core.Keyword(null,"solving","solving",-175043197).cljs$core$IFn$_invoke$arity$1(db));
} else {
return and__5140__auto__;
}
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"state","state",-1988618099),pz15.db.next_state_for_action(state,direction));
} else {
return db;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","stop-solve","pz15.events/stop-solve",896187541),(function (db,_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(db,new cljs.core.Keyword(null,"solving","solving",-175043197),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"need-to-solve","need-to-solve",-258791151),false,new cljs.core.Keyword(null,"solve-end-time","solve-end-time",134619613),Date.now()], 0));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","timeout-solved","pz15.events/timeout-solved",-73615761),(function (db,_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(db,new cljs.core.Keyword(null,"solving","solving",-175043197),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"need-to-solve","need-to-solve",-258791151),false,new cljs.core.Keyword(null,"solve-end-time","solve-end-time",134619613),Date.now()], 0));
}));

//# sourceMappingURL=pz15.events.js.map
