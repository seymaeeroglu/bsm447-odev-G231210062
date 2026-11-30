import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Button,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

// Konu kartımızdaki adres (K16, varyant a: Blitz)
const API_URL = 'https://api.chess.com/pub/leaderboards';

export default function ListScreen({ navigation }) {
  // Oyuncu listesini tutan durum (state). Başta boş dizi.
  const [oyuncular, setOyuncular] = useState([]);
  // Arama kutusuna yazılan metni tutan durum. Başta boş.
  const [arama, setArama] = useState('');
  // İlk yükleme sürüyor mu? Başta true: ekran açılınca hemen veri çekiliyor.
  const [yukleniyor, setYukleniyor] = useState(true);
  // Hata mesajı. null = hata yok.
  const [hata, setHata] = useState(null);
  // Aşağı çekince yenileme sürüyor mu? (ek kural 1)
  const [yenileniyor, setYenileniyor] = useState(false);

  // Veriyi API'den çeken fonksiyon
  async function veriyiCek() {
    setHata(null); // önceki hatayı temizle
    try {
      const cevap = await fetch(API_URL); // isteği gönder
      if (!cevap.ok) throw new Error('Sunucu hatası'); // 200 dışında bir cevap geldiyse hata say
      const veri = await cevap.json(); // cevabı JSON'a çevir
      setOyuncular(veri.live_blitz); // cevap bir nesne; bizim dizimiz live_blitz
    } catch (e) {
      // İnternet yoksa ya da sunucu cevap vermezse buraya düşer
      setHata('Veriler yüklenemedi. İnternet bağlantını kontrol et.');
    } finally {
      setYukleniyor(false); // başarılı da olsa hatalı da olsa yükleme bitti
    }
  }

  // Liste aşağı çekilince çalışır: göstergeyi döndür, veriyi yeniden çek, göstergeyi durdur
  async function yenile() {
    setYenileniyor(true);
    await veriyiCek();
    setYenileniyor(false);
  }

  // Hata ekranındaki "Tekrar dene" düğmesi
  function tekrarDene() {
    setYukleniyor(true);
    veriyiCek();
  }

  // Ekran ilk açıldığında bir kez veriyi çek ([] = sadece bir kez)
  useEffect(() => {
    veriyiCek();
  }, []);

  // Listedeki tek bir satırın nasıl görüneceği
  function satirCiz({ item }) {
    return (
      // Satıra dokununca Detay açılır, oyuncu route.params ile gider
      <Pressable style={styles.satir} onPress={() => navigation.navigate('Detay', { oyuncu: item })}>
        <Text style={styles.sira}>{item.rank}</Text>
        <Image source={{ uri: item.avatar }} style={styles.avatar} />
        <Text style={styles.ad}>{item.username}</Text>
        <Text style={styles.puan}>{item.score}</Text>
      </Pressable>
    );
  }

  // Aramaya göre süzülmüş liste. İki taraf da küçük harfe çevrilir,
  // böylece arama büyük/küçük harfe duyarsız olur ("magnus" = "Magnus").
  const suzulmusOyuncular = oyuncular.filter((oyuncu) =>
    oyuncu.username.toLowerCase().includes(arama.toLowerCase())
  );

  // 1) İlk yükleme sürüyorsa: dönen gösterge
  if (yukleniyor) {
    return (
      <View style={styles.ortala}>
        <ActivityIndicator size="large" />
        <Text>Yükleniyor...</Text>
      </View>
    );
  }

  // 2) Hata olduysa: mesaj ve tekrar dene düğmesi
  if (hata) {
    return (
      <View style={styles.ortala}>
        <Text>{hata}</Text>
        <Button title="Tekrar dene" onPress={tekrarDene} />
      </View>
    );
  }

  // 3) Her şey yolundaysa: arama kutusu + liste
  return (
    <View style={styles.ekran}>
      <TextInput
        style={styles.aramaKutusu}
        placeholder="Oyuncu ara..."
        value={arama} // kutuda görünen metin
        onChangeText={setArama} // her harf yazılınca arama durumunu güncelle
      />
      <FlatList
        data={suzulmusOyuncular} // artık süzülmüş dizi gösteriliyor
        keyExtractor={(item) => String(item.player_id)} // her satırın anahtarı: player_id
        renderItem={satirCiz} // her satırı çizen fonksiyon
        refreshing={yenileniyor} // true iken üstte gösterge döner
        onRefresh={yenile} // liste aşağı çekilince çalışacak fonksiyon
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1 }, // ekranın tamamını kapla
  ortala: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  aramaKutusu: {
    margin: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  satir: {
    flexDirection: 'row', // öğeleri yan yana diz
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    backgroundColor: '#fff',
  },
  sira: { width: 30, fontWeight: 'bold' },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 12 },
  ad: { flex: 1, fontSize: 16 }, // kalan boşluğu kaplasın
  puan: { fontWeight: 'bold' },
});
