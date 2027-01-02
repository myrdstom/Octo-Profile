import { configureStore, Tuple } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import rootReducer from '../reducers/mainReducer';
import { rootSaga } from '../Sagas/rootSaga';

const sagaMiddleware = createSagaMiddleware();
const store = configureStore({ reducer: rootReducer, middleware: () => new Tuple(sagaMiddleware) });

sagaMiddleware.run(rootSaga);

export default store;
