import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import BottonTab from './navigations/BottomNavigator';

export default function App() {
  return (
    <BottonTab />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2e14a3ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
