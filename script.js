// 全局变量
let currentVersion = 'quick'; // 默认为快速测评版本
let currentQuestionIndex = 0;
let userAnswers = [];
let questions = [];
let currentLanguage = 'zh'; // 默认语言为中文

// 测评问题数据
const quickAssessmentQuestions = [
    // SIS/SES-SF 14项量表
    {
        id: 'sis1',
        text: '当我感到压力大时，我很难保持性兴奋',
        category: 'SIS/SES',
        options: [
            { value: 1, text: '强烈不同意' },
            { value: 2, text: '不同意' },
            { value: 3, text: '既不同意也不反对' },
            { value: 4, text: '同意' },
            { value: 5, text: '强烈同意' }
        ]
    },
    {
        id: 'sis2',
        text: '当我担心自己的性表现时，我很容易失去勃起/性唤起',
        category: 'SIS/SES',
        options: [
            { value: 1, text: '强烈不同意' },
            { value: 2, text: '不同意' },
            { value: 3, text: '既不同意也不反对' },
            { value: 4, text: '同意' },
            { value: 5, text: '强烈同意' }
        ]
    },
    {
        id: 'ses1',
        text: '当我看到有吸引力的人时，我很容易产生性兴奋',
        category: 'SIS/SES',
        options: [
            { value: 1, text: '强烈不同意' },
            { value: 2, text: '不同意' },
            { value: 3, text: '既不同意也不反对' },
            { value: 4, text: '同意' },
            { value: 5, text: '强烈同意' }
        ]
    },
    // Mosher性内疚10项简版
    {
        id: 'mosher1',
        text: '我认为性幻想是不道德的',
        category: 'Mosher',
        options: [
            { value: 1, text: '强烈不同意' },
            { value: 2, text: '不同意' },
            { value: 3, text: '既不同意也不反对' },
            { value: 4, text: '同意' },
            { value: 5, text: '强烈同意' }
        ]
    },
    {
        id: 'mosher2',
        text: '我对自己的性欲望感到羞耻',
        category: 'Mosher',
        options: [
            { value: 1, text: '强烈不同意' },
            { value: 2, text: '不同意' },
            { value: 3, text: '既不同意也不反对' },
            { value: 4, text: '同意' },
            { value: 5, text: '强烈同意' }
        ]
    },
    // KISS-9性羞耻量表
    {
        id: 'kiss1',
        text: '我担心别人会因为我的性行为而看不起我',
        category: 'KISS',
        options: [
            { value: 1, text: '从不' },
            { value: 2, text: '很少' },
            { value: 3, text: '有时' },
            { value: 4, text: '经常' },
            { value: 5, text: '总是' }
        ]
    },
    {
        id: 'kiss2',
        text: '我对自己的性经历感到尴尬',
        category: 'KISS',
        options: [
            { value: 1, text: '从不' },
            { value: 2, text: '很少' },
            { value: 3, text: '有时' },
            { value: 4, text: '经常' },
            { value: 5, text: '总是' }
        ]
    },
    // SOS性观感筛查版
    {
        id: 'sos1',
        text: '当我接触到性相关内容时，我会感到不适',
        category: 'SOS',
        options: [
            { value: 1, text: '强烈不同意' },
            { value: 2, text: '不同意' },
            { value: 3, text: '既不同意也不反对' },
            { value: 4, text: '同意' },
            { value: 5, text: '强烈同意' }
        ]
    },
    {
        id: 'sos2',
        text: '我倾向于回避与性相关的话题',
        category: 'SOS',
        options: [
            { value: 1, text: '强烈不同意' },
            { value: 2, text: '不同意' },
            { value: 3, text: '既不同意也不反对' },
            { value: 4, text: '同意' },
            { value: 5, text: '强烈同意' }
        ]
    },
    // 添加更多问题...
];

// 完整测评版本的问题（这里只是示例，实际应该有更多问题）
const fullAssessmentQuestions = [
    // 包含快速测评的所有问题
    ...quickAssessmentQuestions,
    // 额外的问题
    {
        id: 'sis3',
        text: '如果我认为别人可能会看到我们，我会很难保持性兴奋',
        category: 'SIS/SES',
        options: [
            { value: 1, text: '强烈不同意' },
            { value: 2, text: '不同意' },
            { value: 3, text: '既不同意也不反对' },
            { value: 4, text: '同意' },
            { value: 5, text: '强烈同意' }
        ]
    },
    {
        id: 'mosher3',
        text: '我认为自慰是不道德的行为',
        category: 'Mosher',
        options: [
            { value: 1, text: '强烈不同意' },
            { value: 2, text: '不同意' },
            { value: 3, text: '既不同意也不反对' },
            { value: 4, text: '同意' },
            { value: 5, text: '强烈同意' }
        ]
    },
    // 添加更多问题...
];

