import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { Link } from 'expo-router';

import CardNoticia from '../../../components/CardNoticia';

const categoria = "TECNOLOGIA"

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ScrollView style={{marginTop:12}}>
        <CardNoticia category = {categoria}
          title = "NOTICIA Tecnologia 1"
          description = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta porro maxime nemo animi numquam libero aperiam expedita? Fugiat hic consequuntur magni magnam veniam! Ipsam exercitationem quibusdam officia impedit. Sequi, aliquid?Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta porro maxime nemo animi numquam libero aperiam expedita? Fugiat hic consequuntur magni magnam veniam! Ipsam exercitationem quibusdam officia impedit. Sequi, aliquid?Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta porro maxime nemo animi numquam libero aperiam expedita? Fugiat hic consequuntur magni magnam veniam! Ipsam exercitationem quibusdam officia impedit. Sequi, aliquid?Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta porro maxime nemo animi numquam libero aperiam expedita? Fugiat hic consequuntur magni magnam veniam! Ipsam exercitationem quibusdam officia impedit. Sequi, aliquid? Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta porro maxime nemo animi numquam libero aperiam expedita? Fugiat hic consequuntur magni magnam veniam! Ipsam exercitationem quibusdam officia impedit. Sequi, aliquid?Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta porro maxime nemo animi numquam libero aperiam expedita? Fugiat hic consequuntur magni magnam veniam! Ipsam exercitationem quibusdam officia impedit. Sequi, aliquid?Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta porro maxime nemo animi numquam libero aperiam expedita? Fugiat hic consequuntur magni magnam veniam! Ipsam exercitationem quibusdam officia impedit. Sequi, aliquid?Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta porro maxime nemo animi numquam libero aperiam expedita? Fugiat hic consequuntur magni magnam veniam! Ipsam exercitationem quibusdam officia impedit. Sequi, aliquid?"
        />   
        <CardNoticia category = {categoria}
          title = "NOTICIA Tecnologia 2"
          description = "Esta é a noticia 2"
        />       
        <CardNoticia category = {categoria}
          title = "NOTICIA Tecnologia 3"
          description = "Esta é a noticia 3"
        />       
        <CardNoticia category = {categoria}
          title = "NOTICIA Tecnologia 4"
          description = "Esta é a noticia 4"
        />       
        <CardNoticia category = {categoria}
          title = "NOTICIA Tecnologia 5"
          description = "Esta é a noticia 5"
        />       
        <CardNoticia category = {categoria}
          title = "NOTICIA Tecnologia 6"
          description = "Esta é a noticia 6"
        />       
        <CardNoticia category = {categoria}
          title = "NOTICIA Tecnologia 7"
          description = "Esta é a noticia 7"
        />       
        <CardNoticia category = {categoria}
          title = "NOTICIA Tecnologia 8"
          description = "Esta é a noticia 8"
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