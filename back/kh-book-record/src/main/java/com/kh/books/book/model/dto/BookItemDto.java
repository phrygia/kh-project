package com.kh.books.book.model.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Getter
@Setter
@NoArgsConstructor
@ToString
@JsonIgnoreProperties(ignoreUnknown = true)
public class BookItemDto {

    private int sortOrder;
    private Long itemId;
    private String title;
    private String author;
    private String goodsType;
    private String goodsSortNm;
    private String adultYn;
    private String publisher;
    private String isbn10;
    private String isbn13;
    private Integer shopPrice;      // 정가
    private Integer salePrice;      // 판매가
    private String publishDate;
    private String itemStatus;
    private String cover;
    private String sideCover;
    private String backCover;
    private String link;
    private String addOnLink;
    private String upDown;          // 예시가 null이라 타입 확인 필요
    private BookContentDetailDto contentDetail;
}