// DOM元素
const container = document.querySelector('.container');
const assessmentContainer = document.querySelector('.assessment-container');
const resultsContainer = document.querySelector('.results-container');
const questionContainer = document.querySelector('.question-container');
const progressBar = document.querySelector('.progress-bar');
const currentQuestionElement = document.getElementById('current-question');
const totalQuestionsElement = document.getElementById('total-questions');
const prevButton = document.querySelector('.prev-btn');
const nextButton = document.querySelector('.next-btn');

// 语言翻译数据
const translations = {
    'zh': {
        'title': '性压抑指数测评',
        'quick_start': '快速测评',
        'full_start': '完整测评',
        'prev': '上一题',
        'next': '下一题',
        'finish': '完成测评',
        'back': '返回',
        'restart': '重新测评',
        'save': '保存结果',
        'total_score': '总体性压抑指数',
        'dimension_scores': '维度分数',
        'interpretation': '结果解释'
    },
    'en': {
        'title': 'Sexual Repression Index Assessment',
        'quick_start': 'Quick Assessment',
        'full_start': 'Full Assessment',
        'prev': 'Previous',
        'next': 'Next',
        'finish': 'Finish',
        'back': 'Back',
        'restart': 'Restart',
        'save': 'Save Results',
        'total_score': 'Total Sexual Repression Index',
        'dimension_scores': 'Dimension Scores',
        'interpretation': 'Interpretation'
    }
};

// 语言切换功能
function switchLanguage(lang) {
    currentLanguage = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    
    // 更新所有带有data-i18n属性的元素
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // 更新语言按钮状态
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // 如果在问题页面，更新当前问题
    if (document.getElementById('assessment-page').style.display === 'block') {
        showQuestion(currentQuestionIndex);
    }
    
    // 如果在结果页面，更新结果
    if (document.getElementById('results-page').style.display === 'block') {
        displayResults();
    }
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    // 添加开始测评按钮的事件监听器
    const startButtons = document.querySelectorAll('.start-btn');
    startButtons.forEach(button => {
        button.addEventListener('click', () => {
            currentVersion = button.getAttribute('data-version');
            startAssessment(currentVersion);
        });
    });

    // 添加返回按钮的事件监听器
    const backButton = document.querySelector('.back-btn');
    backButton.addEventListener('click', () => {
        assessmentContainer.style.display = 'none';
        container.style.display = 'block';
        resultsContainer.style.display = 'none';
    });

    // 添加导航按钮的事件监听器
    prevButton.addEventListener('click', showPreviousQuestion);
    nextButton.addEventListener('click', handleNextButtonClick);

    // 添加重新测评按钮的事件监听器
    const restartButton = document.querySelector('.restart-btn');
    restartButton.addEventListener('click', () => {
        resultsContainer.style.display = 'none';
        container.style.display = 'block';
    });

    // 添加保存结果按钮的事件监听器
    const saveResultsButton = document.querySelector('.save-results-btn');
    saveResultsButton.addEventListener('click', saveResults);
    
    // 添加语言切换按钮的事件监听器
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            switchLanguage(lang);
        });
    });
    
    // 初始化语言
    switchLanguage(currentLanguage);
});

// 开始测评
function startAssessment(version) {
    // 根据版本选择问题集
    questions = version === 'quick' ? quickAssessmentQuestions : fullAssessmentQuestions;
    
    // 重置状态
    currentQuestionIndex = 0;
    userAnswers = new Array(questions.length).fill(null);
    
    // 更新UI
    container.style.display = 'none';
    assessmentContainer.style.display = 'block';
    resultsContainer.style.display = 'none';
    
    // 更新问题计数器
    totalQuestionsElement.textContent = questions.length;
    
    // 显示第一个问题
    showQuestion(0);
}

