import { BrowserRouter, Route, Routes } from 'react-router';
import { Provider } from 'react-redux';
import { SnackbarProvider } from 'notistack';
import store from './redux/store/combineStore';
import FilterProfile from './components/FilterProfile';
import ViewProfile from './components/ViewProfile';

function App() {
    return (
        <Provider store={store}>
            <SnackbarProvider anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<FilterProfile />} />
                        <Route path="/profile" element={<ViewProfile />} />
                    </Routes>
                </BrowserRouter>
            </SnackbarProvider>
        </Provider>
    );
}

export default App;
