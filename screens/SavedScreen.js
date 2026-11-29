import { useCallback, useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Detay ekranındakiyle AYNI anahtar; böylece orada kaydedilenleri burada okuyabiliyoruz
const KAYIT_ANAHTARI = 'kaydedilenler';

// Kaydedilenler ekranı. Kaydedilen oyuncuları AsyncStorage'dan okuyup listeler.
export default function SavedScreen({ navigation }) {
  const [kaydedilenler, setKaydedilenler] = useState([]);

  // Bu sekmeye HER gelindiğinde listeyi yeniden oku.
  // (useEffect sadece ilk açılışta çalışırdı; Detay'da yeni kayıt yapınca liste güncellenmezdi.)
  useFocusEffect(
    useCallback(() => {
      async function oku() {
        const metin = await AsyncStorage.getItem(KAYIT_ANAHTARI); // kayıtlı metni oku
        setKaydedilenler(metin ? JSON.parse(metin) : []); // diziye çevir (yoksa boş dizi)
      }
      oku();
    }, [])
  );

  // Hiç kayıt yoksa liste yerine bir mesaj göster
  if (kaydedilenler.length === 0) {
    return (
      <View style={styles.bosEkran}>
        <Text>Henüz kaydedilen oyuncu yok.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={kaydedilenler}
      keyExtractor={(item) => String(item.player_id)} // anahtar yine player_id
      renderItem={({ item }) => (
        // Dokununca aynı Detay ekranı o oyuncuyla açılır
        <Pressable style={styles.satir} onPress={() => navigation.navigate('Detay', { oyuncu: item })}>
          <Text style={styles.sira}>{item.rank}</Text>
          <Image source={{ uri: item.avatar }} style={styles.avatar} />
          <Text style={styles.ad}>{item.username}</Text>
          <Text style={styles.puan}>{item.score}</Text>
        </Pressable>
      )}
    />
  );
}

// Satır görünümü Liste ekranıyla aynı
const styles = StyleSheet.create({
  bosEkran: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    backgroundColor: '#fff',
  },
  sira: { width: 30, fontWeight: 'bold' },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 12 },
  ad: { flex: 1, fontSize: 16 },
  puan: { fontWeight: 'bold' },
});