// 显示问题
function showQuestion(index) {
    const question = questions[index];
    
    // 更新问题计数器
    currentQuestionElement.textContent = index + 1;
    
    // 更新进度条
    const progress = ((index + 1) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;
    
    // 创建问题HTML - 根据当前语言显示问题文本
    const questionText = currentLanguage === 'zh' ? question.text : (question.text_en || question.text);
    
    // 创建问题HTML
    const questionHTML = `
        <div class="question">
            <div class="question-text">${questionText}</div>
            <div class="options">
                ${question.options.map((option, i) => {
                    // 根据当前语言选择选项文本
                    const optionText = currentLanguage === 'zh' ? option.text : (option.text_en || option.text);
                    return `
                    <label class="option-item ${userAnswers[index] === option.value ? 'selected' : ''}">
                        <input type="radio" name="question-${index}" value="${option.value}" ${userAnswers[index] === option.value ? 'checked' : ''}>
                        ${optionText}
                    </label>
                `}).join('')}
            </div>
        </div>
    `;
    
    questionContainer.innerHTML = questionHTML;
    
    // 添加选项点击事件
    const optionItems = questionContainer.querySelectorAll('.option-item');
    optionItems.forEach(item => {
        item.addEventListener('click', () => {
            // 移除其他选项的选中状态
            optionItems.forEach(opt => opt.classList.remove('selected'));
            
            // 添加当前选项的选中状态
            item.classList.add('selected');
            
            // 选中单选按钮
            const radio = item.querySelector('input[type="radio"]');
            radio.checked = true;
            
            // 保存答案
            userAnswers[currentQuestionIndex] = parseInt(radio.value);
        });
    });
    
    // 更新导航按钮状态
    prevButton.disabled = index === 0;
    nextButton.textContent = index === questions.length - 1 ? 
        translations[currentLanguage]['finish'] : translations[currentLanguage]['next'];
}

// 显示上一个问题
function showPreviousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion(currentQuestionIndex);
    }
}

// 处理下一题按钮点击
function handleNextButtonClick() {
    // 检查是否已回答当前问题
    if (userAnswers[currentQuestionIndex] === null) {
        alert('请先回答当前问题');
        return;
    }
    
    // 如果是最后一个问题，则完成测评
    if (currentQuestionIndex === questions.length - 1) {
        finishAssessment();
    } else {
        // 否则显示下一个问题
        currentQuestionIndex++;
        showQuestion(currentQuestionIndex);
    }
}

// 完成测评
function finishAssessment() {
    // 计算结果
    const results = calculateResults();
    
    // 显示结果页面
    assessmentContainer.style.display = 'none';
    resultsContainer.style.display = 'block';
    
    // 更新总分
    const scoreValue = document.querySelector('.score-value');
    scoreValue.textContent = results.totalScore;
    
    // 更新维度分数
    const dimensionScores = document.querySelector('.dimension-scores');
    dimensionScores.innerHTML = '';
    
    for (const dimension in results.dimensions) {
        const dimensionHTML = `
            <div class="dimension">
                <div class="dimension-name">${getDimensionName(dimension)}</div>
                <div class="dimension-score">${results.dimensions[dimension]}</div>
            </div>
        `;
        dimensionScores.innerHTML += dimensionHTML;
    }
    
    // 更新解释
    const interpretation = document.querySelector('.results-interpretation');
    const interpretationTitle = currentLanguage === 'zh' ? '结果解释' : 'Interpretation';
    interpretation.innerHTML = `
        <h3>${interpretationTitle}</h3>
        <p>${getInterpretation(results.totalScore)}</p>
        <div class="dimension-interpretations">
            ${Object.entries(results.dimensions).map(([dimension, score]) => `
                <div class="dimension-interpretation">
                    <h4>${getDimensionName(dimension)}</h4>
                    <p>${getDimensionInterpretation(dimension, score)}</p>
                </div>
            `).join('')}
        </div>
    `;
    
    // 保存结果到本地存储
    saveResultsToLocalStorage(results);
}

// 计算结果
function calculateResults() {
    // 初始化维度分数
    const dimensions = {
        'SIS/SES': 0,
        'Mosher': 0,
        'KISS': 0,
        'SOS': 0
    };
    
    // 计算每个维度的分数
    const dimensionCounts = {
        'SIS/SES': 0,
        'Mosher': 0,
        'KISS': 0,
        'SOS': 0
    };
    
    questions.forEach((question, index) => {
        const answer = userAnswers[index];
        if (answer !== null) {
            dimensions[question.category] += answer;
            dimensionCounts[question.category]++;
        }
    });
    
    // 计算每个维度的平均分
    for (const dimension in dimensions) {
        if (dimensionCounts[dimension] > 0) {
            dimensions[dimension] = Math.round((dimensions[dimension] / dimensionCounts[dimension]) * 10) / 10;
        }
    }
    
    // 计算总分（性压抑指数）
    // 这里使用加权平均，可以根据实际需求调整
    const totalScore = Math.round(
        (dimensions['SIS/SES'] * 0.3 + 
         dimensions['Mosher'] * 0.3 + 
         dimensions['KISS'] * 0.2 + 
         dimensions['SOS'] * 0.2) * 10
    ) / 10;
    
    return {
        totalScore,
        dimensions
    };
}

// 获取维度名称
function getDimensionName(dimension) {
    const names = {
        'SIS/SES': currentLanguage === 'zh' ? '性抑制/兴奋系统' : 'Sexual Inhibition/Excitation System',
        'Mosher': currentLanguage === 'zh' ? '性内疚感' : 'Sexual Guilt',
        'KISS': currentLanguage === 'zh' ? '性羞耻感' : 'Sexual Shame',
        'SOS': currentLanguage === 'zh' ? '性观感' : 'Sexual Attitude'
    };
    
    return names[dimension] || dimension;
}

