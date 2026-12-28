package com.kh.books.book.model.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class KakaoMeta {
    @JsonProperty("is_end")
    private boolean end;            // 현재 페이지가 마지막 페이지인지 여부, 값이 false면 page를 증가시켜 다음 페이지를 요청할 수 있음

    @JsonProperty("pageable_count")
    private int pageableCount;      // 중복된 문서를 제외하고, 처음부터 요청 페이지까지의 노출 가능 문서 수

    @JsonProperty("total_count")
    private int totalCount;         // 검색된 문서 수
}