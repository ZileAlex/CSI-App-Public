package com.nsa.booking;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OfficeLayoutElementRepository extends JpaRepository<OfficeLayoutElement, Long> {

    List<OfficeLayoutElement> findAllByOfficeId(Long officeId);
}
