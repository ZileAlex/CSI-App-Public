package com.nsa.pocker.catalog;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "card_value")
@Getter
@Setter
@NoArgsConstructor
public class CardValue {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "card_set_id", nullable = false)
    private CardSet cardSet;

    @Column(nullable = false)
    private String value;

    @Column(name = "numeric_weight")
    private Double numericWeight;

    @Column(name = "sort_order", nullable = false)
    private int sortOrder;
}
