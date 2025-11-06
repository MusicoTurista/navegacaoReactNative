import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { Link } from 'expo-router';

import CardNoticia from '../../../components/CardNoticia';

const categoria = "Esportes"

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ScrollView style={{marginTop:12}}>   
        <CardNoticia category = {categoria}
          title = "NOTICIA 1"
          description = "Esta é a noticia 2"
        /> 
        <CardNoticia category = {categoria}
          title = "NOTICIA 2"
          description = "Esta é a noticia 2"
        />       
        <CardNoticia category = {categoria}
          title = "NOTICIA 3"
          description = "Esta é a noticia 3"
        />       
        <CardNoticia category = {categoria}
          title = "NOTICIA 4"
          description = "Esta é a noticia 5"
        />       
        <CardNoticia category = {categoria}
          title = "NOTICIA 5"
          description = "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quas ipsum adipisci possimus quaerat, voluptas nihil esse optio quidem praesentium necessitatibus atque voluptates hic, culpa fugit deleniti quibusdam, ab obcaecati recusandae."
          
        />       
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12, // se seu RN não suportar 'gap', troque por margens nos filhos
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  button: {
    padding: 10,
    backgroundColor: '#afc9e8ff',
    borderRadius: 12,
  },
});