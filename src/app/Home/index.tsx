import {
  View,
  Image,
  TouchableOpacity,
  Text,
  FlatList,
  Alert,
} from 'react-native';
import { useState, useEffect } from 'react';

import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Filter } from '@/components/Filter';
import { Item } from '@/components/Item';

import { styles } from './styles';
import { FilterStatus } from '@/types/FilterStatus';
import { itemsStorage, ItemStorage } from '@/storage/itemsStorage';

const FILTER_STATUS: FilterStatus[] = [FilterStatus.PENDING, FilterStatus.DONE];

export function Home() {
  const [filter, setFilter] = useState(FilterStatus.PENDING);
  const [description, setDescription] = useState('');
  const [items, setItems] = useState<ItemStorage[]>([]);

  const handleAdd = async () => {
    if (!description.trim()) {
      return Alert.alert(
        'Adicionar',
        'Por favor, insira uma descrição válida para o item.'
      );
    }

    const newItem = {
      id: Math.random().toString(36).substring(2),
      description,
      status: FilterStatus.PENDING,
    };

    // setItems((prevItems: any) => [...prevItems, newItem]);

    await itemsStorage.add(newItem);
    await itemsByStatus();

    Alert.alert('Adicionado', `Adicionado o item: ${newItem.description}`);
    setFilter(FilterStatus.PENDING);
    setDescription('');
  };

  const handleRemove = async (id: string) => {
    try {
      await itemsStorage.remove(id);
      await itemsByStatus();
      Alert.alert('Removido', 'Item removido com sucesso.');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível remover o item.');
    }
  };

  const itemsByStatus = async () => {
    try {
      const response = await itemsStorage.getByStatus(filter);
      setItems(response);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os itens.');
    }
  };

  const handleClear = () => {
    Alert.alert('Limpar', 'Deseja realmente limpar todos os itens?', [
      { text: 'Não', style: 'cancel' },
      { text: 'Sim', onPress: () => onClear() },
    ]);
  };

  const onClear = async () => {
    try {
      await itemsStorage.clear();
      setItems([]);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível remover todos itens.');
    }
  };

  const handleToggleStatus = async (id: string) => {
    try {
      console.log('Toggling status for item with id:', id);
      await itemsStorage.toggleStatus(id);
      await itemsByStatus();
    } catch (error) {
      console.log(error);
      Alert.alert('Erro', 'Não foi possível alterar o status do item.');
    }
  };

  useEffect(() => {
    itemsByStatus();
  }, [filter]);

  return (
    <View style={styles.container}>
      <View style={styles.TopHeader}>
        <Text style={styles.TopHeaderText}>Events app</Text>
      </View>
      <Image source={require('@/assets/logo_fpo1.png')} style={styles.logo} />

      <View style={styles.form}>
        <Input
          placeholder='Nome do Evento'
          onChangeText={setDescription}
          value={description}
        />
        <Button title='Registar Evento' onPress={handleAdd} />
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          {FILTER_STATUS.map((status) => (
            <Filter
              key={status}
              status={status}
              isActive={status === filter}
              onPress={() => setFilter(status)}
            />
          ))}

          <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
            <Text style={styles.clearText}>Limpar</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={() => (
            <Text style={styles.empty}>Nenhum item para apresentar</Text>
          )}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <Item
              data={item}
              onRemove={() => handleRemove(item.id)}
              onStatus={() => handleToggleStatus(item.id)}
            />
          )}
        />
      </View>
    </View>
  );
}
