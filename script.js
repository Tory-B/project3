const members = [
  {
    name: "김냥냥",
    part: "Frontend",
    summary: "구조적인 UI를 고민하는 프론트엔드 개발자입니다.",
    intro: "사용자 경험을 중요하게 생각하며 깔끔한 인터페이스를 만드는 것을 좋아합니다. HTML, CSS로 레이아웃을 구현하는 과정에 재미를 느끼고 있습니다.",
    skills: ["HTML/CSS", "JavaScript", "React"],
    email: "tory@email.com",
    phone: "010-1234-5678",
    website: "github.com/tory",
    message: "버그는 언젠가 잡힌다... 아마도."
  },

  {
    name: "박민준",
    part: "Backend",
    summary: "안정적인 서버 구조에 관심이 많습니다.",
    intro: "데이터 처리와 서버 로직 설계에 흥미가 있습니다. Java와 데이터베이스를 공부하며 백엔드 개발 역량을 키우고 있습니다.",
    skills: ["Java", "Spring", "MySQL"],
    email: "minjun@email.com",
    phone: "010-2345-6789",
    website: "github.com/minjun",
    message: "에러 로그는 나의 일기장."
  },

  {
    name: "이지윤",
    part: "Design",
    summary: "사용자 중심 디자인을 고민합니다.",
    intro: "깔끔하고 직관적인 UI를 설계하는 것을 좋아합니다. Figma를 활용한 프로토타입 제작에 관심이 많습니다.",
    skills: ["Figma", "UI/UX", "Photoshop"],
    email: "jiyoon@email.com",
    phone: "010-3456-7890",
    website: "github.com/jiyoon",
    message: "예쁜 디자인보다 편한 디자인."
  },

  {
    name: "최서준",
    part: "Frontend",
    summary: "인터랙션 있는 웹을 만드는 게 재밌습니다.",
    intro: "JavaScript를 활용한 동적인 웹 페이지 구현에 흥미가 있습니다. React도 천천히 공부 중입니다.",
    skills: ["JavaScript", "React", "CSS"],
    email: "seojun@email.com",
    phone: "010-4567-8901",
    website: "github.com/seojun",
    message: "console.log는 최고의 친구."
  },

  {
    name: "정하늘",
    part: "Backend",
    summary: "데이터 흐름을 이해하는 개발자가 되고 싶습니다.",
    intro: "API 설계와 데이터베이스 최적화에 관심이 많습니다. 문제 해결 과정을 즐깁니다.",
    skills: ["Node.js", "MongoDB", "Express"],
    email: "haneul@email.com",
    phone: "010-5678-9012",
    website: "github.com/haneul",
    message: "백엔드는 조용히 강하다."
  },

  {
    name: "한예린",
    part: "Design",
    summary: "브랜드 감성을 담은 UI를 만들고 싶습니다.",
    intro: "색감과 사용자 흐름을 함께 고려하는 디자이너를 목표로 하고 있습니다.",
    skills: ["Figma", "Illustrator", "UX Research"],
    email: "yerin@email.com",
    phone: "010-6789-0123",
    website: "github.com/yerin",
    message: "디자인도 결국 소통이다."
  },

  {
    name: "오지훈",
    part: "Backend",
    summary: "효율적인 코드 작성이 목표입니다.",
    intro: "알고리즘 문제를 푸는 걸 좋아하고 서버 성능 개선에도 관심이 있습니다.",
    skills: ["Python", "Django", "PostgreSQL"],
    email: "jihoon@email.com",
    phone: "010-7890-1234",
    website: "github.com/jihoon",
    message: "오늘의 리팩토링은 내일의 행복."
  },

  {
    name: "윤수빈",
    part: "Frontend",
    summary: "반응형 웹 구현을 좋아합니다.",
    intro: "다양한 화면 크기에서도 자연스럽게 보이는 UI를 만드는 데 관심이 있습니다.",
    skills: ["CSS Grid", "Flexbox", "JavaScript"],
    email: "subin@email.com",
    phone: "010-8901-2345",
    website: "github.com/subin",
    message: "픽셀 하나까지 집착합니다."
  },

  {
    name: "강도윤",
    part: "Design",
    summary: "디자인과 개발의 연결고리가 되고 싶습니다.",
    intro: "디자인뿐 아니라 실제 구현 과정도 이해하는 디자이너가 되고 싶습니다.",
    skills: ["Figma", "HTML/CSS", "Prototype"],
    email: "doyoon@email.com",
    phone: "010-9012-3456",
    website: "github.com/doyoon",
    message: "보이는 것도 중요하고, 쓰이는 건 더 중요하다."
  }
];

const summaryContainer = document.getElementById("summaryContainer");
const detailContainer = document.getElementById("detailContainer");
const countText = document.getElementById("countText");

function renderMembers() {
    summaryContainer.innerHTML = "";
    detailContainer.innerHTML = "";

    members.forEach((member) => {

        // 요약 카드
        summaryContainer.innerHTML += `
            <div class="summary-card">
                <img src="profile.png">
                <h3>${member.name}</h3>
                <p>${member.part}</p>
                <p>${member.summary}</p>
                <span>${member.skills[0]}</span>
            </div>
        `;

        // 상세 카드
        detailContainer.innerHTML += `
            <div class="detail-card">
                <h3>${member.name}</h3>
                <p>${member.part}</p>
                <p>${member.intro}</p>

                <ul>
                    ${member.skills.map(skill =>
                        `<li>${skill}</li>`
                    ).join("")}
                </ul>

                <p>${member.email}</p>
                <p>${member.phone}</p>
                <p>${member.website}</p>
                <p>${member.comment}</p>
            </div>
        `;
    });

    countText.textContent = `총 ${members.length}명`;
}

renderMembers();

const form = document.getElementById("memberForm");
const toggleBtn = document.getElementById("toggleFormBtn");
const formSection = document.getElementById("formSection");
const cancelBtn = document.getElementById("cancelBtn");
const deleteBtn = document.getElementById("deleteBtn");

toggleBtn.addEventListener("click", () => {
    formSection.classList.toggle("hidden");
});

cancelBtn.addEventListener("click", () => {
    form.reset();
    formSection.classList.add("hidden");
});

form.addEventListener("submit", function(e){
    e.preventDefault();

    const newMember = {
        name: document.getElementById("name").value,
        part: document.getElementById("part").value,
        skills: document.getElementById("skills").value.split(","),
        summary: document.getElementById("summary").value,
        intro: document.getElementById("intro").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        website: document.getElementById("website").value,
        comment: document.getElementById("comment").value
    };

    members.push(newMember);

    renderMembers();

    form.reset();
    formSection.classList.add("hidden");
});

deleteBtn.addEventListener("click", () => {
    if(members.length > 0){
        members.pop();
        renderMembers();
    }
});

