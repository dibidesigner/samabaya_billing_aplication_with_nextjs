// productSlice.ts
import { createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import axios from 'axios';

interface Product {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  benifit: string;
  description: string;
  rating: number;
  productImage: string;
  likeBy?: string[];
  user: string;
}

interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
  success: boolean;
}

const initialState: ProductState = {
  products: [],
  loading: false,
  error: null,
  success: false,
};

// Async thunk for adding a product
export const addProduct = createAsyncThunk(
  'products/addProduct',
  async (productData: Omit<Product, 'likeBy'>, // likeBy is optional in creation
  { rejectWithValue }
) => {
  try {
    const token = localStorage.getItem('token'); // Assuming you store token in localStorage
    const response = await axios.post('/api/products', productData, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  } catch (error: any) {
    if (error.response) {
      return rejectWithValue(error.response.data);
    }
    return rejectWithValue(error.message);
  }
});



const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    resetProductState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Add Product cases
      .addCase(addProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.products.push(action.payload);
      })
      .addCase(addProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string || 'Failed to add product';
        state.success = false;
      })
      
     
  },
});

export const { resetProductState } = productSlice.actions;



export default productSlice.reducer;