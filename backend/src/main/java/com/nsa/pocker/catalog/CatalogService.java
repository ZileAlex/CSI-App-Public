package com.nsa.pocker.catalog;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CatalogService {

    private final CardSetRepository cardSetRepository;
    private final RoleRepository roleRepository;

    public CatalogService(CardSetRepository cardSetRepository, RoleRepository roleRepository) {
        this.cardSetRepository = cardSetRepository;
        this.roleRepository = roleRepository;
    }

    @Transactional(readOnly = true)
    public List<CardSetDto> cardSets() {
        return cardSetRepository.findAllByOrderByIdAsc().stream().map(CardSetDto::from).toList();
    }

    @Transactional(readOnly = true)
    public List<RoleDto> roles() {
        return roleRepository.findAllByOrderBySortOrderAsc().stream().map(RoleDto::from).toList();
    }
}
