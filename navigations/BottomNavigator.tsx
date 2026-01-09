import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"

import { NavigationContainer } from "@react-navigation/native";

import WelcomeScreen from "../screens/WelcomeScreen";
import FormularioScreen from "../screens/FormularioScreen";
import ImcScreen from "../screens/ImcScreen";
import ListaExternaScreen from "../screens/ListaExternaScreen";


const Tabs = createBottomTabNavigator();

function MyTabs() {
    return (
        <Tabs.Navigator initialRouteName="IMC">
            <Tabs.Screen name="Welcome" component={WelcomeScreen} />
            <Tabs.Screen name="Formulario" component={FormularioScreen} />
            <Tabs.Screen name="IMC" component={ImcScreen} />
            <Tabs.Screen name="ListaExterna" component={ListaExternaScreen} />
        </Tabs.Navigator>
    )
}

export default function BottonTab(){
    return(
        <NavigationContainer>
            <MyTabs />
        </NavigationContainer>
    )
}