// 获取总分解释
function getInterpretation(score) {
    if (score < 2) {
        return '您的性压抑指数非常低，表明您对性持开放、接纳的态度，几乎没有性相关的负面情绪体验。';
    } else if (score < 3) {
        return '您的性压抑指数较低，表明您对性通常持开放态度，很少有性相关的负面情绪体验。';
    } else if (score < 4) {
        return '您的性压抑指数处于中等水平，表明您对性的态度较为平衡，有时可能会有一些性相关的负面情绪体验。';
    } else if (score < 4.5) {
        return '您的性压抑指数较高，表明您对性可能持有一些保守或负面的态度，经常有性相关的负面情绪体验。';
    } else {
        return '您的性压抑指数非常高，表明您对性持有明显的保守或负面态度，频繁地有性相关的负面情绪体验。建议考虑寻求专业心理咨询。';
    }
}

// 获取维度解释
function getDimensionInterpretation(dimension, score) {
    const interpretations = {
        'SIS/SES': {
            low: '您的性抑制系统活跃度较低，性兴奋系统活跃度较高，表明您较容易产生性兴奋，不易受到抑制因素的影响。',
            medium: '您的性抑制系统和性兴奋系统活跃度较为平衡，表明您在适当情境下能够产生性兴奋，同时也能在不适当的情境下抑制性反应。',
            high: '您的性抑制系统活跃度较高，性兴奋系统活跃度较低，表明您较难产生性兴奋，容易受到抑制因素的影响。'
        },
        'Mosher': {
            low: '您的性内疚感较低，表明您很少因性而感到道德负担或内疚。',
            medium: '您的性内疚感处于中等水平，表明您有时会因性而感到一些道德负担或内疚。',
            high: '您的性内疚感较高，表明您经常因性而感到明显的道德负担或内疚。'
        },
        'KISS': {
            low: '您的性羞耻感较低，表明您对自己的性身份和性行为有较高的接纳度。',
            medium: '您的性羞耻感处于中等水平，表明您对自己的性身份和性行为有一定程度的接纳，但也可能有一些羞耻感。',
            high: '您的性羞耻感较高，表明您对自己的性身份和性行为接纳度较低，经常感到羞耻。'
        },
        'SOS': {
            low: '您对性刺激的情绪反应较为积极，表明您对性持开放、接纳的态度。',
            medium: '您对性刺激的情绪反应较为中性，表明您对性既不特别排斥也不特别接纳。',
            high: '您对性刺激的情绪反应较为负面，表明您对性持保守或排斥的态度。'
        }
    };
    
    let level;
    if (score < 2.5) {
        level = 'low';
    } else if (score < 4) {
        level = 'medium';
    } else {
        level = 'high';
    }
    
    return interpretations[dimension][level] || '';
}

// 保存结果到本地存储
function saveResultsToLocalStorage(results) {
    // 获取已有的结果历史
    let history = JSON.parse(localStorage.getItem('assessmentHistory')) || [];
    
    // 添加新结果
    history.push({
        date: new Date().toISOString(),
        version: currentVersion,
        results: results
    });
    
    // 保存回本地存储
    localStorage.setItem('assessmentHistory', JSON.stringify(history));
}

// 保存结果（导出为文件）
function saveResults() {
    // 获取最新的结果
    const history = JSON.parse(localStorage.getItem('assessmentHistory')) || [];
    if (history.length === 0) {
        alert('没有可保存的结果');
        return;
    }
    
    const latestResult = history[history.length - 1];
    
    // 创建结果文本
    const resultText = `性压抑指数测评结果\n\n` +
        `测评日期: ${new Date(latestResult.date).toLocaleString()}\n` +
        `测评版本: ${latestResult.version === 'quick' ? '快速测评版' : '完整测评版'}\n\n` +
        `总体性压抑指数: ${latestResult.results.totalScore}\n\n` +
        `维度分数:\n` +
        Object.entries(latestResult.results.dimensions).map(([dimension, score]) => 
            `${getDimensionName(dimension)}: ${score}`
        ).join('\n') + '\n\n' +
        `结果解释:\n${getInterpretation(latestResult.results.totalScore)}\n\n` +
        Object.entries(latestResult.results.dimensions).map(([dimension, score]) => 
            `${getDimensionName(dimension)}:\n${getDimensionInterpretation(dimension, score)}`
        ).join('\n\n');
    
    // 创建Blob对象
    const blob = new Blob([resultText], { type: 'text/plain' });
    
    // 创建下载链接
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `性压抑指数测评结果_${new Date().toISOString().slice(0, 10)}.txt`;
    
    // 触发下载
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}