/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, {useState} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  Switch,
  Modal,
} from 'react-native';

const App = () => {
  const [selectedCategory, setSelectedCategory] = useState('Main Course');
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [vegFilter, setVegFilter] = useState(false);
  const [nonVegFilter, setNonVegFilter] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedDish, setSelectedDish] = useState(null);
  const [currentScreen, setCurrentScreen] = useState('main'); // 'main', 'ingredients'

  const categories = ['Starter', 'Main Course', 'Desert', 'Sides'];
  const categoryCounts = {Starter: 4, 'Main Course': 8, Desert: 4, Sides: 8};

  const dishes = [
    {
      id: 1,
      name: 'Tandoori Chicken',
      description: 'Tandoori chicken is a dish made from chic.... Read more',
      isVeg: false,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=150&h=150&fit=crop',
      category: 'Main Course',
      ingredients: ['Chicken', 'Yogurt', 'Spices', 'Ginger', 'Garlic'],
    },
    {
      id: 2,
      name: 'Dak Makhni',
      description: 'Dal makhani is an Indian dish originatin.... Read more',
      isVeg: true,
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996f?w=150&h=150&fit=crop',
      category: 'Main Course',
      ingredients: ['Black Lentils', 'Butter', 'Cream', 'Spices'],
    },
    {
      id: 3,
      name: 'Cabbage',
      description: 'Cabbage, comprising several cultivars .... Read more',
      isVeg: true,
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=150&h=150&fit=crop',
      category: 'Main Course',
      ingredients: ['Cabbage', 'Oil', 'Spices', 'Onion'],
    },
  ];

  const toggleDish = (dishId) => {
    if (selectedDishes.includes(dishId)) {
      setSelectedDishes(selectedDishes.filter(id => id !== dishId));
    } else {
      setSelectedDishes([...selectedDishes, dishId]);
    }
  };

  const getCategorySelectedCount = (category) => {
    if (category === 'Main Course') {
      return selectedDishes.length;
    }
    return 0;
  };

  const filteredDishes = dishes.filter(dish => {
    if (vegFilter && !dish.isVeg) return false;
    if (nonVegFilter && dish.isVeg) return false;
    return dish.category === selectedCategory;
  });

  const renderMainScreen = () => (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <TextInput
          style={styles.searchInput}
          placeholder="Search dish for your party......"
          placeholderTextColor="#777777"
        />
        <TouchableOpacity style={styles.searchButton}>
          <Text style={styles.searchIcon}>🔍</Text>
        </TouchableOpacity>
      </View>

      {/* Category Filters */}
      <View style={styles.categoryContainer}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryButton,
              selectedCategory === category && styles.selectedCategory,
            ]}
            onPress={() => setSelectedCategory(category)}>
            <Text style={[
              styles.categoryText,
              selectedCategory === category && styles.selectedCategoryText,
            ]}>
              {category} {getCategorySelectedCount(category)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Main Courses Selected */}
      <View style={styles.selectedSection}>
        <Text style={styles.selectedTitle}>Main Courses Selected ({selectedDishes.length})</Text>
        <View style={styles.switchContainer}>
          <View style={styles.switchItem}>
            <Text style={styles.switchLabel}>Veg</Text>
            <Switch
              value={vegFilter}
              onValueChange={setVegFilter}
              trackColor={{false: '#E0E0E0', true: '#4CAF50'}}
              thumbColor={vegFilter ? '#fff' : '#f4f3f4'}
            />
          </View>
          <View style={styles.switchItem}>
            <Text style={styles.switchLabel}>Non-Veg</Text>
            <Switch
              value={nonVegFilter}
              onValueChange={setNonVegFilter}
              trackColor={{false: '#E0E0E0', true: '#F44336'}}
              thumbColor={nonVegFilter ? '#fff' : '#f4f3f4'}
            />
          </View>
        </View>
      </View>

      {/* Dishes List */}
      <ScrollView style={styles.dishesContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.cuisineHeader}>
          <Text style={styles.cuisineTitle}>North Indian</Text>
          <Text style={styles.expandArrow}>▲</Text>
        </View>
        
        {filteredDishes.map((dish) => (
          <View key={dish.id} style={styles.dishCard}>
            <View style={styles.dishInfo}>
              <View style={styles.dishHeader}>
                <View style={[
                  styles.vegIndicator,
                  {backgroundColor: dish.isVeg ? '#4CAF50' : '#F44336'}
                ]} />
                <Text style={styles.dishName}>{dish.name}</Text>
              </View>
              <Text style={styles.dishDescription}>{dish.description}</Text>
              <TouchableOpacity 
                style={styles.ingredientTag}
                onPress={() => {
                  setSelectedDish(dish);
                  setShowModal(true);
                }}>
                <Text style={styles.ingredientIcon}>👜</Text>
                <Text style={styles.ingredientText}>Ingredient</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.dishImageContainer}>
              <Image source={{uri: dish.image}} style={styles.dishImage} />
              <TouchableOpacity
                style={[
                  styles.actionButton,
                  selectedDishes.includes(dish.id) && styles.removeButton
                ]}
                onPress={() => toggleDish(dish.id)}>
                <Text style={[
                  styles.actionButtonText,
                  selectedDishes.includes(dish.id) && styles.removeButtonText
                ]}>
                  {selectedDishes.includes(dish.id) ? 'Remove' : 'Add +'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Sticky Footer */}
      <View style={styles.footer}>
        <View style={styles.totalSection}>
          <Text style={styles.totalText}>Total Dish Selected {selectedDishes.length}</Text>
          <Text style={styles.totalArrow}>→</Text>
        </View>
        <TouchableOpacity 
          style={styles.continueButton}
          onPress={() => setCurrentScreen('ingredients')}>
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );

  const renderIngredientsScreen = () => (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header */}
      <View style={styles.ingredientsHeader}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => setCurrentScreen('main')}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.ingredientsTitle}>Ingredient list</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Recipe Information */}
      <View style={styles.recipeInfo}>
        <Text style={styles.recipeTitle}>Fried Avocado Tacos...</Text>
        <Text style={styles.recipeDescription}>
          Panco fried avocado, Mayo, panco fried avocado, Mayo, Panco fried avocado avocado, Mayo, Panco fried avocado...
        </Text>
      </View>

      {/* Ingredients Section */}
      <View style={styles.ingredientsSection}>
        <Text style={styles.ingredientsSectionTitle}>Ingredients</Text>
        <Text style={styles.servingSize}>For 2 people</Text>
        
        <View style={styles.ingredientsList}>
          <View style={styles.ingredientItem}>
            <Text style={styles.ingredientName}>Cauliflower</Text>
            <Text style={styles.ingredientQuantity}>01 Pc</Text>
          </View>
          <View style={styles.divider} />
          
          <View style={styles.ingredientItem}>
            <Text style={styles.ingredientName}>Mustard oil</Text>
            <Text style={styles.ingredientQuantity}>1/2 litres</Text>
          </View>
          <View style={styles.divider} />
          
          <View style={styles.ingredientItem}>
            <Text style={styles.ingredientName}>Cauliflower</Text>
            <Text style={styles.ingredientQuantity}>01 Pc</Text>
          </View>
          <View style={styles.divider} />
          
          <View style={styles.ingredientItem}>
            <Text style={styles.ingredientName}>Tomato</Text>
            <Text style={styles.ingredientQuantity}>01 Pc</Text>
          </View>
        </View>
      </View>

      {/* Right Side Image */}
      <View style={styles.ingredientsImageContainer}>
        <Image 
          source={{uri: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=300&h=400&fit=crop'}} 
          style={styles.ingredientsImage} 
        />
      </View>
    </SafeAreaView>
  );

  const renderIngredientsModal = () => (
    <Modal
      visible={showModal}
      transparent={true}
      animationType="slide"
      onRequestClose={() => setShowModal(false)}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {selectedDish && (
            <>
              {/* Dish Image */}
              <Image source={{uri: selectedDish.image}} style={styles.modalDishImage} />
              
              {/* Dish Info Section */}
              <View style={styles.modalDishInfo}>
                <View style={styles.modalDishHeader}>
                  <View style={styles.modalDishNameContainer}>
                    <Text style={styles.modalDishName}>{selectedDish.name}</Text>
                    <View style={[
                      styles.modalVegIndicator,
                      {backgroundColor: selectedDish.isVeg ? '#4CAF50' : '#F44336'}
                    ]} />
                  </View>
                  <TouchableOpacity
                    style={[
                      styles.modalRemoveButton,
                      selectedDishes.includes(selectedDish.id) && styles.modalRemoveButtonActive
                    ]}
                    onPress={() => {
                      toggleDish(selectedDish.id);
                      setShowModal(false);
                    }}>
                    <Text style={styles.modalRemoveButtonText}>
                      {selectedDishes.includes(selectedDish.id) ? 'Remove' : 'Add +'}
                    </Text>
                  </TouchableOpacity>
                </View>
                
                {/* Description */}
                <Text style={styles.modalCuisineType}>North Indian</Text>
                <Text style={styles.modalDescription}>{selectedDish.description}</Text>
                
                {/* Ingredient Tag */}
                <TouchableOpacity style={styles.modalIngredientTag}>
                  <Text style={styles.modalIngredientIcon}>👜</Text>
                  <Text style={styles.modalIngredientText}>Ingredient</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      </View>
    </Modal>
  );

  if (currentScreen === 'ingredients') {
    return renderIngredientsScreen();
  }

  return (
    <>
      {renderMainScreen()}
      {renderIngredientsModal()}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  backButton: {
    marginRight: 16,
  },
  backArrow: {
    fontSize: 24,
    color: '#333333',
  },
  searchInput: {
    flex: 1,
    height: 44,
    backgroundColor: '#F8F8F8',
    borderRadius: 22,
    paddingHorizontal: 20,
    fontSize: 16,
    color: '#333333',
  },
  searchButton: {
    marginLeft: 16,
  },
  searchIcon: {
    fontSize: 20,
  },
  categoryContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  categoryButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginRight: 16,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  selectedCategory: {
    backgroundColor: '#FF7A00',
    borderColor: '#FF7A00',
    shadowColor: '#FF7A00',
    shadowOpacity: 0.3,
  },
  categoryText: {
    fontSize: 14,
    color: '#777777',
    fontWeight: '500',
  },
  selectedCategoryText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  selectedSection: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  selectedTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 20,
    color: '#333333',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  switchItem: {
    alignItems: 'center',
  },
  switchLabel: {
    fontSize: 14,
    marginBottom: 12,
    color: '#777777',
    fontWeight: '500',
  },
  dishesContainer: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  cuisineHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFFFFF',
    marginTop: 16,
    marginHorizontal: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cuisineTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
  },
  expandArrow: {
    fontSize: 16,
    color: '#777777',
  },
  dishCard: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginVertical: 8,
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dishInfo: {
    flex: 1,
    marginRight: 20,
  },
  dishHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  vegIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  dishName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
  },
  dishDescription: {
    fontSize: 14,
    color: '#777777',
    marginBottom: 16,
    lineHeight: 20,
  },
  ingredientTag: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ingredientIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  ingredientText: {
    fontSize: 13,
    color: '#FF7A00',
    fontWeight: '500',
  },
  dishImageContainer: {
    alignItems: 'center',
  },
  dishImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginBottom: 12,
  },
  actionButton: {
    backgroundColor: '#FF7A00',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    shadowColor: '#FF7A00',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  removeButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FF7A00',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  removeButtonText: {
    color: '#FF7A00',
  },
  footer: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  totalSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  totalText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  totalArrow: {
    fontSize: 18,
    color: '#777777',
  },
  continueButton: {
    backgroundColor: '#000000',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  // Ingredients Screen Styles
  ingredientsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  ingredientsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
  },
  placeholder: {
    width: 24,
  },
  recipeInfo: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  recipeTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 12,
  },
  recipeDescription: {
    fontSize: 16,
    color: '#777777',
    lineHeight: 24,
  },
  ingredientsSection: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  ingredientsSectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  servingSize: {
    fontSize: 16,
    color: '#777777',
    marginBottom: 20,
  },
  ingredientsList: {
    flex: 1,
  },
  ingredientItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
  },
  ingredientName: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '500',
  },
  ingredientQuantity: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
  },
  ingredientsImageContainer: {
    position: 'absolute',
    right: 20,
    top: 200,
    zIndex: 1,
  },
  ingredientsImage: {
    width: 120,
    height: 160,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    width: '100%',
    maxHeight: '70%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  modalDishImage: {
    width: '100%',
    height: 200,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  modalDishInfo: {
    padding: 24,
  },
  modalDishHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  modalDishNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  modalDishName: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333333',
    marginRight: 16,
  },
  modalVegIndicator: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  modalRemoveButton: {
    backgroundColor: '#FF7A00',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
    shadowColor: '#FF7A00',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  modalRemoveButtonActive: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FF7A00',
  },
  modalRemoveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  modalCuisineType: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: '#333333',
  },
  modalDescription: {
    fontSize: 16,
    color: '#777777',
    marginBottom: 24,
    lineHeight: 24,
  },
  modalIngredientTag: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modalIngredientIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  modalIngredientText: {
    fontSize: 14,
    color: '#FF7A00',
    fontWeight: '500',
  },
});

export default App;
