import { getProducts } from './getProducts';

afterEach(() => {
  vi.restoreAllMocks();
});

it('requests the catalog JSON from the app base URL', () => {
  const fetchProducts = vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json([]));

  void getProducts();

  expect(fetchProducts).toHaveBeenCalledWith(`${import.meta.env.BASE_URL}data/products.json`);
});
