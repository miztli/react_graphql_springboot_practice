package com.example.productapi.controller;

import com.example.productapi.dto.graphl.ProductInput;
import com.example.productapi.entity.Product;
import com.example.productapi.facade.ProductFacade;
import lombok.RequiredArgsConstructor;
import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.MutationMapping;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.stereotype.Controller;

import java.util.List;

@Controller
@RequiredArgsConstructor
public class ProductGraphQLController {

    private final ProductFacade productFacade;

    @QueryMapping
    public List<Product> products() {
        return productFacade.getAllProducts();
    }

    @QueryMapping
    public Product product(@Argument Long id) {
        return productFacade.getProductById(id).orElse(null);
    }

    @MutationMapping
    public Product createProduct(@Argument ProductInput input) {
        return productFacade.createProduct(input);
    }

    @MutationMapping
    public Boolean deleteProduct(@Argument Long id) {
        productFacade.deleteProduct(id);
        return true;
    }

}
