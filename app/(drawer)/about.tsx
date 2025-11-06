import { View, Text, Pressable, StyleSheet, Image } from 'react-native';
import { Link } from 'expo-router';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.container2}>
        <Text style={styles.title}>Sobre</Text>
        <Image source={require('../../assets/images/jornal.png')} style = {styles.icon}/>
        <View style={{ backgroundColor: "#5e5e5eff", height: 2, width: 380 }} />
      </View>

      <Text style={{fontSize: 15}}>
        {"Esse é um pequeno app de Noticias"}
        {'\n'}
        {'\n'}
        {"Ele foi feito com o intuito de praticar:"}
        {'\n'}
        {"    • Navegação utilizando o expo-router"}
        {'\n'}
        {"    • Drawer"}
        {'\n'}
        {"    • Tabs"}
        {'\n'}
        {"    • Stacks"}
      </Text>
    </View>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 12, // se seu RN não suportar 'gap', troque por margens nos filhos
    padding: 25,
  },
  icon: {
    width: 100,
    height: 100,
  },
  container2: {
    gap: 12, // se seu RN não suportar 'gap', troque por margens nos filhos
    padding: 25,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
});