
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { Link } from 'expo-router';

type propList = {
    category: string,
    title: string,
    description: string,
} 

export default function CardNoticia(props: propList){
    return (
        <Link href={{pathname:"/noticia", params: { category: props.category, title:props.title, description:props.description } }} asChild>
            <Pressable>
                <View style={styles.container}>
                    <Text style={styles.category}>
                        {props.category}
                    </Text>
                    <Text style={styles.title}>
                        {props.title}
                    </Text>
                    <Text numberOfLines={2}>
                        {props.description}
                    </Text>
                </View>
            </Pressable>
        </Link>
    );
}

const styles = StyleSheet.create({
  container: {
    /* flex: 1, */
    backgroundColor: '#ffffffff',
    width: 330,
    padding:10,
    borderRadius:10,
    /* height: 100, */
    marginBottom: 12,
  },
  category:{
    color: '#8a8a8aff'
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
});