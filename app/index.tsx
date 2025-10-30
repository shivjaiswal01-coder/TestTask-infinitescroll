import { SafeAreaView } from 'react-native-safe-area-context';

import Home from '@/src/pages/Home';

const App = () => {
    return (
        <SafeAreaView style={{ flex: 1 }} >
            <Home />
        </SafeAreaView>
    );
}

export default App;
