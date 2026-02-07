package com.example.productapi.facade;

import com.example.productapi.dto.graphl.ProductInput;
import com.example.productapi.entity.Product;
import com.example.productapi.service.ProductService;
import java.util.List;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class ProductFacade {

    private final ProductService productService;

    public Product createProduct(ProductInput input) {
        Product product = new Product();
        product.setName(input.getName());
        product.setPrice(input.getPrice());
        return productService.createProduct(product, input.getFactoryId());
    }

    public Optional<Product> getProductById(Long id) {
        return productService.getProductById(id);
    }

    public List<Product> getAllProducts() {
        return productService.getAllProducts();
    }

    public void deleteProduct(Long id) {
        productService.deleteProduct(id);
    }
}
