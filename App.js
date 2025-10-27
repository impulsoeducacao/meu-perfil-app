import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View, Image, ActivityIndicator, ScrollView } from "react-native";

export default function App() {
  const [perfil, setPerfil] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://192.168.1.118:3000/api/perfis")
      .then((res) => res.json())
      .then((json) => {
        setPerfil(json);
        console.log(json);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Carregando...</Text>
      </View>
    );
  }

  if (!perfil) {
    return (
      <View style={styles.container}>
        <Text>Erro ao carregar os dados</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={{ alignItems: 'center', marginBottom: 20 }}>
        <Image
          source={{ uri: perfil.imagem }}
          style={{ width: 200, height: 200 }}
        />

      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.titulo}>Perfil</Text>
        <Text style={styles.texto}>Nome: {perfil.nome || 'Não informado'}</Text>
        <Text style={styles.texto}>Idade: {perfil.idade || 'Não informada'}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
    width: "70%",
  },
  texto: {
    fontSize: 18,
    marginBottom: 5,
    alignItems: "flex-start",
    width: "70%",
  },
  imagem: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 10,
  },
});
