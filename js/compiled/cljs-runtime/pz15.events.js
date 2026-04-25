goog.provide('pz15.events');
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","initialize-db","pz15.events/initialize-db",603333367),(function (_,___$1){
return pz15.db.default_db;
}));
pz15.events.states_move = (function pz15$events$states_move(p__17490){
var vec__17491 = p__17490;
var prev_state = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17491,(0),null);
var state = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17491,(1),null);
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
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","play-solution","pz15.events/play-solution",674303489),(function (p__17499,p__17500){
var map__17501 = p__17499;
var map__17501__$1 = cljs.core.__destructure_map(map__17501);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17501__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__17502 = p__17500;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17502,(0),null);
var sol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17502,(1),null);
if(((cljs.core.vector_QMARK_(sol)) && ((cljs.core.count(sol) > (1))))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"solving","solving",-175043197),true),new cljs.core.Keyword(null,"fx","fx",-1237829572),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p__17508){
var map__17509 = p__17508;
var map__17509__$1 = cljs.core.__destructure_map(map__17509);
var dispatch = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17509__$1,new cljs.core.Keyword(null,"dispatch","dispatch",1319337009));
var ms = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17509__$1,new cljs.core.Keyword(null,"ms","ms",-1152709733));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch-later","dispatch-later",291951390),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ms","ms",-1152709733),ms,new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),dispatch], null)], null);
}),pz15.events.states_to_events(sol)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch-later","dispatch-later",291951390),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ms","ms",-1152709733),((128) * (cljs.core.count(sol) - (1))),new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("pz15.events","stop-solve","pz15.events/stop-solve",896187541)], null)], null)], null))], null);
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"solving","solving",-175043197),false)], null);
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","timeout-left","pz15.events/timeout-left",-1394673148),(function (p__17510,p__17511){
var map__17512 = p__17510;
var map__17512__$1 = cljs.core.__destructure_map(map__17512);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17512__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__17513 = p__17511;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17513,(0),null);
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"state","state",-1988618099),pz15.db.move_left)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","timeout-right","pz15.events/timeout-right",22649708),(function (p__17516,p__17517){
var map__17518 = p__17516;
var map__17518__$1 = cljs.core.__destructure_map(map__17518);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17518__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__17519 = p__17517;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17519,(0),null);
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"state","state",-1988618099),pz15.db.move_right)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","timeout-up","pz15.events/timeout-up",-1261138942),(function (p__17523,p__17524){
var map__17525 = p__17523;
var map__17525__$1 = cljs.core.__destructure_map(map__17525);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17525__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__17526 = p__17524;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17526,(0),null);
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"state","state",-1988618099),pz15.db.move_up)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","timeout-down","pz15.events/timeout-down",-1122333238),(function (p__17532,p__17533){
var map__17534 = p__17532;
var map__17534__$1 = cljs.core.__destructure_map(map__17534);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17534__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__17535 = p__17533;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17535,(0),null);
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.update.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"state","state",-1988618099),pz15.db.move_down)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","key-left","pz15.events/key-left",-945053855),(function (db,p__17538){
var vec__17539 = p__17538;
var seq__17540 = cljs.core.seq(vec__17539);
var first__17541 = cljs.core.first(seq__17540);
var seq__17540__$1 = cljs.core.next(seq__17540);
var _ = first__17541;
var args = seq__17540__$1;
if(((cljs.core.not(new cljs.core.Keyword(null,"solving","solving",-175043197).cljs$core$IFn$_invoke$arity$1(db))) || (cljs.core.seq(args)))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"state","state",-1988618099),pz15.db.move_left);
} else {
return db;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","key-right","pz15.events/key-right",898237066),(function (db,p__17545){
var vec__17547 = p__17545;
var seq__17548 = cljs.core.seq(vec__17547);
var first__17549 = cljs.core.first(seq__17548);
var seq__17548__$1 = cljs.core.next(seq__17548);
var _ = first__17549;
var args = seq__17548__$1;
if(((cljs.core.not(new cljs.core.Keyword(null,"solving","solving",-175043197).cljs$core$IFn$_invoke$arity$1(db))) || (cljs.core.seq(args)))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"state","state",-1988618099),pz15.db.move_right);
} else {
return db;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","key-up","pz15.events/key-up",-193450930),(function (db,p__17554){
var vec__17555 = p__17554;
var seq__17556 = cljs.core.seq(vec__17555);
var first__17557 = cljs.core.first(seq__17556);
var seq__17556__$1 = cljs.core.next(seq__17556);
var _ = first__17557;
var args = seq__17556__$1;
if(((cljs.core.not(new cljs.core.Keyword(null,"solving","solving",-175043197).cljs$core$IFn$_invoke$arity$1(db))) || (cljs.core.seq(args)))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"state","state",-1988618099),pz15.db.move_up);
} else {
return db;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","key-down","pz15.events/key-down",-1790263068),(function (db,p__17563){
var vec__17565 = p__17563;
var seq__17566 = cljs.core.seq(vec__17565);
var first__17567 = cljs.core.first(seq__17566);
var seq__17566__$1 = cljs.core.next(seq__17566);
var _ = first__17567;
var args = seq__17566__$1;
if(((cljs.core.not(new cljs.core.Keyword(null,"solving","solving",-175043197).cljs$core$IFn$_invoke$arity$1(db))) || (cljs.core.seq(args)))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"state","state",-1988618099),pz15.db.move_down);
} else {
return db;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","shuffle","pz15.events/shuffle",349000693),(function (db,_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(db,new cljs.core.Keyword(null,"state","state",-1988618099),pz15.db.random_state(),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"solution","solution",-1727231491),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"solving","solving",-175043197),false,new cljs.core.Keyword(null,"need-to-solve","need-to-solve",-258791151),false,new cljs.core.Keyword(null,"bfs-state","bfs-state",1878673491),null,new cljs.core.Keyword(null,"solve-start-time","solve-start-time",1560874637),null,new cljs.core.Keyword(null,"solve-end-time","solve-end-time",134619613),null], 0));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","new-solve","pz15.events/new-solve",-1876562329),(function (p__17571,_){
var map__17572 = p__17571;
var map__17572__$1 = cljs.core.__destructure_map(map__17572);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17572__$1,new cljs.core.Keyword(null,"db","db",993250759));
if(cljs.core.not(new cljs.core.Keyword(null,"solving","solving",-175043197).cljs$core$IFn$_invoke$arity$1(db))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(db,new cljs.core.Keyword(null,"solving","solving",-175043197),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"need-to-solve","need-to-solve",-258791151),true,new cljs.core.Keyword(null,"solution","solution",-1727231491),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"bfs-state","bfs-state",1878673491),null,new cljs.core.Keyword(null,"solve-start-time","solve-start-time",1560874637),Date.now(),new cljs.core.Keyword(null,"solve-end-time","solve-end-time",134619613),null], 0)),new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("pz15.events","do-new-solve","pz15.events/do-new-solve",-738758247)], null)], null);
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),db], null);
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","do-new-solve","pz15.events/do-new-solve",-738758247),(function (p__17575,_){
var map__17576 = p__17575;
var map__17576__$1 = cljs.core.__destructure_map(map__17576);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17576__$1,new cljs.core.Keyword(null,"db","db",993250759));
var bfs_state = pz15.bfs.bfs_init(new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(db));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"bfs-state","bfs-state",1878673491),bfs_state),new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("pz15.events","solver-step","pz15.events/solver-step",-2064372285)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","solver-step","pz15.events/solver-step",-2064372285),(function (p__17578,_){
var map__17579 = p__17578;
var map__17579__$1 = cljs.core.__destructure_map(map__17579);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17579__$1,new cljs.core.Keyword(null,"db","db",993250759));
var bfs_state = pz15.bfs.bfs_step.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"bfs-state","bfs-state",1878673491).cljs$core$IFn$_invoke$arity$1(db),(10));
if(cljs.core.truth_(new cljs.core.Keyword(null,"done?","done?",-1847001718).cljs$core$IFn$_invoke$arity$1(bfs_state))){
var sol = new cljs.core.Keyword(null,"solution","solution",-1727231491).cljs$core$IFn$_invoke$arity$1(bfs_state);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(db,new cljs.core.Keyword(null,"solution","solution",-1727231491),sol,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"solving","solving",-175043197),false,new cljs.core.Keyword(null,"bfs-state","bfs-state",1878673491),null,new cljs.core.Keyword(null,"need-to-solve","need-to-solve",-258791151),false], 0)),new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),((cljs.core.seq(sol))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("pz15.events","play-solution","pz15.events/play-solution",674303489),sol], null):null)], null);
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"bfs-state","bfs-state",1878673491),bfs_state),new cljs.core.Keyword(null,"dispatch-later","dispatch-later",291951390),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ms","ms",-1152709733),(0),new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("pz15.events","solver-step","pz15.events/solver-step",-2064372285)], null)], null)], null)], null);
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("pz15.events","move-tile","pz15.events/move-tile",-683745130),(function (db,p__17580){
var vec__17582 = p__17580;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17582,(0),null);
var tile_number = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17582,(1),null);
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
if(cljs.core.truth_((function (){var and__5043__auto__ = direction;
if(cljs.core.truth_(and__5043__auto__)){
return cljs.core.not(new cljs.core.Keyword(null,"solving","solving",-175043197).cljs$core$IFn$_invoke$arity$1(db));
} else {
return and__5043__auto__;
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
